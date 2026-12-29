import { PageContainer } from "@/components/shared/PageContainer";
import { FormSkeleton } from "@/components/shared/FormSkeleton";

const loading = () => {
  return (
    <PageContainer aria-busy>
      <FormSkeleton title={"Product details"} fields={6} px={0} />
    </PageContainer>
  );
};

export default loading;
