import { FormFieldset } from "@/components/shared/FormFieldset";
import FormInputGrid from "@/components/shared/FormInputGrid";
import HeaderText from "@/components/shared/HeaderText";
import { Fieldset, Skeleton, Stack } from "@chakra-ui/react";

interface Props extends Omit<Fieldset.RootProps, "children" | "title"> {
  title: string;
  fields?: number; // single-line inputs
}

const FieldSkeleton = ({ inputHeight = 10 }: { inputHeight?: number }) => (
  <Stack gap={1.5} w={"full"}>
    <Skeleton w={24} h={5} />
    <Skeleton w={"full"} h={inputHeight} />
  </Stack>
);

export const FormSkeleton = ({ title, fields = 4, ...props }: Props) => (
  <FormFieldset {...props}>
    <Stack>
      <HeaderText>{title}</HeaderText>
      <Skeleton w={64} h={5} />
    </Stack>

    <Fieldset.Content>
      {/* Image upload */}
      <Skeleton w={"full"} h={40} />

      <FormInputGrid>
        {Array.from({ length: fields }, (_, index) => (
          <FieldSkeleton key={index} />
        ))}
      </FormInputGrid>

      {/* Description */}
      <FieldSkeleton inputHeight={20} />
    </Fieldset.Content>

    <Skeleton w={24} h={10} alignSelf={"flex-start"} />
  </FormFieldset>
);
