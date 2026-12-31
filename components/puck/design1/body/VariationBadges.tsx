import { GetAllApprovedProductOutputItemData } from "@/schema/product";
import { Badge, ColorSwatch, RadioGroup } from "@chakra-ui/react";

type Variation = GetAllApprovedProductOutputItemData["variations"][number];

export interface VariationBadgesProps {
  variations: Variation[];
  value: string | null;
  onChange: (variationId: string | null) => void;
}

const isInStock = ({ teamVariations }: Variation) =>
  teamVariations.some(({ quantity }) => quantity > 0);

export const VariationBadges = ({
  variations,
  value,
  onChange,
}: VariationBadgesProps) => (
  <RadioGroup.Root
    value={value}
    onValueChange={(details) => onChange(details.value)}
    aria-label="Variations"
    display="flex"
    flexWrap="wrap"
    gap="2"
  >
    {variations.map((variation) => (
      <Badge
        key={variation.id}
        asChild
        size="md"
        rounded="full"
        variant={variation.id === value ? "solid" : "outline"}
      >
        <RadioGroup.Item
          value={variation.id}
          disabled={!isInStock(variation)}
          cursor="pointer"
          _disabled={{ opacity: 0.4, cursor: "not-allowed" }}
          _focusVisible={{ outline: "2px solid", outlineOffset: "2px" }}
        >
          <RadioGroup.ItemHiddenInput />
          <ColorSwatch
            value={variation.color}
            boxSize="3"
            outline="1px solid"
            outlineColor="currentcolor/40" // keeps dark swatches visible on dark badges
            rounded="full"
          />
          {variation.size?.value}
        </RadioGroup.Item>
      </Badge>
    ))}
  </RadioGroup.Root>
);
