import { CardGridSkeleton } from "@/components/shared/CardGridSkeleton";
import { PageSkeleton } from "@/components/shared/PageSkeleton";
import { ToolbarSkeleton } from "@/components/shared/ToolbarSkeleton";

const loading = () => {
  return (
    <PageSkeleton title={"Carts"}>
      <ToolbarSkeleton />
      <CardGridSkeleton hasActions gap={2} />
    </PageSkeleton>
  );
};

export default loading;
