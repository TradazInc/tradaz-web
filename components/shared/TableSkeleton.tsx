import { Box, Skeleton, Table } from "@chakra-ui/react";

interface Props {
  columns: number; // including the actions column
  rows?: number;
}

export const TableSkeleton = ({ columns, rows = 8 }: Props) => {
  const dataColumns = Array.from({ length: columns - 1 }, (_, index) => index);

  return (
    <Box w={"full"} overflow={"hidden"}>
      <Table.Root>
        <Table.Header>
          <Table.Row>
            {dataColumns.map((column) => (
              <Table.ColumnHeader key={column}>
                <Skeleton w={"60%"} minW={8} h={5} />
              </Table.ColumnHeader>
            ))}
            <Table.ColumnHeader>
              <Skeleton w={14} h={5} ms={"auto"} />
            </Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {Array.from({ length: rows }, (_, row) => (
            <Table.Row key={row}>
              {dataColumns.map((column) => (
                <Table.Cell key={column}>
                  <Skeleton w={"80%"} minW={8} h={5} />
                </Table.Cell>
              ))}
              <Table.Cell>
                <Skeleton w={20} h={9} ms={"auto"} />
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Box>
  );
};
