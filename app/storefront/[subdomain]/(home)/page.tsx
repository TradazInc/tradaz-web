import { StorefrontMetadata } from "@/schema/puck";
import { PageContainer } from "@/components/shared/PageContainer";
import { rootDomain } from "@/ini/configs";
import { puckConfig } from "@/puck.config";
import { emptyPage } from "@/schema/uiConfig";
import { getStorefrontUIConfig } from "@/server/uiConfig";
import { getApprovedProducts } from "@/server/product";
import { GetAllApprovedProductQuerySchema } from "@/schema/product";
import { PAGE_SIZE } from "@/data/constants";
import { Render } from "@puckeditor/core";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ subdomain: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subdomain } = await params;
  const subdomainData = await Promise.resolve(subdomain); // fetch business data

  if (!subdomainData) {
    return { title: rootDomain };
  }

  return {
    title: subdomain,
    description: `Subdomain page for ${subdomain}.${rootDomain}`,
  };
}

export default async function page({ params, searchParams }: Props) {
  const { subdomain } = await params;
  const uiConfig = await getStorefrontUIConfig(subdomain);

  if (!uiConfig) notFound();

  const { data: query } = GetAllApprovedProductQuerySchema.safeParse(
    await searchParams,
  );

  const products = getApprovedProducts({
    ...query,
    organizationId: uiConfig.organization.id,
    teamId: undefined, // all stores of the business
    pageSize: PAGE_SIZE,
  }).then((page) => [page]); // not awaited: streamed to the client grid

  return (
    <PageContainer>
      <Render
        config={puckConfig}
        data={uiConfig.page ?? emptyPage}
        metadata={
          {
            business: uiConfig.organization,
            initialProducts: products,
          } satisfies StorefrontMetadata
        }
      />
    </PageContainer>
  );
}
