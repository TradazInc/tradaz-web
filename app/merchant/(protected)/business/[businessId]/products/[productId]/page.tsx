import { PageContainer } from "@/components/shared/PageContainer";
import ProductDetail from "@/components/shared/ProductDetail";
import { ProductDetailSkeleton } from "@/components/shared/ProductDetailSkeleton";
import { getProduct } from "@/server/product";
import { Suspense } from "react";

interface Props {
  params: Promise<{ businessId?: string; productId: string }>;
}

export default async function page({ params }: Props) {
  const { businessId, productId } = await params;
  const productPromise = getProduct(productId, businessId);

  return (
    <PageContainer>
      <Suspense fallback={<ProductDetailSkeleton />}>
        <ProductDetail
          initialProduct={productPromise}
          productId={productId}
          businessId={businessId}
        />
      </Suspense>
    </PageContainer>
  );
}
