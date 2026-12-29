import { TablePageSkeleton } from "@/components/shared/TablePageSkeleton";

const loading = () => {
  return <TablePageSkeleton title={"Revenues"} columns={6} />;
};

export default loading;
