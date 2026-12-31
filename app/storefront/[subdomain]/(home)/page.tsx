import { StorefrontMetadata } from "@/schema/puck";
import { PageContainer } from "@/components/shared/PageContainer";
import { rootDomain } from "@/ini/configs";
import { puckConfigs } from "@/components/puck/design1/config";
import { Page } from "@/schema/enums";
import { getStorePage } from "@/server/uiConfig";
import {
  layoutTemplate,
  pageTemplates,
} from "@/components/puck/design1/template";
import { mergePage } from "@/utilities/storePage";
import { getApprovedProducts } from "@/server/product";
import { GetAllApprovedProductQuerySchema } from "@/schema/product";
import { PAGE_SIZE } from "@/data/constants";
import { Render } from "@puckeditor/core";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ subdomain: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subdomain } = await params;
  const subdomainData = await Promise.resolve(subdomain); // fetch business data

  if (!subdomainData) return { title: rootDomain };

  return {
    title: subdomain,
    description: `Subdomain page for ${subdomain}.${rootDomain}`,
  };
}

export default async function page({ params, searchParams }: Props) {
  const { subdomain } = await params;
  const { data: query } = GetAllApprovedProductQuerySchema.safeParse(
    await searchParams,
  );

  // Not awaited is streamed to the client grid
  const products = getApprovedProducts({
    ...query,
    organizationSlug: subdomain,
    teamId: undefined, // all stores of the business
    pageSize: PAGE_SIZE,
  }).then((page) => [page]);

  const { organization, layout, page } = await getStorePage(
    subdomain,
    Page.products,
  );

  return (
    <PageContainer>
      <Render
        config={puckConfigs[Page.products]}
        data={mergePage(
          layout ?? layoutTemplate,
          page ?? pageTemplates.products,
        )}
        metadata={
          {
            business: organization,
            initialProducts: products,
          } satisfies StorefrontMetadata
        }
      />
    </PageContainer>
  );
}
