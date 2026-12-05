import { Disclaimer, PageIntro } from "@/components/bits";
import { PointTable } from "@/components/point-table";
import { MAX_POINTS } from "@/lib/score";

export const metadata = { title: "Point table" };

export default function DeskTablePage() {
  return (
    <>
      <PageIntro
        kicker="Point table"
        title="The rules your score uses."
        lede={`Same table as the public method page. Maximum ${MAX_POINTS}. 7 or more sleep hours = 2 points.`}
      />
      <Disclaimer />
      <PointTable />
    </>
  );
}
