// array.js - ההדגמות מהמצגת של שיעור 3

// #region מערך: רשימה מסודרת
const arr1 = new Array(10); // מערך בגודל 10, כל הערכים undefined
const arr2 = new Array("🌸", "🌷", "🌻"); // מערך עם 3 פריטים
const fruits = ["🍎", "🍌", "🍇", "🍊"];
console.log(arr1[0]); // undefined
console.log(fruits[fruits.length - 1]); // 🍊 מקום אחרון
console.log(fruits.at(-1)); // 🍊 מקום אחרון
console.log(fruits.at(-2)); // 🍇
// #endregion

console.log('==================================');

// #region המערך גדל אוטומטית
const skyIcons = ["🌞", "🌈"];

// skyIcons[0] = "hello"; // דורס מקום ראשון

skyIcons[skyIcons.length] = "🌙"; // ["🌞", "🌈", "🌙"]
console.log(skyIcons.length); // 3
skyIcons[skyIcons.length + 2] = "⭐"; // ["🌞", "🌈", "🌙", undefined, undefined, "⭐"]
console.log(skyIcons.length); // 5
console.log(skyIcons[4]); // undefined
// #endregion

console.log('==================================');

// #region for...of על מערך
const school = ["📚", "🎒", "📏", "🔔"];

for (let i = 0; i < school.length; i++) {
  console.log(i, school[i]);
  // school[i] = "hello";
}

// 0 📚
// 1 🎒
// 2 📏
// 3 🔔

for (const item of school) {
  console.log(item);

  // הוא עותק הערך במערך לא מתעדכן item-בגלל ש
  // item = "hello";
}
// 📚
// 🎒
// 📏
// 🔔

// #endregion

console.log('==================================');

// #region push, pop, shift, unshift
const basket = ["🍎", "🍌"];
basket.push("🍇");
basket.push("🍊", "🍓", "🍒");
basket.unshift("🥝", "🍋", "🍍");
const first = basket.shift();
const last = basket.pop();
console.log(basket); //  ['🍋', '🍍', '🍎', '🍌', '🍇', '🍊', '🍓']
// #endregion

console.log('==================================');

// #region splice: מחיקה, הוספה והחלפה
const houseItems = ["🏠", "🌳", "🌻", "🌙", "⭐", "🌈"];

houseItems.splice(2, 2);
console.log(houseItems); // ["🏠", "🌳", "⭐", "🌈"]

houseItems.splice(2, 0, "🔑", "📚", "🎒");
console.log(houseItems); // ["🏠", "🌳", "🔑", "📚", "🎒", "⭐", "🌈"]

// מוחק אחד ממיקום 1 ומוסיף את הכוכבית ב-1
// מחליף עץ בכוכבית
houseItems.splice(1, 1, "*");
console.log(houseItems);
// #endregion

console.log('==================================');

// #region reverse, sort ו-join
const vehicles = ["🛻", "🚗", "🚌", "🚲"];
vehicles.reverse(); // ["🚲", "🚌", "🚗", "🛻"]

console.log(vehicles.join()); // "🚲,🚌,🚗,🛻"
console.log(vehicles.join(" "));// "🚲 🚌 🚗 🛻"
console.log(vehicles.join("-"));// // "🚲-🚌-🚗-🛻"

const fruitNames = ["banana 🍌", "apple 🍎", "grape 🍇"];
fruitNames.sort();
console.log(fruitNames); // ["apple 🍎", "banana 🍌", "grape 🍇"]

const nums = [10, 9, 1];
nums.sort(); // ממיין לפי ערך מחרוזתי
console.log(nums); // [1, 10, 9]
// #endregion

console.log('==================================');

// #region slice ו-concat: מערך חדש
const tools = ["🔨", "🔧", "📏", "🔑", "🔦", "🧲", "🔔"];
console.log(tools.slice(1, 5)); // ["🔧", "📏", "🔑", "🔦"]
console.log(tools.slice(3)); // ["🔑", "🔦", "🧲", "🔔"]
console.log(tools.slice(-3)); // ["🔦", "🧲", "🔔"]

