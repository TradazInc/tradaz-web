import { PageSkeleton } from "@/components/shared/PageSkeleton";
import { ProductGridSkeleton } from "@/components/shared/ProductGridSkeleton";
import { ToolbarSkeleton } from "@/components/shared/ToolbarSkeleton";

const loading = () => {
  return (
    <PageSkeleton title={"Product Inventory"}>
      <ToolbarSkeleton />
      <ProductGridSkeleton />
    </PageSkeleton>
  );
};

export default loading;
