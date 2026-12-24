import { ResetOnVisit } from "@/components/dashboard";
import { HomeSectionsEditor } from "@/components/dashboard/HomeSectionsEditor";

export default function () {
  return (
    <ResetOnVisit>
      <HomeSectionsEditor />
    </ResetOnVisit>
  );
}
