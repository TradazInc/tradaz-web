import { PageContainer } from "@/components/shared/PageContainer";
import { FormSkeleton } from "@/components/shared/FormSkeleton";

const loading = () => {
  return (
    <PageContainer aria-busy>
      <FormSkeleton title={"Expenses"} fields={3} />
    </PageContainer>
  );
};

export default loading;
