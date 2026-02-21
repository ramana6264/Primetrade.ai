export function formatDate(dateValue) {
  if (!dateValue) {
    return 'No due date';
  }

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) {
    return 'No due date';
  }

  return date.toLocaleDateString();
}
