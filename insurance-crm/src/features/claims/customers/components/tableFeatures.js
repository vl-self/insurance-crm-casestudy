import {
  columnFilteringFeature,
  createSortedRowModel,
  sortFn_alphanumeric,
  sortFn_text,
  sortFn_datetime,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSortingFeature,
  tableFeatures,
  createFilteredRowModel,
  filterFn_includesString,
  filterFn_inNumberRange,
} from "@tanstack/react-table";

const filterFeatureOptions = {
  columnFilteringFeature,
  filteredRowModel: createFilteredRowModel(), // if using client-side filtering
  // manualFiltering: true, // if using manual server-side filtering
  filterFns: {
    includesString: filterFn_includesString,
    inNumberRange: filterFn_inNumberRange,
  },
  // globalFilteringFeature,
};
const sortingFeatureOptions = {
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(), // if using client-side sorting
  // manualSorting: true, // if using manual server-side sorting
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    text: sortFn_text,
    datetime: sortFn_datetime,
  },
};

// export const tableFeaturesConfig = tableFeatures({
//   ...{
//     rowPaginationFeature,
//     manualPagination: true,
//   },
//   ...filterFeatureOptions,
//   ...sortingFeatureOptions,
// });

export const tableFeaturesConfig = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSortingFeature,
  // Client-side filtering, sorting, and pagination row models are not
  // required because those operations are handled manually on the server.
  // Omitting the filtered and sorted row models also omits their page-reset
  // hooks, so pagination is reset in the change handlers below.
});
