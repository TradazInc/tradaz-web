import { TablePageSkeleton } from "@/components/shared/TablePageSkeleton";

const loading = () => {
  return <TablePageSkeleton title={"Expenses"} columns={6} />;
};

export default loading;
