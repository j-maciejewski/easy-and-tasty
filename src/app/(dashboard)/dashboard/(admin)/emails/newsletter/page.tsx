import { NewsletterOverview, ResetOnVisit } from "@/components/dashboard";

export default function () {
  return (
    <ResetOnVisit>
      <NewsletterOverview />
    </ResetOnVisit>
  );
}
