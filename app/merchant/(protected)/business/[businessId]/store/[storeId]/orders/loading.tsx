import { TablePageSkeleton } from "@/components/shared/TablePageSkeleton";

const loading = () => {
  return <TablePageSkeleton title={"Orders"} columns={6} hasAction={false} />;
};

export default loading;
