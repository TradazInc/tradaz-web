import { Heading } from "@chakra-ui/react";

const HeaderText = ({ children }: { children: React.ReactNode }) => {
  return (
    <Heading fontSize={"2xl"} fontWeight={"light"} textTransform={"uppercase"}>
      {children}
    </Heading>
  );
};

export default HeaderText;
