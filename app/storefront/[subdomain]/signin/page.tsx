import { puckConfigs } from "@/components/puck/design1/config";
import {
  layoutTemplate,
  pageTemplates,
} from "@/components/puck/design1/template";
import { PageContainer } from "@/components/shared/PageContainer";
import { Page } from "@/schema/enums";
import { StorefrontMetadata } from "@/schema/puck";
import { getStorePage } from "@/server/uiConfig";
import { mergePage } from "@/utilities/storePage";
import { Render } from "@puckeditor/core";

interface Props {
  params: Promise<{ subdomain: string }>;
}

// Customers sign in on the storefront host (shop.root.com/signin → /storefront/shop/signin)
export default async function page({ params }: Props) {
  const { subdomain } = await params;
  const { organization, layout, page } = await getStorePage(
    subdomain,
    Page.signin,
  );

  return (
    <PageContainer>
      <Render
        config={puckConfigs[Page.signin]}
        data={mergePage(layout ?? layoutTemplate, page ?? pageTemplates.signin)}
        metadata={{ business: organization } satisfies StorefrontMetadata}
      />
    </PageContainer>
  );
}
