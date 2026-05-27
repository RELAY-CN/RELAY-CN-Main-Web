export function dirname(filePath) {
    return filePath.substring(0, filePath.lastIndexOf('/')).replace(/^\.\//, '');
}