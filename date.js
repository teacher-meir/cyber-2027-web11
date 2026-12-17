// date.js - ההדגמות מהמצגת של שיעור 3

// #region ארבעה בנאים
const d1 = new Date(); // תאריך נוכחי
console.log(d1);

const d2 = new Date(2020, 0, 28, 10, 45, 3); // 28/1/2020 10:45:03
console.log(d2);

const d3 = new Date("October 13, 2014 11:13:00"); // 13/10/2014 11:13:00
console.log(d3);

const t = d1.getTime(); // 1/1/1970 00:00 מספר אלפיות השניה שעברו מ
const d4 = new Date(t);
console.log(d4);

// auto getTime()
console.log('diff', d3 - d4);
console.log('before', d3 < d4); // הופך למספר ואח"כ מחשב
console.log('=', new Date() === new Date()); // הופך למספר ואח"כ מחשב

// #endregion

console.log('==================================');

// #region קריאת חלקים (get)
const dateParts = new Date(2026, 10, 29, 22, 35, 58);
console.log(dateParts.getDate()); // יום בחודש - 29
console.log(dateParts.getMonth() + 1); // אינדקס של חודש - 11
console.log(dateParts.getFullYear()); // שנה - 2026
console.log(dateParts.getDay() + 1); // אינדקס של יום בשבוע - 1
console.log(dateParts.getHours(), dateParts.getMinutes(), dateParts.getSeconds()); // 22 35 58
// #endregion

console.log('==================================');

// #region קביעת ערכים (set) והצגה
const DAYS_TO_ADD = 50;
const d5 = new Date();
d5.setDate(d5.getDate() + DAYS_TO_ADD); // יודע לעדכן אוטומטית את שאר הערכים
console.log('+50:', d5);

const dateToSet = new Date();
dateToSet.setDate(20); // עדכון יום בחודש
dateToSet.setMonth(2); // עדכון לחודש שלישי
dateToSet.setFullYear(2005); // עדכון שנה
dateToSet.setHours(8);
dateToSet.setMinutes(30);
dateToSet.setSeconds(5);
console.log('date:', dateToSet.toDateString()); // רק תאריך
console.log('time', dateToSet.toTimeString()); // רק שעה


const dt1 = new Date(), dt2 = new Date();

console.log('זהה: ', dt1.toDateString() === dt2.toDateString());

dt1.setHours(0);
dt1.setMinutes(0);
dt1.setSeconds(0);
dt1.setMilliseconds(0);
dt2.setHours(0);
dt2.setMinutes(0);
dt2.setSeconds(0);
dt2.setMilliseconds(0);

console.log('זהה: ', dt1 <= dt2 && dt1 >= dt2); // השוואת ערך
console.log('כתובת זהה: ', dt1 === dt2); // השוואת כתובות 

// #endregion

console.log('==================================');

// #region הפרש בין תאריכים
const MS_PER_SECOND = 1000;
const SECONDS_PER_MINUTE = 60;
const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 24;
const MS_PER_MINUTE = MS_PER_SECOND * SECONDS_PER_MINUTE;
const MS_PER_DAY = MS_PER_MINUTE * MINUTES_PER_HOUR * HOURS_PER_DAY;

const start = new Date("2026-11-29");
const end = new Date("2027-01-15");
const daysBetween = Math.round((end - start) / MS_PER_DAY);
const secondsSinceStart = Math.floor((new Date() - start) / MS_PER_SECOND);
console.log(secondsSinceStart);

// #endregion

console.log('==================================');

// #region TODO: תאריך בעברית והפרש ימים
// - פונקציה שמקבלת תאריך ומחזירה משפט כמו שישי, 5 בדצמבר 2025 (עם שם היום ושם החודש בעברית)
// - פונקציה שמקבלת שני תאריכים ומחזירה כמה ימים יש ביניהם
// - בדיקה: הפרש בין 1/1/2024 ל-15/1/2024 הוא 14 ימים
// כלים: מערכי שמות · getDay · getMonth · חיסור תאריכים · Math.round · קבועים להמרת יחידות

/**
 * מחזירה משפט בעברית עם שם היום, התאריך ושם החודש, למשל "שישי, 5 בדצמבר 2025".
 * @param {Date} date התאריך להצגה
 * @returns {string} המשפט בעברית
 */
function formatHebrewDate(date) {
    const weekdays = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
    const months = ['ינואר', 'פברואר', '', '', '', '', '', '', '', '', '', 'דצמבר'];
    
    const myDay = date.getDay(); // 4
    const myMonth = date.getMonth(); // 11
    return `יום ${weekdays[myDay]}, ${date.getDate()} ב${months[myMonth]} ${date.getFullYear()}`;
}

console.log(formatHebrewDate(new Date(2026, 11))); // אם לא שלחנו יום אוטומטית הראשון לחודש
console.log(formatHebrewDate(new Date())); 

/**
 * מחזירה כמה ימים שלמים יש בין שני תאריכים, בלי קשר לסדר שלהם.
 * @param {Date} date1 התאריך הראשון
 * @param {Date} date2 התאריך השני
 * @returns {number} מספר הימים בין שני התאריכים
 */
function dateDifferenceInDays(date1, date2) {

}
// #endregion
