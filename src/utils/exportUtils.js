/**
 * Utility functions for exporting data to CSV and formatting
 */

/**
 * Export JSON array of objects to CSV with UTF-8 BOM encoding
 * so Microsoft Excel opens Vietnamese characters without decoding errors.
 * 
 * @param {string} filename - Output filename (e.g. 'koenigsegg_vip_leads.csv')
 * @param {Array<Object>} data - Array of row data objects
 * @param {Array<{key: string, label: string}>} headers - Custom headers definition
 */
export function exportToCSV(filename, data, headers) {
    if (!data || !data.length) {
        alert('Không có dữ liệu để xuất file CSV.');
        return;
    }

    // Determine header keys and labels
    const fields = headers || Object.keys(data[0]).map(key => ({ key, label: key }));
    
    // Construct CSV Header Row
    const headerRow = fields.map(f => `"${String(f.label).replace(/"/g, '""')}"`).join(',');

    // Construct CSV Body Rows
    const bodyRows = data.map(row => {
        return fields.map(f => {
            const val = row[f.key];
            if (val === null || val === undefined) return '""';
            const strVal = typeof val === 'object' ? JSON.stringify(val) : String(val);
            return `"${strVal.replace(/"/g, '""')}"`;
        }).join(',');
    });

    const csvContent = [headerRow, ...bodyRows].join('\r\n');
    
    // Prefix with UTF-8 Byte Order Mark (\uFEFF)
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename.endsWith('.csv') ? filename : `${filename}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

/**
 * Format currency number to USD string format
 * @param {number|string} amount 
 * @returns {string}
 */
export function formatUSD(amount) {
    if (amount === null || amount === undefined || amount === '') return 'N/A';
    const num = Number(String(amount).replace(/[^0-9.-]+/g, ''));
    if (isNaN(num)) return String(amount);
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(num);
}
