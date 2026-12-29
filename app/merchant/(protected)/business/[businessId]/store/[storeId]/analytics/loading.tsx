import { PageSkeleton } from "@/components/shared/PageSkeleton";
import { AnalyticsSkeleton } from "@/components/shared/StatSkeleton";

const loading = () => {
  return (
    <PageSkeleton>
      <AnalyticsSkeleton count={3} />
    </PageSkeleton>
  );
};

export default loading;
