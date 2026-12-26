import { PageContainer } from "@/components/shared/PageContainer";
import PageHeader from "@/components/shared/PageHeader";
import { PuckEditor } from "@/components/shared/PuckEditor";
import { getUIConfig } from "@/server/uiConfig";

interface Props {
  params: Promise<{ businessId?: string }>;
}

export default async function page({ params }: Props) {
  const { businessId } = await params;
  const uiConfig = await getUIConfig(businessId);

  return (
    <PageContainer alignItems="stretch">
      <PageHeader>Storefront Themes</PageHeader>

      <PuckEditor businessId={businessId} uiConfig={uiConfig} />
    </PageContainer>
  );
}