const flowerList = ["🌸", "🌷", "🌻"], weatherList = ["🌞", "🌈"];
const garden = flowerList.concat(weatherList); // שרשור
// ["🌸", "🌷", "🌻", "🌞", "🌈"]
console.log(tools);
// #endregion

console.log('==================================');

// #region spread (...) במערכים ובאובייקטים
const flowerIcons = ["🌸", "🌷"], weatherIcons = ["🌞", "🌈"];

const allIcons = [...flowerIcons, "🎁", ...weatherIcons];
// ["🌸", "🌷", "🎁", "🌞", "🌈"]

const nested = [...flowerIcons, "🎁", weatherIcons];
// ["🌸", "🌷", "🎁", ["🌞", "🌈"]]

const copyIcons = [...flowerIcons]; // ["🌸", "🌷"]
const copy = flowerIcons; // אותה כתובת

copyIcons[0] = 100; // המערך המקורי לא ישתנה
copy[0] = 100; // המערך המקורי כן ישתנה


const student = { name: "Rivka", grade: 90 };
const updated = {
  ...student, // עובר על כל התכונות ומעתיק אותן
  grade: 95, // דורס ערך קודם
  x: 5 // מוסיף
};
console.log(student.grade, updated.grade);
// #endregion

console.log('==================================');

// #region הגרסאות שלא משנות את המקור
const plants = ["tulip 🌷", "apple 🍎", "daisy 🌼"];
const sortedPlants = plants.toSorted();
console.log(sortedPlants);
console.log(plants);
// #endregion

console.log('==================================');

// #region const ומערכים
const constList = ["🍎", "🍌"];
constList.push("🍇");
// constList = [];   // שורה שגורמת לשגיאה, מושבתת כדי שהקובץ ימשיך לרוץ
// #endregion

console.log('==================================');

// #region הפניה מול העתקה
const listA = ["🍎", "🍌"];
const listB = listA;
const listC = [...listA];
listB.push("🍇");
console.log(listA.length, listC.length);
// #endregion

console.log('==================================');

// #region חיפוש במערך, ופיזור לפונקציה
const home = ["🏠", "🌳", "📚"];
console.log(home.indexOf("🌳"));
console.log(home.indexOf("⭐"));
console.log(home.includes("📚"));
console.log(Math.max(...[4, 8, 2]));
// #endregion

console.log('==================================');

// #region פונקציה שמקבלת מערך (1)
function addInPlace(list, item) {
  list.push(item);
}
const bouquet = ["🌸"];
addInPlace(bouquet, "🌷");
console.log(bouquet);
// #endregion

console.log('==================================');

// #region פונקציה שמקבלת מערך (2)
function addNew(list, item) {
  return [...list, item];
}
const original = ["🌸"];
const result = addNew(original, "🌷");
console.log(original);
console.log(result);
// #endregion

console.log('==================================');

// #region TODO: רשימת שמות
// - מערך שמות שמוצג בדף, כל שם בשורה
// - כפתור הוסף שם (עם prompt) ליד כל שם כפתור מחק
// - כפתור הצג ממוין מציג את הרשימה לפי א-ב, בלי לשנות את המערך המקורי
// כלים: push · splice · toSorted · for...of או for · innerHTML · onclick

/**
 * מציירת בדף את רשימת השמות: כל שם בשורה משלו עם כפתור מחיקה, וכפתורי הוספה והצגה ממוינת.
 */
function render() {

}

/**
 * מבקשת שם חדש (prompt), מוסיפה אותו לסוף המערך ומציירת מחדש.
 */
function addName() {

}

/**
 * מוחקת מהמערך את השם שנמצא במיקום שנשלח, ומציירת מחדש.
 * @param {number} index המיקום של השם למחיקה
 */
function removeName(index) {

}

/**
 * מציגה את השמות ממוינים לפי א-ב, בלי לשנות את המערך המקורי.
 */
function showSorted() {

}
// #endregion
