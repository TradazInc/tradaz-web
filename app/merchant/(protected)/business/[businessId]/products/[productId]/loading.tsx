import { PageContainer } from "@/components/shared/PageContainer";
import { ProductDetailSkeleton } from "@/components/shared/ProductDetailSkeleton";

const loading = () => {
  return (
    <PageContainer aria-busy>
      <ProductDetailSkeleton />
    </PageContainer>
  );
};

export default loading;
