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
import { fetchCustomers } from "../services/claims";
import TableGlobalFilters from "./TableGlobalFilters";
import Pagination from "./Pagination";
import CustomersTable from "./CustomersTable";

const CustomersList = () => {
  const [sorting, setSorting] = useState([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });

  const pageSizeQueryKey =
    pagination.pageSize === Infinity ? "all" : pagination.pageSize;

  const dataQuery = useQuery({
    queryKey: [
      "customers",
      "offset",
      pagination.pageIndex,
      pageSizeQueryKey,
      sorting,
      globalFilter,
    ],
    queryFn: () => fetchCustomers({ pagination, sorting, globalFilter }),
    placeholderData: keepPreviousData,
  });

  const table = useTable(
    {
      key: "with-tanstack-query-offset",
      features: tableFeaturesConfig,
      columns: tableColumnsComfig,
      data: dataQuery.data?.rows ?? [],
      rowCount: dataQuery.data?.rowCount,
      getRowId: (row) => String(row.id),
      state: { sorting, globalFilter, pagination },
      onSortingChange: (updater) => {
        setSorting(updater);
        setPagination((previous) => ({ ...previous, pageIndex: 0 }));
      },
      onGlobalFilterChange: (updater) => {
        setGlobalFilter(updater);
        setPagination((previous) => ({ ...previous, pageIndex: 0 }));
      },
      onPaginationChange: setPagination,
      manualFiltering: true,
      manualPagination: true,
      manualSorting: true,
    },
    (state) => state,
  );

  return (
    <div className="overflow-x-auto bg-white shadow-md rounded-lg">
      <TableGlobalFilters table={table} globalFilter={globalFilter} />
      <CustomersTable table={table} />
      <Pagination table={table} pagination={pagination} />
    </div>
  );
};

export default CustomersList;
