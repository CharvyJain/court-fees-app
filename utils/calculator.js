/**
 * Court Fees Calculator Formula
 * Implements the tiered calculation based on input value
 */

export function calculateCourtFees(value) {
    // Return empty string for empty or zero input
    if (!value || value === 0) {
        return '';
    }

    const num = parseInt(value, 10);

    if (isNaN(num) || num < 0) {
        return '';
    }

    let result;

    if (num <= 100) {
        // ROUNDUP(value/5) * 0.6
        result = Math.ceil(num / 5) * 0.6;
    } else if (num <= 1000) {
        // ROUNDUP((value-100)/10) * 1.1 + 12
        result = Math.ceil((num - 100) / 10) * 1.1 + 12;
    } else if (num <= 10000) {
        // ROUNDUP((value-1000)/100) * 7.5 + 111
        result = Math.ceil((num - 1000) / 100) * 7.5 + 111;
    } else if (num <= 20000) {
        // ROUNDUP((value-10000)/500) * 30 + 786
        result = Math.ceil((num - 10000) / 500) * 30 + 786;
    } else if (num <= 30000) {
        // ROUNDUP((value-20000)/1000) * 40 + 1386
        result = Math.ceil((num - 20000) / 1000) * 40 + 1386;
    } else if (num <= 50000) {
        // ROUNDUP((value-30000)/2000) * 60 + 1786
        result = Math.ceil((num - 30000) / 2000) * 60 + 1786;
    } else if (num <= 100000) {
        // ROUNDUP((value-50000)/4000) * 80 + 2386
        result = Math.ceil((num - 50000) / 4000) * 80 + 2386;
    } else {
        // ROUNDUP((value-100000)/10000) * 100 + 3426
        result = Math.ceil((num - 100000) / 10000) * 100 + 3426;
    }

    // Return rounded whole number
    return Math.round(result).toString();
}
