export function formatDate(date: string): string {
  return date;
}

export function apiDateToInput(apiDate: string): string {
  if (!apiDate) return "";
  const parts = apiDate.trim().split("-");
  if (parts.length === 3 && parts[0].length === 2 && parts[2].length === 4) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return apiDate;
}

export function inputDateToApi(inputDate: string): string {
  if (!inputDate) return "";
  const parts = inputDate.trim().split("-");
  if (parts.length === 3 && parts[0].length === 4 && parts[2].length === 2) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return inputDate;
}
