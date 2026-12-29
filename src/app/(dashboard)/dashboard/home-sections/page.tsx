import { HomeSectionsEditor, ResetOnVisit } from "@/components/dashboard";

export default function () {
  return (
    <ResetOnVisit>
      <HomeSectionsEditor />
    </ResetOnVisit>
  );
}
