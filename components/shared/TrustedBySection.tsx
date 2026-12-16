import {
  Avatar,
  AvatarGroup,
  For,
  HStack,
  Text,
  VStack,
} from "@chakra-ui/react";
import { IoIosStar } from "react-icons/io";
import { TbShieldCheck } from "react-icons/tb";

export const VerifyStack = () => {
  return (
    <VStack alignItems={"center"}>
      <TbShieldCheck />
      <Text>Worry-free</Text>
      <Text textAlign={"center"} color={"fg.muted"}>
        99.9% Checkout & POS Uptime
      </Text>
    </VStack>
  );
};

export const RatingStack = () => {
  return (
    <VStack alignItems={"center"}>
      <HStack>
        <For each={stars}>
          {(star) => <IoIosStar key={star} color={"gold"} />}
        </For>
      </HStack>
      <Text>Excellent rating</Text>
      <Text textAlign={"center"} color={"fg.muted"}>
        Based on verified reviews
      </Text>
    </VStack>
  );
};

const stars = [1, 2, 3, 4, 5];

export const SMEAvatarStack = () => {
  return (
    <AvatarGroup size="lg" stacking="last-on-top">
      {SME.map((item) => (
        <Avatar.Root key={item.name}>
          <Avatar.Fallback name={item.name} />
          <Avatar.Image src={item.src} />
        </Avatar.Root>
      ))}
      <Avatar.Root>
        <Avatar.Fallback>+93</Avatar.Fallback>
      </Avatar.Root>
    </AvatarGroup>
  );
};

const SME = [
  {
    src: "https://randomuser.me/api/portraits/men/35.jpg",
    name: "James Gunn",
  },
  {
    src: "https://randomuser.me/api/portraits/men/53.jpg",
    name: "Dan James",
  },
  {
    src: "https://randomuser.me/api/portraits/men/42.jpg",
    name: "John Doe",
  },
  {
    src: "https://randomuser.me/api/portraits/men/70.jpg",
    name: "Laura Stan",
  },
  {
    src: "https://randomuser.me/api/portraits/men/54.jpg",
    name: "Jeremy Chen",
  },
];
