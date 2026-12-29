import { PageContainer } from "@/components/shared/PageContainer";
import PageHeader from "@/components/shared/PageHeader";
import { PageItemContainer } from "@/components/shared/PageItemContainer";
import {
  PointsConfigForm,
  PointsConfigFormViewport,
} from "@/components/shared/PointsConfigForm";
import PointsConfigTable from "@/components/shared/PointsConfigTable";
import Search from "@/components/shared/Search";
import { TableSkeleton } from "@/components/shared/TableSkeleton";
import { getPointsConfigs } from "@/server/pointsConfig";
import { Spacer } from "@chakra-ui/react";
import { Suspense } from "react";

interface Props {
  params: Promise<{ businessId?: string }>;
}

export default async function page({ params }: Props) {
  const { businessId } = await params;
  const pointsConfigs = getPointsConfigs(businessId).then((d) => [d]);

  return (
    <PageContainer>
      <PageHeader>Loyalty Points</PageHeader>

      <PageItemContainer>
        <Suspense>
          <Search
            placeholder={"Search for a point config"}
            searchField={"search"}
          />
        </Suspense>
        <Spacer />
        <PointsConfigForm />
      </PageItemContainer>

      <Suspense fallback={<TableSkeleton columns={5} />}>
        <PointsConfigTable
          initialPointsConfigs={pointsConfigs}
          businessId={businessId}
        />
      </Suspense>
      <PointsConfigFormViewport />
    </PageContainer>
  );
}
