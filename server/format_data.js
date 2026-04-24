const ExcelJS = require('exceljs');
const rawData = require('./vouchers_data.json'); 

async function createStyledExcel() {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Voucher Data');

    // 1. Define Columns
    worksheet.columns = [
        { header: 'Store Name', key: 'store', width: 25 },
        { header: 'BuyHatke Voucher', key: 'bh_name', width: 30 },
        { header: 'BH Discount (%)', key: 'bh_disc', width: 15 },
        { header: 'Woohoo Voucher', key: 'wh_name', width: 30 },
        { header: 'WH Discount (%)', key: 'wh_disc', width: 15 },
        { header: 'Gyftr Voucher', key: 'gf_name', width: 30 },
        { header: 'GF Discount (%)', key: 'gf_disc', width: 15 },
        { header: 'Maximize Money Voucher', key: 'mm_name', width: 30 },
        { header: 'MM Discount (%)', key: 'mm_disc', width: 15 }
    ];

    const getMaxDiscount = (offers) => {
        if (!offers || !Array.isArray(offers) || offers.length === 0) return 0;
        const values = offers.map(o => parseFloat(o.value) || 0);
        return Math.max(...values);
    };

    // 2. Add Data Rows
    rawData.forEach(item => {
        const ext = item.external || {};
        worksheet.addRow({
            store: item.storeName,
            bh_name: item.buyHatke?.title || "N/A",
            bh_disc: parseFloat(item.buyHatke?.discount) || 0,
            wh_name: ext.woohoo?.name || "N/A",
            wh_disc: getMaxDiscount(ext.woohoo?.offers),
            gf_name: ext.gyftr?.name || "N/A",
            gf_disc: getMaxDiscount(ext.gyftr?.offers),
            mm_name: ext.maximize_money?.name || "N/A",
            mm_disc: getMaxDiscount(ext.maximize_money?.offers)
        });
    });

    // 3. Apply Styling and Highlighting
    worksheet.eachRow((row, rowNumber) => {
        // Style Header Row
        if (rowNumber === 1) {
            row.font = { bold: true, color: { argb: 'FFFFFFFF' } };
            row.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF4472C4' } };
            row.alignment = { horizontal: 'center' };
            return;
        }

        // Discount Column Indices in the row: 3, 5, 7, 9
        const discIndices = [3, 5, 7, 9];
        const values = discIndices.map(i => parseFloat(row.getCell(i).value) || 0);
        const maxVal = Math.max(...values);

        discIndices.forEach(i => {
            const cell = row.getCell(i);
            
            // Center the discount text
            cell.alignment = { vertical: 'middle', horizontal: 'center' };

            // Highlight Maximum (if > 0)
            if (parseFloat(cell.value) === maxVal && maxVal > 0) {
                cell.fill = {
                    type: 'pattern',
                    pattern: 'solid',
                    fgColor: { argb: 'FFC6EFCE' } // Light Green
                };
                cell.font = { color: { argb: 'FF006100' }, bold: true };
            }
        });
    });

    // 4. Save File
    await workbook.xlsx.writeFile('Voucher_Comparison.xlsx');
    console.log("🚀 Success! Created styled Voucher_Comparison.xlsx");
}

createStyledExcel().catch(err => console.error(err));