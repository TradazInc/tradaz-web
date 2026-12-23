import { Carousel, Center, IconButton, Image } from "@chakra-ui/react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

export interface HeroProps {
  images: { image: string }[];
}

export const Hero = ({ images }: HeroProps) => {
  const slides = images.map(({ image }) => image).filter(Boolean);

  // Keeps an empty hero visible (and selectable) in the editor
  if (!slides.length) {
    return (
      <Center w="full" h="300px" rounded="lg" bg="bg.muted" color="fg.muted">
        Add images to the hero
      </Center>
    );
  }

  return (
    <Carousel.Root
      w={"full"}
      mx={"auto"}
      spacing="36px"
      slidesPerPage={1.25}
      slideCount={slides.length}
      autoplay={{ delay: 4000 }}
    >
      <Carousel.ItemGroup>
        {slides.map((src, index) => (
          <Carousel.Item key={index} index={index}>
            <Image
              src={src}
              alt={`Slide ${index + 1}`}
              w="100%"
              h="300px"
              objectFit="cover"
              rounded="lg"
            />
          </Carousel.Item>
        ))}
      </Carousel.ItemGroup>

      <Carousel.Control justifyContent="center" gap="4">
        <Carousel.PrevTrigger asChild>
          <IconButton size="xs" variant="ghost">
            <LuChevronLeft />
          </IconButton>
        </Carousel.PrevTrigger>

        <Carousel.Indicators />

        <Carousel.NextTrigger asChild>
          <IconButton size="xs" variant="ghost">
            <LuChevronRight />
          </IconButton>
        </Carousel.NextTrigger>
      </Carousel.Control>
    </Carousel.Root>
  );
};
