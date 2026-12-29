import { TablePageSkeleton } from "@/components/shared/TablePageSkeleton";

const loading = () => {
  return <TablePageSkeleton title={"Vendors"} columns={5} hasAction={false} />;
};

export default loading;
