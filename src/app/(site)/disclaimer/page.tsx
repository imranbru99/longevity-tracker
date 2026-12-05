import { Disclaimer, PageIntro } from "@/components/bits";

export const metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <div className="wrap prose" style={{ padding: "2rem 0" }}>
      <PageIntro
        kicker="Disclaimer"
        title="A lifestyle score is a worksheet total."
        lede="Read this before you treat a mark as anything else."
      />
      <Disclaimer />
      <p>
        Yearmark adds points you can check: sleep, exercise days, smoking, and alcohol days. The sum is called a
        lifestyle score. It is not a biological age, not a diagnosis, not a risk percentage, and not a reason to start
        or stop a treatment.
      </p>
      <p>
        Smoking and alcohol lines are inputs to a point table. They are not screening tools. A high mark does not mean
        you are well. A low mark does not mean you are ill. If you are worried about sleep, movement, smoking, or
        drinking, talk with a clinician or a service that is set up to advise you.
      </p>
      <p>
        The SCORE_LIFE job repeats the same addition. It does not consult a laboratory, a wearable, or a medical model.
        When scoreEnabled is off, that job will not confirm sheets. The rows you already saved stay on the desk.
      </p>
    </div>
  );
}
