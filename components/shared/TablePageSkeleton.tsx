import { PageSkeleton } from "./PageSkeleton";
import { TableSkeleton } from "./TableSkeleton";
import { ToolbarSkeleton } from "./ToolbarSkeleton";

interface Props {
  title: string;
  columns: number;
  hasSearch?: boolean;
  hasAction?: boolean;
}

export const TablePageSkeleton = ({
  title,
  columns,
  hasSearch,
  hasAction,
}: Props) => (
  <PageSkeleton title={title}>
    <ToolbarSkeleton hasSearch={hasSearch} hasAction={hasAction} />
    <TableSkeleton columns={columns} />
  </PageSkeleton>
);
