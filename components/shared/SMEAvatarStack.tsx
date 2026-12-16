import { Avatar, AvatarGroup, Stack } from "@chakra-ui/react";

export const SMEAvatarStack = () => {
  return (
    <AvatarGroup size="lg" stacking="last-on-top">
      {smes.map((item) => (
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

const smes = [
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
