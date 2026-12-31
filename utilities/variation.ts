/** Units available across all stores of the business. */
export const stockOf = ({
  teamVariations,
}: {
  teamVariations: { quantity: number }[];
}) => teamVariations.reduce((total, { quantity }) => total + quantity, 0);
