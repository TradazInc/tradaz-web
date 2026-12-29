import { GridSkeleton } from "@/components/shared/GridSkeleton";
import { PageSkeleton } from "@/components/shared/PageSkeleton";
import { StatRowSkeleton } from "@/components/shared/StatSkeleton";
import { ToolbarSkeleton } from "@/components/shared/ToolbarSkeleton";

const loading = () => {
  return (
    <PageSkeleton>
      <ToolbarSkeleton />
      <StatRowSkeleton my={2} />
      <GridSkeleton />
    </PageSkeleton>
  );
};

export default loading;
