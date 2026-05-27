export function bytesToMB(bytes) {
    if (bytes === 0) return '0 MB';
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(2)} MB`;
}

export function longToIp(long) {
    // Ensure the input is a number
    const num = parseInt(long, 10);
    if (isNaN(num)) {
        return 'Invalid IP';
    }
    // Convert long to IP
    return ((num >> 24) & 0xFF) + '.' +
        ((num >> 16) & 0xFF) + '.' +
        ((num >> 8) & 0xFF) + '.' +
        (num & 0xFF);
}

export function longToIp24(long) {
    // Ensure the input is a number
    const num = parseInt(long, 10);
    if (isNaN(num)) {
        return 'Invalid IP';
    }
    // Convert long to IP
    return ((num >> 24) & 0xFF) + '.' +
        ((num >> 16) & 0xFF) + '.' +
        ((num >> 8) & 0xFF) + '.' + '0'
}