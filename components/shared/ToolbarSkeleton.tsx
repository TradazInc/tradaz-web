import { PageItemContainer } from "@/components/shared/PageItemContainer";
import { Skeleton, Spacer } from "@chakra-ui/react";

interface Props {
  hasSearch?: boolean;
  hasAction?: boolean;
}

export const ToolbarSkeleton = ({
  hasSearch = true,
  hasAction = true,
}: Props) => (
  <PageItemContainer>
    {hasSearch && <Skeleton w={72} h={8} flexShrink={1} rounded={"full"} />}
    <Spacer />
    {hasAction && <Skeleton w={32} h={8} />}
  </PageItemContainer>
);
