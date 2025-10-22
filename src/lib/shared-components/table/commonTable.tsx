import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import React from "react";

interface Column <T>{
  key: string;
  header: string;
  render: (row: T) => React.ReactNode; //optional custom render function
}

interface CommonTableProps<T extends Record<string, unknown>>{
  data?: T[];
  columns: Column<T>[];
  className?: string;
}

const CommonTable = <T extends Record<string, unknown >>({
  data = [],
  columns,
  className
}: CommonTableProps<T>)=>{
  return(
    <>
    <Table className={className}>
      {/* table header */}
      <TableHeader className="p-[16px]">
        <TableRow className="text-[14px] font-medium border-none">
          {columns.map((column)=>(
            <TableHead className="p-[16px]" key={column.key}>{column.header}</TableHead>
          ))}
        </TableRow>       
      </TableHeader>

      {/* table body */}
      <TableBody className="text-[14px] font-normal ">
        {data.length > 0 ? (
          data.map((row, rowIndex)=>(
            <TableRow className="border-none " key={rowIndex}>
              {columns.map((column)=>(
                <TableCell key={column.key}>{column.render(row)}</TableCell>
              ))}
            </TableRow>
          ))
        ):(  
        <TableRow>
          <TableCell colSpan={columns.length} className="text-center"></TableCell>
          No data available
        </TableRow>
        )}
      </TableBody>
    </Table>
    </>
  )
}
export default CommonTable;