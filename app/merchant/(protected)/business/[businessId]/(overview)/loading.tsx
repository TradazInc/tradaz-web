import { CardGridSkeleton } from "@/components/shared/CardGridSkeleton";
import { PageSkeleton } from "@/components/shared/PageSkeleton";
import { StatRowSkeleton } from "@/components/shared/StatSkeleton";
import { ToolbarSkeleton } from "@/components/shared/ToolbarSkeleton";

const loading = () => {
  return (
    <PageSkeleton>
      <ToolbarSkeleton />
      <StatRowSkeleton my={2} />
      <CardGridSkeleton />
    </PageSkeleton>
  );
};

export default loading;
