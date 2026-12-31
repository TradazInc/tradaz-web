import { puckConfigs } from "@/components/puck/design1/config";
import {
  layoutTemplate,
  pageTemplates,
} from "@/components/puck/design1/template";
import { PageContainer } from "@/components/shared/PageContainer";
import { Page } from "@/schema/enums";
import { StorefrontMetadata } from "@/schema/puck";
import { getApprovedProduct } from "@/server/product";
import { getStorePage } from "@/server/uiConfig";
import { mergePage } from "@/utilities/storePage";
import { Render } from "@puckeditor/core";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ subdomain: string; productId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subdomain, productId } = await params;
  const { name, description } = await getApprovedProduct(productId, {
    organizationSlug: subdomain,
  });

  return { title: name, description };
}

export default async function page({ params }: Props) {
  const { subdomain, productId } = await params;
  const [product, { organization, layout, page }] = await Promise.all([
    getApprovedProduct(productId, { organizationSlug: subdomain }),
    getStorePage(subdomain, Page.product),
  ]);

  return (
    <PageContainer>
      <Render
        config={puckConfigs[Page.product]}
        data={mergePage(
          layout ?? layoutTemplate,
          page ?? pageTemplates.product,
        )}
        metadata={
          { business: organization, product } satisfies StorefrontMetadata
        }
      />
    </PageContainer>
  );
}
