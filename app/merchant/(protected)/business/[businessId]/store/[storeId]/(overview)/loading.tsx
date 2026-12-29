import { PageSkeleton } from "@/components/shared/PageSkeleton";
import { StatRowSkeleton } from "@/components/shared/StatSkeleton";

const loading = () => {
  return (
    <PageSkeleton>
      <StatRowSkeleton count={3} my={2} />
    </PageSkeleton>
  );
};

export default loading;
