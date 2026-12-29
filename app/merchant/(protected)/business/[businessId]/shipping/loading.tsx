import { TablePageSkeleton } from "@/components/shared/TablePageSkeleton";

const loading = () => {
  return <TablePageSkeleton title={"Logistics & Shipping"} columns={3} />;
};

export default loading;
