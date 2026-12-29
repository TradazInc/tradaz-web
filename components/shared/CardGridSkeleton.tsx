import GridContainer from "@/components/shared/GridContainer";
import { SimpleGridProps } from "@chakra-ui/react";
import GridCardSkeleton from "./GridCardSkeleton";

interface Props extends SimpleGridProps {
  count?: number;
  hasActions?: boolean;
}

export const CardGridSkeleton = ({
  count = 12,
  hasActions,
  ...props
}: Props) => (
  <GridContainer {...props}>
    {Array.from({ length: count }, (_, index) => (
      <GridCardSkeleton key={index} hasActions={hasActions} />
    ))}
  </GridContainer>
);
