import {
  Box,
  Carousel,
  Center,
  IconButton,
  IconButtonProps,
  Image,
} from "@chakra-ui/react";
import { forwardRef } from "react";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";

export interface HeroProps {
  images: { image: string }[];
}

// Empty numbered slides, shown until the merchant adds images
const emptySlides = Array.from({ length: 5 }, () => "");

export const Hero = ({ images }: HeroProps) => {
  const urls = images.map(({ image }) => image).filter(Boolean);
  const slides = urls.length ? urls : emptySlides;

  return (
    <Carousel.Root
      gap={"4"}
      w={"full"}
      mx={"auto"}
      spacing="36px"
      slidesPerPage={1.25}
      slideCount={slides.length}
      autoplay={{ delay: 4000 }}
      position={"relative"}
      colorPalette={"white"}
    >
      <Carousel.Control gap="4" width="full" position="relative">
        <Carousel.PrevTrigger asChild>
          <ActionButton insetStart="4">
            <LuArrowLeft />
          </ActionButton>
        </Carousel.PrevTrigger>

        <Carousel.ItemGroup flex="1" minW="0">
          {slides.map((src, index) => (
            <Carousel.Item key={index} index={index}>
              {src ? (
                <Image
                  src={src}
                  alt={`Slide ${index + 1}`}
                  w="100%"
                  h="300px"
                  objectFit="cover"
                  rounded="2xl"
                />
              ) : (
                <Center
                  w="100%"
                  h="300px"
                  rounded="2xl"
                  bg="bg.muted"
                  color="fg.muted"
                  textStyle="6xl"
                >
                  {index + 1}
                </Center>
              )}
            </Carousel.Item>
          ))}
        </Carousel.ItemGroup>

        <Carousel.NextTrigger asChild>
          <ActionButton insetEnd="4">
            <LuArrowRight />
          </ActionButton>
        </Carousel.NextTrigger>

        <Box position="absolute" bottom="6" width="full">
          <Carousel.Indicators
            transition="width 0.2s ease-in-out"
            transformOrigin="center"
            opacity="0.5"
            boxSize="2"
            _current={{ width: "10", bg: "colorPalette.subtle", opacity: 1 }}
          />
        </Box>
      </Carousel.Control>
    </Carousel.Root>
  );
};

const ActionButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  function ActionButton(props, ref) {
    return (
      <IconButton
        {...props}
        ref={ref}
        size="xs"
        variant="outline"
        rounded="full"
        position="absolute"
        zIndex="1"
        bg="bg"
      />
    );
  },
);
