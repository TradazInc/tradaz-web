import { EditorSkeleton } from "@/components/shared/EditorSkeleton";
import { PageSkeleton } from "@/components/shared/PageSkeleton";

const loading = () => {
  return (
    <PageSkeleton title={"Storefront Themes"} alignItems={"stretch"}>
      <EditorSkeleton />
    </PageSkeleton>
  );
};

export default loading;
