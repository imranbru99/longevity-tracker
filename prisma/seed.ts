import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/db";
import { addDays, isoDate, startOfDay } from "../src/lib/dates";
import { processDueJobs, SCORE_JOB } from "../src/lib/jobs";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";
import { scoreWorksheet, sleepPoints } from "../src/lib/score";

function article(blocks: string[]) {
  return blocks.join("\n\n");
}

async function main() {
  if (sleepPoints(7).points !== 2 || sleepPoints(8.5).points !== 2) {
    throw new Error("7 or more sleep hours must equal 2 points.");
  }
  if (sleepPoints(6).points !== 1 || sleepPoints(6.9).points !== 1) {
    throw new Error("Sleep from 6 to under 7 must equal 1 point.");
  }
  if (sleepPoints(5.9).points !== 0) {
    throw new Error("Sleep under 6 must equal 0 points.");
  }

  await prisma.job.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.scoreEntry.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.user.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();

  const permissionRows = [];
  for (const item of PERMISSIONS) {
    permissionRows.push(await prisma.permission.create({ data: item }));
  }
  const excluded = new Set<string>(STAFF_EXCLUDED);
  const userKeys = new Set<string>(USER_PERMISSIONS);

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Full control of this Yearmark install, including role permissions, account deletion, the scoreEnabled flag, and every sheet.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Workshop desk. Edit sheets, run SCORE_LIFE, and manage the journal. Cannot edit roles or delete accounts.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "Personal sheet. Record your own sleep, exercise, smoking, and alcohol lines, and read your own lifestyle score.",
    },
  });

  await prisma.rolePermission.createMany({
    data: permissionRows.map((permission) => ({ roleId: adminRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => !excluded.has(permission.key))
      .map((permission) => ({ roleId: staffRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => userKeys.has(permission.key))
      .map((permission) => ({ roleId: userRole.id, permissionId: permission.id })),
  });

  const [adminHash, staffHash, userHash] = await Promise.all([
    bcrypt.hash("Admin12345!", 10),
    bcrypt.hash("Staff12345!", 10),
    bcrypt.hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@yearmark.test",
      passwordHash: adminHash,
      name: "Helen Croft",
      phone: "01373 440 210",
      address: "18 Quarry Lane, Frome",
      roleId: adminRole.id,
    },
  });
  await prisma.user.create({
    data: {
      email: "staff@yearmark.test",
      passwordHash: staffHash,
      name: "Owen Hale",
      phone: "01373 440 244",
      address: "18 Quarry Lane, Frome",
      roleId: staffRole.id,
    },
  });
  const member = await prisma.user.create({
    data: {
      email: "user@yearmark.test",
      passwordHash: userHash,
      name: "Priya Sen",
      phone: "01373 440 318",
      address: "4 River Path, Frome",
      roleId: userRole.id,
    },
  });

  const today = startOfDay(new Date());
  const firstInputs = { sleepHours: 8, exerciseDays: 5, smoking: false, alcoholDays: 0 };
  const secondInputs = { sleepHours: 6.5, exerciseDays: 2, smoking: false, alcoholDays: 3 };
  const firstScore = scoreWorksheet(firstInputs);
  const secondScore = scoreWorksheet(secondInputs);
  if (firstScore.points !== 8 || secondScore.points !== 5) {
    throw new Error("Seed sheets do not match the published point table.");
  }

  const older = await prisma.scoreEntry.create({
    data: {
      userId: member.id,
      ...firstInputs,
      points: firstScore.points,
      breakdown: JSON.stringify(firstScore.lines),
      note: "A steady week: long nights, five walks, no smoking, no alcohol days.",
      recordedOn: addDays(today, -21),
    },
  });
  const newer = await prisma.scoreEntry.create({
    data: {
      userId: member.id,
      ...secondInputs,
      points: secondScore.points,
      breakdown: JSON.stringify(secondScore.lines),
      note: "Shorter sleep, two exercise days, and alcohol on three evenings.",
      recordedOn: addDays(today, -7),
    },
  });

  await prisma.job.create({
    data: {
      type: SCORE_JOB,
      payload: JSON.stringify({ entryId: older.id }),
      status: "pending",
      createdById: admin.id,
    },
  });
  await prisma.job.create({
    data: {
      type: SCORE_JOB,
      payload: JSON.stringify({ entryId: newer.id }),
      status: "pending",
      createdById: admin.id,
    },
  });
  const firstRun = await processDueJobs();
  if (firstRun.completed !== 2 || firstRun.failed !== 0) {
    throw new Error(`Expected two SCORE_LIFE jobs to complete, got ${JSON.stringify(firstRun)}.`);
  }

  const stored = await prisma.scoreEntry.findMany({ where: { userId: member.id }, orderBy: { recordedOn: "asc" } });
  if (stored.length !== 2) throw new Error("Seed must keep exactly two score entries.");
  if (stored[0].points !== 8 || stored[1].points !== 5) {
    throw new Error("Stored lifestyle scores drifted from the point table.");
  }
  console.log(
    `Seeded sheets: ${isoDate(stored[0].recordedOn)}=${stored[0].points} ${stored[0] && firstScore.band.label}, ${isoDate(stored[1].recordedOn)}=${stored[1].points} ${secondScore.band.label}.`,
  );

  await prisma.job.create({
    data: {
      type: SCORE_JOB,
      payload: "{",
      status: "pending",
      createdById: admin.id,
    },
  });
  const failedRun = await processDueJobs();
  if (failedRun.failed !== 1) throw new Error("A broken SCORE_LIFE payload should fail.");
  const broken = await prisma.job.findFirst({ where: { payload: "{", status: "failed" } });
  if (!broken || !broken.lastError.includes("JSON")) {
    throw new Error("Failed job should record that the payload is not valid JSON.");
  }

  await prisma.job.create({
    data: {
      type: SCORE_JOB,
      payload: JSON.stringify({ entryId: newer.id }),
      status: "pending",
      createdById: admin.id,
    },
  });

  const notices = await prisma.notification.count({ where: { userId: member.id } });
  if (notices !== 2) throw new Error(`Expected two score notices, found ${notices}.`);

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Yearmark" },
      { key: "supportEmail", value: "hello@yearmark.test" },
      { key: "deskName", value: "Frome desk" },
      { key: "scoreEnabled", value: "true" },
    ],
  });

  await prisma.mediaAsset.createMany({
    data: [
      { name: "Stone post", path: "/marks/stone.svg", mime: "image/svg+xml", note: "The post the year is cut into." },
      { name: "Olive notch", path: "/marks/olive.svg", mime: "image/svg+xml", note: "The top band, drawn as an olive cut." },
      { name: "Sheet", path: "/marks/sheet.svg", mime: "image/svg+xml", note: "Four lines of the worksheet." },
    ],
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Nessa Holt",
        role: "Keeps a paper diary",
        quote: "I can see why a week landed on 5. The table is on the same page as the total.",
        sortOrder: 1,
      },
      {
        name: "Idris Lang",
        role: "Desk volunteer",
        quote: "Staff can run the score job. They cannot delete my account. That split is the part I asked for.",
        sortOrder: 2,
      },
      {
        name: "Farah Quinn",
        role: "Walks the river path",
        quote: "I stopped looking for an age number. Yearmark only adds the rows I typed.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Field",
        price: "£0",
        period: "on this install",
        description: "A member sheet for one person.",
        features: "Own lifestyle scores\nOwn CSV\nPoint table on every sheet",
        sortOrder: 1,
      },
      {
        name: "Desk",
        price: "£12",
        period: "per month, not charged here",
        description: "A shared workshop for a small group.",
        features: "Staff can edit sheets\nSCORE_LIFE queue\nNotices and journal\nStaff cannot delete accounts",
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "Quarry",
        price: "£36",
        period: "per month, not charged here",
        description: "The full admin desk.",
        features: "Role permissions\nAccount deletion\nscoreEnabled flag\nAudit log",
        sortOrder: 3,
      },
    ],
  });

  await prisma.blogPost.create({
    data: {
      slug: "seven-hours-on-the-top-row",
      title: "Seven hours on the top row",
      excerpt: "The sleep line is blunt on purpose: 7 or more hours scores 2 points, and the rest of the table is just as readable.",
      authorName: "Helen Croft",
      published: true,
      content: article([
        "People ask where the sleep points come from. They come from three rows, and the top row is the one we print on the front stone: 7 or more sleep hours = 2 points.",
        "A night of 6.0 hours up to but not including 7.0 scores 1. Anything under 6.0 scores 0. There is no extra point for nine hours over seven, and there is no penalty hidden past the row you can see.",
        "Exercise, smoking, and alcohol use the same idea. Each line is 0, 1, or 2. The lifestyle score is the sum, and 8 is the highest sum this table can make. Yearmark does not turn that sum into a biological age.",
      ]),
    },
  });

  await prisma.blogPost.create({
    data: {
      slug: "what-the-olive-mark-is-not",
      title: "What the olive mark is not",
      excerpt: "Olive, Stone, Pale, and Open are names for point bands. They are not ages and they are not a clinical grade.",
      authorName: "Helen Croft",
      published: true,
      content: article([
        "An Olive mark means the sheet totalled 7 or 8. A Stone mark is 5 or 6. Pale is 3 or 4. Open is 0, 1, or 2. The names exist so a list of sheets can be scanned without reading every line.",
        "None of those names is a biological age. None of them says you are well or ill. A later sheet can land in a different band because you typed different numbers, not because the desk discovered a new fact about your body.",
        "If you want advice about sleep, movement, smoking, or drinking, use a clinician or a service built for that conversation. The SCORE_LIFE job only repeats the addition.",
      ]),
    },
  });

  await prisma.blogPost.create({
    data: {
      slug: "a-sunday-sheet",
      title: "A Sunday sheet for four lines",
      excerpt: "Priya fills Yearmark once a week. The note is optional. The four lines are not.",
      authorName: "Owen Hale",
      published: true,
      content: article([
        "On Sunday Priya writes the hours she slept, how many days she walked, whether the smoking line is still no, and how many days included a drink. She does not average the month first. One sheet is one week.",
        "The desk shows the matching rule beside each line. If sleep was 6.5, the rule reads “6 to under 7 hours” and the points read 1. She can export the same rows as CSV when she wants them in a notebook.",
        "Staff can open her sheet if she asks for help fixing a date. They cannot delete her account, and they cannot change what the member role is allowed to do. That stays with Helen.",
      ]),
    },
  });

  await prisma.contactMessage.create({
    data: {
      name: "Jonah Reed",
      email: "jonah.reed@example.com",
      subject: "Where the sleep row is printed",
      message: "I wanted to check that 7 or more hours is really 2 points before I move my paper sheet onto the desk. The method page answered it.",
    },
  });

  console.log("Yearmark seed finished with two score entries.");
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
