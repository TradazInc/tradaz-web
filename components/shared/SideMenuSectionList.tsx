"use client";

import { useSideItems } from "@/hooks/useSideItems";
import { computePath } from "@/utilities/computePath";
import { useParams } from "next/navigation";
import { useMemo } from "react";
import { SideMenuSkeleton } from "./SideMenuSkeleton";
import { SideMenuContainer } from "./SideMenuContainer";
import { SideMenuSection } from "./SideMenuSection";

export const SideMenuSectionList = () => {
  // Tracks url changes
  const { businessId, storeId } = useParams<{
    businessId?: string;
    storeId?: string;
  }>();

  const basePath = useMemo(
    () => computePath(businessId, storeId),
    [businessId, storeId],
  );

  const { sideItems, isLoading } = useSideItems();

  if (isLoading) return <SideMenuSkeleton />;

  return (
    <SideMenuContainer>
      {sideItems.map((item, index) => (
        <SideMenuSection basePath={basePath} menuItem={item} key={index} />
      ))}
    </SideMenuContainer>
  );
};
