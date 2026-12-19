import { PageHeader, TrackingStats } from "@/components/dashboard";

export default function () {
  return (
    <>
      <PageHeader
        title="Tracking"
        description="What readers do once they land on a page."
      />
      <TrackingStats />
    </>
  );
}
