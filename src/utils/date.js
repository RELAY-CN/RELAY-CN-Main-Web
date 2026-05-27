export function formatTimeMills(timeMills) {
    // timeMills = timeMills * 1000  //（后端为秒，则转为 毫秒再格式化）
    const date = new Date(timeMills);
    let timeStr = date.getFullYear() + "-";
    if (date.getMonth() < 9) {
        timeStr += "0";
    }
    timeStr += date.getMonth() + 1 + "-";
    timeStr += date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
    timeStr += " ";
    timeStr += date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
    timeStr += ":";
    timeStr +=
        date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
    timeStr += ":";
    timeStr +=
        date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
    return timeStr;
}