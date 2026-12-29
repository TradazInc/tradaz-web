import { PageSkeleton } from "@/components/shared/PageSkeleton";
import { AnalyticsSkeleton } from "@/components/shared/StatSkeleton";

const loading = () => {
  return (
    <PageSkeleton>
      <AnalyticsSkeleton />
    </PageSkeleton>
  );
};

export default loading;
