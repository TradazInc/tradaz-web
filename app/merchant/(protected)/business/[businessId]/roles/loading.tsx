import { TablePageSkeleton } from "@/components/shared/TablePageSkeleton";

const loading = () => {
  return (
    <TablePageSkeleton
      title={"Roles & Permissions"}
      columns={4}
      hasSearch={false}
    />
  );
};

export default loading;
