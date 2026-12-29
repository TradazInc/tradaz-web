import {
  Card,
  HStack,
  Skeleton,
  SkeletonCircle,
  SkeletonText,
} from "@chakra-ui/react";

interface Props {
  hasActions?: boolean; // cards with footer buttons, e.g. carts
}

const GridCardSkeleton = ({ hasActions = false }: Props) => {
  return (
    <Card.Root size={"sm"}>
      <Card.Body asChild>
        <HStack gap={3}>
          <SkeletonCircle size={11} flexShrink={0} />
          <SkeletonText noOfLines={3} />
        </HStack>
      </Card.Body>

      {hasActions && (
        <Card.Footer justifyContent={"flex-end"}>
          <Skeleton w={16} h={10} />
          <Skeleton w={20} h={10} />
        </Card.Footer>
      )}
    </Card.Root>
  );
};

export default GridCardSkeleton;
