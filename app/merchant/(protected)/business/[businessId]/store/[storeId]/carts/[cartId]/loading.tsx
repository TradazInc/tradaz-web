import { CheckoutSkeleton } from "@/components/shared/CheckoutSkeleton";
import { PageSkeleton } from "@/components/shared/PageSkeleton";

const loading = () => {
  return (
    <PageSkeleton px={12}>
      <CheckoutSkeleton />
    </PageSkeleton>
  );
};

export default loading;
