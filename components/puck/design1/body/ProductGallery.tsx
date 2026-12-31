import type { GetApprovedProductOutputData } from "@/schema/product";
import { Carousel, Center, IconButton, Image } from "@chakra-ui/react";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";

interface Props {
  images: GetApprovedProductOutputData["images"];
  name: string;
}

export const ProductGallery = ({ images, name }: Props) => {
  if (!images.length) {
    return (
      <Center
        w="full"
        aspectRatio={1}
        rounded="2xl"
        bg="bg.muted"
        color="fg.muted"
      >
        No image
      </Center>
    );
  }

  const hasMany = images.length > 1;

  return (
    <Carousel.Root slideCount={images.length} w="full" gap={3} allowMouseDrag>
      <Carousel.Control position="relative">
        {hasMany && (
          <Carousel.PrevTrigger asChild>
            <IconButton
              size="xs"
              variant="outline"
              rounded="full"
              bg="bg"
              position="absolute"
              insetStart="4"
              zIndex="1"
            >
              <LuArrowLeft />
            </IconButton>
          </Carousel.PrevTrigger>
        )}

        <Carousel.ItemGroup w="full" rounded="2xl">
          {images.map(({ id, url }, index) => (
            <Carousel.Item key={id} index={index}>
              <Image
                src={url}
                alt={hasMany ? `${name}, image ${index + 1}` : name}
                w="full"
                aspectRatio={1}
                objectFit="cover"
                draggable={false} // lets the mouse drag the slide instead
              />
            </Carousel.Item>
          ))}
        </Carousel.ItemGroup>

        {hasMany && (
          <Carousel.NextTrigger asChild>
            <IconButton
              size="xs"
              variant="outline"
              rounded="full"
              bg="bg"
              position="absolute"
              insetEnd="4"
              zIndex="1"
            >
              <LuArrowRight />
            </IconButton>
          </Carousel.NextTrigger>
        )}
      </Carousel.Control>

      {hasMany && (
        <Carousel.IndicatorGroup
          justifyContent="flex-start"
          flexWrap="wrap"
          gap={2}
        >
          {images.map(({ id, url }, index) => (
            <Carousel.Indicator
              key={id}
              index={index}
              unstyled
              cursor="pointer"
              rounded="lg"
              borderWidth="2px"
              borderColor="transparent"
              _current={{ borderColor: "border.inverted" }}
              _focusVisible={{ outline: "2px solid", outlineOffset: "2px" }}
            >
              <Image
                src={url}
                alt=""
                boxSize={16}
                objectFit="cover"
                rounded="md"
              />
            </Carousel.Indicator>
          ))}
        </Carousel.IndicatorGroup>
      )}
    </Carousel.Root>
  );
};
