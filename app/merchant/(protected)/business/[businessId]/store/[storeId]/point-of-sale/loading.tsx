import { TablePageSkeleton } from "@/components/shared/TablePageSkeleton";

const loading = () => {
  return <TablePageSkeleton title={"POS Configurations"} columns={7} />;
};

export default loading;
