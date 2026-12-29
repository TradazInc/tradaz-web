import CartCheckoutForm from "@/components/shared/CartCheckoutForm";
import CartName from "@/components/shared/CartName";
import { PageContainer } from "@/components/shared/PageContainer";
import PageHeader from "@/components/shared/PageHeader";
import { CheckoutSkeleton } from "@/components/shared/CheckoutSkeleton";
import { getCart } from "@/server/cart";
import { Suspense } from "react";

interface Props {
  params: Promise<{ businessId?: string; storeId?: string; cartId: string }>;
}

export default async function page({ params }: Props) {
  const { businessId, storeId, cartId } = await params;
  const cartPromise = getCart(cartId, businessId, storeId);

  return (
    <PageContainer px={12}>
      <PageHeader>
        <CartName cartId={cartId} businessId={businessId} storeId={storeId} />
      </PageHeader>

      <Suspense fallback={<CheckoutSkeleton />}>
        <CartCheckoutForm
          initialCart={cartPromise}
          businessId={businessId}
          storeId={storeId}
          cartId={cartId}
        />
      </Suspense>
    </PageContainer>
  );
}
