import StatusLabel from "./StatusLabel";

export const tableColumnsComfig = [
  {
    accessorKey: "firstName",
    header: "Customer Name",
    accessorFn: (row) => `${row.firstName ?? ""} ${row.lastName ?? ""}`.trim(),
  },
  // {
  //   id: "customerName", // Replaces accessorKey
  //   header: "Customer Name",
  //   accessorFn: (row) => `${row.firstName ?? ""} ${row.lastName ?? ""}`.trim(),
  //   cell: (info) => info.getValue(),
  //   sortingFn: "alphanumeric",
  // },
  {
    accessorKey: "company.name",
    header: "Company",
  },
  {
    accessorKey: "phone",
    header: "Phone Number",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "address.country",
    header: "Country",
  },
  {
    id: "status", // Replaces accessorKey
    header: "Status",
    accessorFn: (row) => (row.id % 2 == 0 ? true : false),
    cell: ({ getValue, row }) => {
      const isActive = getValue(); // Gets the string from accessorFn

      return <StatusLabel isActive={isActive} />;
    },
  },
];
