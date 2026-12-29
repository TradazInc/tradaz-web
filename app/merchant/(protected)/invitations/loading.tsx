import { TablePageSkeleton } from "@/components/shared/TablePageSkeleton";

const loading = () => {
  return (
    <TablePageSkeleton
      title={"Invitations"}
      columns={5}
      hasAction={false}
    />
  );
};

export default loading;
