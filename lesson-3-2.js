// א1

const months = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
const days = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
function formatHebrewDate(date) {   // הפונקציה שכתבנו בכיתה
  return `${days[date.getDay()]}, ${date.getDate()} ב${months[date.getMonth()]} ${date.getFullYear()}`;
}
function addDays(date, count) {
  // להחזיר תאריך חדש: count ימים אחרי date. התאריך המקורי לא ישתנה
const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + count);
  return nextDate;
 
}
function isWeekend(date) {
  // להחזיר true אם התאריך הוא שישי או שבת

  const day = date.getDay();
  return day === 5 || day === 6;
}
const today = new Date();
const in30Days = addDays(today, 30);

console.log(formatHebrewDate(today));
console.log(formatHebrewDate(in30Days), isWeekend(in30Days));
console.log(formatHebrewDate(today));
