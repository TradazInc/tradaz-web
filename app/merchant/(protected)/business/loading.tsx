import { PageSkeleton } from "@/components/shared/PageSkeleton";

// Shown while the [businessId] layout checks the user's role
const loading = () => {
  return <PageSkeleton />;
};

export default loading;
