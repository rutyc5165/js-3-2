// א1

// const months = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
// const days = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
// function formatHebrewDate(date) {   // הפונקציה שכתבנו בכיתה
//   return `${days[date.getDay()]}, ${date.getDate()} ב${months[date.getMonth()]} ${date.getFullYear()}`;
// }
// function addDays(date, count) {
//   // להחזיר תאריך חדש: count ימים אחרי date. התאריך המקורי לא ישתנה
// const nextDate = new Date(date);
//   nextDate.setDate(nextDate.getDate() + count);
//   return nextDate;
 
// }
// function isWeekend(date) {
//   // להחזיר true אם התאריך הוא שישי או שבת

//   const day = date.getDay();
//   return day === 5 || day === 6;
// }
// const today = new Date();
// const in30Days = addDays(today, 30);

// console.log(formatHebrewDate(today));
// console.log(formatHebrewDate(in30Days), isWeekend(in30Days));
// console.log(formatHebrewDate(today));

// א2
// const list = ["חלב", "לחם", "ביצים"];

// // 1. הוספה לסוף ולהתחלה (משנה את list)
// // השערה: מים, חלב, לחם, ביצים, גבינה
// list.push("גבינה");
// list.unshift("מים");
// console.log("אחרי הוספה:", list.join(", "));

// // 2. הוצאה מהסוף ומההתחלה (משנה את list)
// // השערה: יוצאו גבינה ומים, ויישארו חלב, לחם, ביצים
// const lastItem = list.pop();
// const firstItem = list.shift();
// console.log("יצא מהסוף:", lastItem, "| יצא מההתחלה:", firstItem);
// console.log("מה שנשאר:", list);

// // 3. מחיקת "לחם" והוספת "שוקולד" אחרי "ביצים" (משנה את list)
// // השערה: יימחק "לחם" ויתווסף "שוקולד" אחרי "ביצים"
// const breadIndex = list.indexOf("לחם");
// if (breadIndex !== -1) {
//   list.splice(breadIndex, 1);
// }
// const eggsIndex = list.indexOf("ביצים");
// if (eggsIndex !== -1) {
//   list.splice(eggsIndex + 1, 0, "שוקולד");
// }
// console.log("אחרי שינוי באמצע:", list);

// // 4. מערכים חדשים והעתקה בפיזור (list לא משתנה)
// // השערה: sortedList ו-reversedList חדשים, ו-copy נפרד מ-list
// const sortedList = list.toSorted();
// const reversedList = list.toReversed();
// const copy = [...list];
// copy.push("קפה");
// console.log("sortedList:", sortedList);
// console.log("reversedList:", reversedList);
// console.log("אורך list:", list.length, "| אורך copy:", copy.length);

// // 5. החלפת איבר ראשון בלי לשנות את list בעזרת with
// // השערה: replacedFirst חדש, ו-list נשאר כשהיה
// const replacedFirst = list.with(0, "תה");
// console.log("with(0, 'תה'):", replacedFirst);
// console.log("list אחרי with:", list);

// // 6. פונקציה addItem שמחזירה מערך חדש בלי לשנות את items
// // השערה: shopping יתעדכן פעמיים, והמערך המקורי לא ישתנה
// function addItem(items, item) {
//   return [...items, item];
// }

// let shopping = ["מים"];
// shopping = addItem(shopping, "חלב");
// shopping = addItem(shopping, "חלב");
// console.log("shopping:", shopping);