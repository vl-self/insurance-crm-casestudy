import React from "react";

const TableGlobalFilters = ({ table, globalFilter }) => {
  return (
    <div className="p-6 flex justify-between">
      <h1 class="text-lg font-semibold text-gray-900">All Customers</h1>
      <div className="flex">
        <div class="relative max-w-sm">
          <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <svg
              class="h-5 w-5 text-gray-400"
              xmlns="http://w3.org"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
              />
            </svg>
          </div>

          <input
            type="search"
            placeholder="Search..."
            aria-label="Search"
            class="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            value={globalFilter}
            onChange={(event) => table.setGlobalFilter(event.target.value)}
          />
        </div>

        <div className="mx-6">
          <span>Sort By</span>
          <select>
            <option>Newest</option>
            <option>Recent</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default TableGlobalFilters;
