import GridContainer from "@/components/shared/GridContainer";
import { SimpleGridProps } from "@chakra-ui/react";
import { CardSkeleton } from "./CardSkeleton";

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
      <CardSkeleton key={index} hasActions={hasActions} />
    ))}
  </GridContainer>
);
