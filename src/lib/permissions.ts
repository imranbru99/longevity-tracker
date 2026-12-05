export const PERMISSIONS = [
  {
    key: "scores.read.own",
    name: "Read own scores",
    description: "View the signed-in person's lifestyle score sheets.",
  },
  {
    key: "scores.write.own",
    name: "Edit own scores",
    description: "Add, update, and remove the signed-in person's score sheets.",
  },
  {
    key: "scores.read.all",
    name: "Read every sheet",
    description: "View lifestyle scores for every person on this install.",
  },
  {
    key: "scores.write.all",
    name: "Edit every sheet",
    description: "Add, update, and remove lifestyle scores for any person.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View the account directory.",
  },
  {
    key: "users.write",
    name: "Edit accounts",
    description: "Create accounts and update names, contact details, and role assignment.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account and its sheets. Admins only.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change which permissions a role holds. Admins only.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the SCORE_LIFE queue.",
  },
  {
    key: "jobs.process",
    name: "Process jobs",
    description: "Run due SCORE_LIFE jobs and enqueue a sheet.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change desk settings, including the scoreEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit journal posts.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit pricing tiers, quotes, and the media register.",
  },
  {
    key: "notifications.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail.",
  },
  {
    key: "export.scores",
    name: "Export every sheet",
    description: "Download a CSV of every person's lifestyle scores.",
  },
  {
    key: "messages.read",
    name: "Read contact messages",
    description: "View messages sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = ["scores.read.own", "scores.write.own"];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isDeskRole(role: string) {
  return role === "ADMIN" || role === "STAFF";
}
