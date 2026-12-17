import { Button, Card, FormatNumber, Stack, Text } from "@chakra-ui/react";

export const BillingStack = () => {
  return (
    <Stack
      direction={{ base: "column", md: "row" }}
      justify={{ base: undefined, md: "center" }}
      gap={12}
    >
      {billings.map((billing, index) => (
        <BillingCard key={index} billing={billing} />
      ))}
    </Stack>
  );
};

interface Billing {
  title: string;
  description: string;
  price: number;
}

const BillingCard = ({ billing }: { billing: Billing }) => {
  return (
    <Card.Root flex={1} maxW={60}>
      <Card.Body gap={2}>
        <Card.Title>{billing.title}</Card.Title>
        <Card.Description color={"fg.muted"} flex={1}>
          {billing.description}
        </Card.Description>
        <Text textStyle="2xl" fontWeight="medium" letterSpacing="tight" mt="2">
          <FormatNumber value={billing.price} style="currency" currency="NGN" />
        </Text>
      </Card.Body>
      <Card.Footer>
        <Button variant="solid" w={"full"} colorPalette={"gold"}>
          Start Free Trial
        </Button>
      </Card.Footer>
    </Card.Root>
  );
};

const billings: Billing[] = [
  {
    title: "Tradaz Free",
    description:
      "Start your business with a simple website, record sales & manage orders efficiently.",
    price: 0,
  },
  {
    title: "Tradaz Pro",
    description:
      "Set up your own sales system with features designed to help you manage your customer base and grow it.",
    price: 25000,
  },
  {
    title: "Tradaz Premium",
    description:
      "Get customised solutions for your enterprise business with a suite of tools adaptable for your large team, size of operations & clientele.",
    price: 55000,
  },
];
