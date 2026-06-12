import XLSX from 'xlsx';

const EXCEL_PATH = 'C:/Users/Spoorthi R/OneDrive/Documents/updates_data.xlsx';
const workbook = XLSX.readFile(EXCEL_PATH);
const sheetName = workbook.SheetNames.find(name => {
  const sheet = workbook.Sheets[name];
  return XLSX.utils.sheet_to_json(sheet).length > 0;
}) || workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];
const rows = XLSX.utils.sheet_to_json(sheet, { defval: '' })
  .filter(row => Object.values(row).some(v => String(v).trim() !== ''))
  .slice(0, 5);
console.log(JSON.stringify(rows, null, 2));
