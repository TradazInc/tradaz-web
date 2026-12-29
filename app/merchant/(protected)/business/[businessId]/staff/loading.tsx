import { TablePageSkeleton } from "@/components/shared/TablePageSkeleton";

const loading = () => {
  return <TablePageSkeleton title={"Staff"} columns={5} />;
};

export default loading;
