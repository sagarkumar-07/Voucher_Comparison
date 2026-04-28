const ExcelJS = require('exceljs');
const rawData = require('./vouchers_data.json');

async function createStyledExcel() {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Voucher Data');

    // 1. Define Columns
    worksheet.columns = [
        { header: 'Store (Site)', key: 'site', width: 20 },
        
        // BuyHatke Block (Cols 2-9)
        { header: 'BH Name', key: 'bh_name', width: 25 },
        { header: 'BH SKU', key: 'bh_sku', width: 15 },
        { header: 'BH On', key: 'bh_on', width: 7 },
        { header: 'BH Off', key: 'bh_off', width: 7 },
        { header: 'BH 1-Time', key: 'bh_ot', width: 8 },
        { header: 'BH Val', key: 'bh_val', width: 8 },
        { header: 'BH Cool', key: 'bh_cool', width: 8 },
        { header: 'BH Disc (%)', key: 'bh_disc', width: 12 },

        // Woohoo Block (Cols 10-17)
        { header: 'WH Name', key: 'wh_name', width: 25 },
        { header: 'WH SKU', key: 'wh_sku', width: 15 },
        { header: 'WH On', key: 'wh_on', width: 7 },
        { header: 'WH Off', key: 'wh_off', width: 7 },
        { header: 'WH 1-Time', key: 'wh_ot', width: 8 },
        { header: 'WH Val', key: 'wh_val', width: 8 },
        { header: 'WH Cool', key: 'wh_cool', width: 8 },
        { header: 'WH Disc (%)', key: 'wh_disc', width: 12 },

        // Gyftr Block (Cols 18-25)
        { header: 'GF Name', key: 'gf_name', width: 25 },
        { header: 'GF SKU', key: 'gf_sku', width: 15 },
        { header: 'GF On', key: 'gf_on', width: 7 },
        { header: 'GF Off', key: 'gf_off', width: 7 },
        { header: 'GF 1-Time', key: 'gf_ot', width: 8 },
        { header: 'GF Val', key: 'gf_val', width: 8 },
        { header: 'GF Cool', key: 'gf_cool', width: 8 },
        { header: 'GF Disc (%)', key: 'gf_disc', width: 12 },

        // Maximize Block (Cols 26-33)
        { header: 'MM Name', key: 'mm_name', width: 25 },
        { header: 'MM SKU', key: 'mm_sku', width: 15 },
        { header: 'MM On', key: 'mm_on', width: 7 },
        { header: 'MM Off', key: 'mm_off', width: 7 },
        { header: 'MM 1-Time', key: 'mm_ot', width: 8 },
        { header: 'MM Val', key: 'mm_val', width: 8 },
        { header: 'MM Cool', key: 'mm_cool', width: 8 },
        { header: 'MM Disc (%)', key: 'mm_disc', width: 12 },
    ];

    const getMaxDiscount = (vouch) => {
        if (!vouch) return 0;
        if (vouch.discount !== undefined) return parseFloat(vouch.discount) || 0;
        if (!vouch.offers || !Array.isArray(vouch.offers)) return 0;
        const values = vouch.offers.map(o => parseFloat(o.value) || 0);
        return values.length > 0 ? Math.max(...values) : 0;
    };

    // Simplified comparison criteria
    const isValidCategory = (bh, target) => {
        if (!bh || !target) return false;
        const keys = ['isOnline', 'isOffline', 'coolDownPeriod'];
        return keys.every(key => (bh[key] ?? 0) == (target[key] ?? 0));
    };

    // 2. Add Data Rows
    rawData.forEach(item => {
        const v = item.vouchers;
        worksheet.addRow({
            site: item.site,
            bh_name: v.buyHatke?.improved_name || "N/A",
            bh_sku: v.buyHatke?.sku_id?.toString() || "N/A",
            bh_on: v.buyHatke?.isOnline ?? 0,
            bh_off: v.buyHatke?.isOffline ?? 0,
            bh_ot: v.buyHatke?.isOneTimeUse === null ? 0 : v.buyHatke?.isOneTimeUse,
            bh_val: v.buyHatke?.validity ?? "N/A",
            bh_cool: v.buyHatke?.coolDownPeriod ?? 0,
            bh_disc: getMaxDiscount(v.buyHatke),
            
            wh_name: v.woohoo?.improved_name || "N/A",
            wh_sku: v.woohoo?.sku_id?.toString() || "N/A",
            wh_on: v.woohoo?.isOnline ?? 0,
            wh_off: v.woohoo?.isOffline ?? 0,
            wh_ot: v.woohoo?.isOneTimeUse === null ? 0 : v.woohoo?.isOneTimeUse,
            wh_val: v.woohoo?.validity ?? "N/A",
            wh_cool: v.woohoo?.coolDownPeriod ?? 0,
            wh_disc: getMaxDiscount(v.woohoo),

            gf_name: v.gyftr?.improved_name || "N/A",
            gf_sku: v.gyftr?.sku_id?.toString() || "N/A",
            gf_on: v.gyftr?.isOnline ?? 0,
            gf_off: v.gyftr?.isOffline ?? 0,
            gf_ot: v.gyftr?.isOneTimeUse === null ? 0 : v.gyftr?.isOneTimeUse,
            gf_val: v.gyftr?.validity ?? "N/A",
            gf_cool: v.gyftr?.coolDownPeriod ?? 0,
            gf_disc: getMaxDiscount(v.gyftr),

            mm_name: v.maximize?.improved_name || "N/A",
            mm_sku: v.maximize?.sku_id?.toString() || "N/A",
            mm_on: v.maximize?.isOnline ?? 0,
            mm_off: v.maximize?.isOffline ?? 0,
            mm_ot: v.maximize?.isOneTimeUse === null ? 0 : v.maximize?.isOneTimeUse,
            mm_val: v.maximize?.validity ?? "N/A",
            mm_cool: v.maximize?.coolDownPeriod ?? 0,
            mm_disc: getMaxDiscount(v.maximize)
        });
    });

    // 3. Apply Styling
    worksheet.eachRow((row, rowNumber) => {
        if (rowNumber === 1) {
            row.font = { bold: true, color: { argb: 'FFFFFFFF' } };
            row.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF4472C4' } };
            return;
        }

        const bhVouch = rawData[rowNumber - 2].vouchers.buyHatke;
        const providers = [
            { data: rawData[rowNumber - 2].vouchers.woohoo, range: [10, 17], discIdx: 17 },
            { data: rawData[rowNumber - 2].vouchers.gyftr, range: [18, 25], discIdx: 25 },
            { data: rawData[rowNumber - 2].vouchers.maximize, range: [26, 33], discIdx: 33 }
        ];

        let maxValidDiscount = getMaxDiscount(bhVouch);
        let validDiscountCells = [row.getCell(9)]; 
        let matchFound = false;

        providers.forEach(p => {
            if (isValidCategory(bhVouch, p.data)) {
                matchFound = true;
                // Highlight other provider block Light Green
                for (let i = p.range[0]; i <= p.range[1]; i++) {
                    row.getCell(i).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFC6EFCE' } };
                }
                
                const disc = getMaxDiscount(p.data);
                validDiscountCells.push(row.getCell(p.discIdx));
                if (disc > maxValidDiscount) maxValidDiscount = disc;
            }
        });

        // If at least one other provider matched BH, highlight BH block Light Green too
        if (matchFound) {
            for (let i = 2; i <= 9; i++) {
                row.getCell(i).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFC6EFCE' } };
            }
        }

        // Highlight Highest Discount in Dark Green
        validDiscountCells.forEach(cell => {
            if (parseFloat(cell.value) === maxValidDiscount && maxValidDiscount > 0) {
                cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF006100' } };
                cell.font = { color: { argb: 'FFFFFFFF' }, bold: true };
            }
        });
        
        row.alignment = { horizontal: 'center' };
    });

    await workbook.xlsx.writeFile('Voucher_Categorized_Report.xlsx');
    console.log("🚀 Created: Voucher_Categorized_Report.xlsx");
}

createStyledExcel().catch(err => console.error(err));