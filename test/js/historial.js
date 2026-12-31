export let historyList = [];
try {
  const rows = JSON.parse(localStorage.uaxTests || "[]");
  if (Array.isArray(rows)) historyList = rows;
} catch {}
export function guardar(row) {
  historyList.unshift(row);
  try {
    localStorage.uaxTests = JSON.stringify(historyList);
  } catch {}
}
