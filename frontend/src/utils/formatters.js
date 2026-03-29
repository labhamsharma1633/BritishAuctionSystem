export function formatDate(value) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleString();
}

export function formatCurrency(value) {
  if (
    value === null ||
    value === undefined ||
    value === Infinity ||
    value === "Infinity"
  ) {
    return "No bids yet";
  }

  return Number(value).toLocaleString("en-IN");
}
