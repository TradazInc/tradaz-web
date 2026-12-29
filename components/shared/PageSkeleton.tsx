import { PageContainer } from "@/components/shared/PageContainer";
import PageHeader from "@/components/shared/PageHeader";
import { Skeleton, StackProps } from "@chakra-ui/react";

interface Props extends Omit<StackProps, "title"> {
  title?: string; // omit when the title is dynamic, e.g. a business name
}

export const PageSkeleton = ({ title, children, ...props }: Props) => (
  <PageContainer aria-busy {...props}>
    <PageHeader>{title ?? <Skeleton w={250} h={10} />}</PageHeader>
    {children}
  </PageContainer>
);
