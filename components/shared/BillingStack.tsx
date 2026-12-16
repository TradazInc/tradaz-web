import { Button, Card, FormatNumber, Stack, Text } from "@chakra-ui/react";

export const BillingStack = () => {
  return (
    <Stack direction={{ base: "column", md: "row" }}>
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
    <Card.Root minW={54} flex={1}>
      <Card.Body gap={2}>
        <Card.Title>{billing.title}</Card.Title>
        <Card.Description color={"fg.muted"}>
          {billing.description}
        </Card.Description>
        <Text textStyle="2xl" fontWeight="medium" letterSpacing="tight" mt="2">
          <FormatNumber value={billing.price} style="currency" currency="NGN" />
        </Text>
      </Card.Body>
      <Card.Footer>
        <Button variant="solid" w={"full"} colorPalette={"green"}>
          Start Free Trial
        </Button>
      </Card.Footer>
    </Card.Root>
  );
};

const billings: Billing[] = [
  {
    title: "Tradaz Starter",
    description:
      "Start your business with a simple website, record sales & manage orders efficiently.",
    price: 15000,
  },
  {
    title: "Tradaz Pro",
    description:
      "Set up your own sales system with features designed to help you manage your customer base and grow it.",
    price: 25000,
  },
  {
    title: "Tradaz Growth",
    description:
      "Automate your business & grow with features that help you manage orders, staff & customers from different channels & locations.",
    price: 35000,
  },
  {
    title: "Tradaz Scale",
    description:
      "Create an efficient operation system with advanced features that let you oversee staff actions, revenue per location & local + international orders.",
    price: 45000,
  },
  {
    title: "Tradaz Premium",
    description:
      "Get customised solutions for your enterprise business with a suite of tools adaptable for your large team, size of operations & clientele.",
    price: 55000,
  },
];
