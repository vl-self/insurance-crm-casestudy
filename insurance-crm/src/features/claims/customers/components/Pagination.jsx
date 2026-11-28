import React from "react";
import { useState, useEffect } from "react";

const Pagination = ({ table, pagination }) => {
  const pageSize = [10, 30, 50];
  const [pageInput, setPageInput] = useState(String(pagination.pageIndex + 1));

  // Keep input in sync when Next/Prev buttons are clicked
  useEffect(() => {
    setPageInput(String(pagination.pageIndex + 1));
  }, [pagination.pageIndex]);

  const commitPageChange = () => {
    const page = Number(pageInput);
    const maxPage = table.getPageCount();

    if (!page || page < 1) {
      table.setPageIndex(0);
      setPageInput("1");
    } else if (page > maxPage) {
      table.setPageIndex(maxPage - 1);
      setPageInput(String(maxPage));
    } else {
      table.setPageIndex(page - 1);
    }
  };

  const onPrevClick = () => {
    table.previousPage();
  };

  const onNextClick = () => {
    table.nextPage();
  };

  const onPageSizeChange = (e) => {
    const newSize = parseInt(e.target.value);
    console.log("On pagesize change");
    table.setPageSize(newSize);
  };

  return (
    <div className="flex justify-between m-4">
      <div>
        Showing {pageInput} of TotalPages{" "}
        {table.getPageCount().toLocaleString()}
      </div>
      <div className="flex">
        <select
          onChange={(e) => onPageSizeChange(e)}
          style={{ marginRight: "10px" }}
        >
          {pageSize.map((item) => {
            return (
              <option key={item} value={item}>
                pageSize {item}
              </option>
            );
          })}
        </select>
        <div>
          <button
            aria-label="Previous"
            class="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 transition hover:bg-gray-100"
            onClick={onPrevClick}
            disabled={!table.getCanPreviousPage()}
          >
            <svg
              class="h-5 w-5 transition-transform group-hover:-translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <span className="inline-controls">
            Go to page:
            <input
              aria-label="Go to useQuery page"
              type="number"
              min={1}
              max={table.getPageCount()}
              value={pageInput}
              onChange={(e) => setPageInput(e.target.value)}
              onBlur={commitPageChange}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  commitPageChange();
                }
              }}
              className="page-size-input"
            />
          </span>

          <button
            aria-label="Next"
            class="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 transition hover:bg-gray-100"
            onClick={onNextClick}
            disabled={!table.getCanNextPage()}
          >
            <svg
              class="h-5 w-5 transition-transform group-hover:translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pagination;
