import { PageItemContainer } from "@/components/shared/PageItemContainer";
import { InvitationCardSkeleton } from "@/components/shared/InvitationCardSkeleton";
import { PageSkeleton } from "@/components/shared/PageSkeleton";

const loading = () => {
  return (
    <PageSkeleton title={"Accept invite"}>
      <PageItemContainer flex={"1"} justify={"center"} align={"center"}>
        <InvitationCardSkeleton />
      </PageItemContainer>
    </PageSkeleton>
  );
};

export default loading;
