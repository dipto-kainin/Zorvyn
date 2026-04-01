import * as XLSX from 'xlsx';

/**
 * Normalize a header string → lowercase, no spaces
 */
const normalizeHeader = (header) =>
  String(header).toLowerCase().replace(/[\s_\-]/g, '');

/**
 * Attempt to coerce a cell value to a JS Date ISO string
 */
const parseDate = (value) => {
  if (!value) return null;

  // Excel serial number
  if (typeof value === 'number') {
    const date = XLSX.SSF.parse_date_code(value);
    if (date) {
      const d = new Date(date.y, date.m - 1, date.d);
      return d.toISOString().slice(0, 10);
    }
  }

  // String date
  const d = new Date(value);
  if (!isNaN(d)) return d.toISOString().slice(0, 10);

  return null;
};

/**
 * Parse an uploaded .xlsx / .xls file and return an array of transaction objects.
 *
 * Expected columns (case-insensitive, spaces/underscores ignored):
 *   date | amount | category | type | description (optional)
 *
 * Returns: { transactions: [], errors: [] }
 */
export const parseExcelFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = e.target.result;
        const workbook = XLSX.read(data, { type: 'array', cellDates: true });

        // Use first sheet
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const raw = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });

        if (raw.length < 2) {
          resolve({ transactions: [], errors: ['The sheet appears to be empty.'] });
          return;
        }

        // Parse header row
        const headers = raw[0].map((h) => normalizeHeader(h));
        const rows = raw.slice(1).filter(row => row.some(cell => cell !== ''));

        const errors = [];
        const transactions = [];

        // Column index mapping
        const col = {
          date:        headers.findIndex(h => h.includes('date')),
          amount:      headers.findIndex(h => h.includes('amount') || h.includes('value')),
          category:    headers.findIndex(h => h.includes('category') || h.includes('cat')),
          type:        headers.findIndex(h => h.includes('type') || h.includes('kind')),
          description: headers.findIndex(h => h.includes('desc') || h.includes('note') || h.includes('remark')),
        };

        if (col.date < 0)     errors.push('Could not find a "Date" column.');
        if (col.amount < 0)   errors.push('Could not find an "Amount" column.');
        if (col.category < 0) errors.push('Could not find a "Category" column.');
        if (col.type < 0)     errors.push('Could not find a "Type" column (income/expense).');

        if (col.date < 0 || col.amount < 0 || col.category < 0 || col.type < 0) {
          resolve({ transactions: [], errors });
          return;
        }

        rows.forEach((row, idx) => {
          const rowNum = idx + 2;
          const rawDate     = row[col.date];
          const rawAmount   = row[col.amount];
          const rawCategory = row[col.category];
          const rawType     = row[col.type];
          const rawDesc     = col.description >= 0 ? row[col.description] : '';

          const date = parseDate(rawDate);
          if (!date) { errors.push(`Row ${rowNum}: Invalid date "${rawDate}"`); return; }

          const amount = parseFloat(rawAmount);
          if (isNaN(amount) || amount <= 0) { errors.push(`Row ${rowNum}: Invalid amount "${rawAmount}"`); return; }

          const category = String(rawCategory).trim();
          if (!category) { errors.push(`Row ${rowNum}: Missing category`); return; }

          const typeRaw = String(rawType).toLowerCase().trim();
          const type = typeRaw.includes('income') || typeRaw === 'in' || typeRaw === 'credit'
            ? 'income'
            : typeRaw.includes('expense') || typeRaw === 'out' || typeRaw === 'debit'
              ? 'expense'
              : null;

          if (!type) { errors.push(`Row ${rowNum}: Type must be "income" or "expense", got "${rawType}"`); return; }

          transactions.push({
            id:          `xl-${Date.now()}-${rowNum}`,
            date,
            amount,
            category,
            type,
            description: String(rawDesc).trim() || category,
          });
        });

        resolve({ transactions, errors });
      } catch (err) {
        reject(new Error(`Failed to parse Excel file: ${err.message}`));
      }
    };

    reader.onerror = () => reject(new Error('Could not read the file.'));
    reader.readAsArrayBuffer(file);
  });
};

/**
 * Export transactions array to CSV and trigger download
 */
export const exportToCSV = (transactions, filename = 'transactions.csv') => {
  const headers = ['Date', 'Amount', 'Category', 'Type', 'Description'];
  const rows = transactions.map(t => [
    t.date, t.amount, t.category, t.type, t.description,
  ]);

  exportRowsToCSV(headers, rows, filename);
};

/**
 * Export transactions array to JSON and trigger download
 */
export const exportToJSON = (transactions, filename = 'transactions.json') => {
  const json = JSON.stringify(transactions, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Export arbitrary tabular data to CSV and trigger download
 */
export const exportRowsToCSV = (headers, rows, filename = 'report.csv') => {
  const csvContent = [headers, ...rows]
    .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
