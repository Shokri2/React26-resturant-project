export const formatDate = (value) => {
  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? "-" : date.toLocaleString();
};

export const orderColumns = [
  {
    label: "Items",
    render: (row) =>
      row.items.map((item) => `${item.quantity} x ${item.name}`).join(", "),
  },
  { label: "Total", render: (row) => `$${row.total.toFixed(2)}` },
  // Older orders were saved with a "date" text instead of "createdAt"
  {
    label: "Date",
    render: (row) => (row.createdAt ? formatDate(row.createdAt) : row.date),
  },
];

export const reservationColumns = [
  { label: "Name", render: (row) => row.name },
  { label: "Phone", render: (row) => row.phone },
  { label: "Date", render: (row) => `${row.date} ${row.time}` },
  { label: "Guests", render: (row) => row.guests },
];
