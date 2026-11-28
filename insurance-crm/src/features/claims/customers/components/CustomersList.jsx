import React, { useState } from "react";
import {
  QueryClient,
  QueryClientProvider,
  keepPreviousData,
  useInfiniteQuery,
  useQuery,
} from "@tanstack/react-query";

import { useTable } from "@tanstack/react-table";

import { tableFeaturesConfig } from "./tableFeatures";
import { tableColumnsComfig } from "./tableColumns";
import { fetchUsers } from "../services/claims";
import TableGlobalFilters from "./TableGlobalFilters";
import Pagination from "./Pagination";

const CustomersTable = () => {
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });

  const dataQuery = useQuery({
    queryKey: [
      "users",
      { limit: pagination?.pageIndex, skip: pagination?.pageSize },
    ],
    queryFn: () => fetchUsers(pagination?.pageIndex, pagination?.pageSize),
  });

  const table = useTable({
    key: "users-table", // needed for devtools, omit if you don't want to use the devtools
    features: tableFeaturesConfig,
    columns: tableColumnsComfig,
    data: dataQuery.data?.users ?? [],
  });

  return (
    <div className="overflow-x-auto bg-white shadow-md rounded-lg">
      <TableGlobalFilters />
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  {header.isPlaceholder ? null : (
                    <div
                      style={{
                        cursor: header.column.getCanSort()
                          ? "pointer"
                          : undefined,
                      }}
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      <table.FlexRender header={header} />
                      {{
                        asc: " 🔼",
                        desc: " 🔽",
                      }[header.column.getIsSorted()] ?? null}
                    </div>
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="hover:bg-gray-50">
              {row.getAllCells().map((cell) => (
                <td
                  key={cell.id}
                  className="px-6 py-4 whitespace-nowrap text-sm text-gray-500"
                >
                  <table.FlexRender cell={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination table={table} />
    </div>
  );
};

export default CustomersTable;
