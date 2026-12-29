import { GridSkeleton } from "@/components/shared/GridSkeleton";
import { PageSkeleton } from "@/components/shared/PageSkeleton";
import { ToolbarSkeleton } from "@/components/shared/ToolbarSkeleton";

const loading = () => {
  return (
    <PageSkeleton title={"Carts"}>
      <ToolbarSkeleton />
      <GridSkeleton hasActions gap={2} />
    </PageSkeleton>
  );
};

export default loading;
