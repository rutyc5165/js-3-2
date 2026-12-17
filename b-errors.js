// // ב
// // 1. שינוי מ-const ל-let כדי לאפשר השמה מחדש ל-fruits
// let fruits = ["בננה", "תפוח", "ענבים"];
// fruits = fruits.concat(["תות"]);

// // 2. תיקון שגיאת כתיב מ-lenght ל-length
// console.log("יש " + fruits.length + " פירות");

// // 3. שימוש ב-toSorted() במקום sort() כדי לא לשנות את סדר המערך המקורי
// const sortedFruits = fruits.toSorted();
// console.log(sortedFruits);
// console.log(fruits);

// // 4. יצירת עותק חדש עם spread ([...fruits]) במקום הפניה ישירה, כדי ש-push לא ישפיע על המקור
// const backup = [...fruits];
// backup.push("אפרסק");
// console.log("במקור יש " + fruits.length + " פירות");

// // 5. שינוי מ-<= ל-< כדי לא לחרוג מגבולות המערך ולהדפיס undefined
// for (let i = 0; i < fruits.length; i++) {
//   console.log(fruits[i]);
// }