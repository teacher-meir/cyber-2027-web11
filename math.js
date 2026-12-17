// math.js - ההדגמות מהמצגת של שיעור 3

// #region ערך מוחלט ועיגול
console.log(Math.abs(-5)); // 5
console.log(Math.ceil(4.12)); // עיגול כלפי מעלה - 5
console.log(Math.floor(4.12)); // 4 כלפי מטה
console.log(Math.round(4.12)); // 4 לפי ערך מספרי
console.log(Math.round(4.55)); // 5
console.log(Math.trunc(4.8)); // 4
console.log(Math.trunc(-4.8)); // -4 כאן ההבדל בין floor/truc
console.log(Math.trunc("4.9a")); // NaN (Not a Number)
console.log(Math.trunc("4.9")); // 4
console.log(Math.sign(-7)); // -1
console.log(Math.sign(7)); // 1
console.log(Math.sign(0)); // 0
// #endregion

console.log('==================================');

// #region מקסימום, חזקות והגרלות
console.log(Math.max(4, 5, 9, 2)); // 9
console.log(Math.min(4, 5, 9, 2)); // 2
console.log(Math.pow(2, 3)); // 8
console.log(2 ** 3); // 8
console.log(Math.sqrt(9)); // 3
console.log(Math.PI); // 3.14...
console.log(Math.random()); // 0..1 מגריל מספר עשרוני בין

// מגרילה בין מינימום למקסימום כולל
function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
const MIN_NUMBER = 5;
const MAX_NUMBER = 10;
console.log(randomBetween(MIN_NUMBER, MAX_NUMBER)); // (5..10)
// #endregion

console.log('==================================');

// #region TODO: שטח מעגל
// - בדף שני עיגולים בגדלים שונים. לחיצה על עיגול מציגה בדף את השטח שלו
// - השטח יוצג מעוגל ל-3 ספרות אחרי הנקודה
// - הפונקציה תקבל את הרדיוס, ושום מספר בקוד לא יופיע בלי שם (קבוע)
// כלים: Math.PI · Math.round · קבוע לעיגול · onclick

function createCircle(radius) {
  // radius = Math.floor(radius);
  return `<div 
            class="circle" style="width: ${radius}px; height: ${radius}px;"
            onclick="showArea(${radius})">
          </div>`;
}

for (let i = 100; i <= 200; i += 50) {
  document.body.innerHTML += createCircle(i);
}


/**
 * מציגה בדף את שטח המעגל שהרדיוס שלו נשלח, מעוגל ל-3 ספרות אחרי הנקודה.
 * @param {number} radius רדיוס המעגל
 */
function showArea(radius) {
  let area = 2 * Math.PI * radius; // 628.3185 -> 628.319
  area = Math.round(area * 1000) / 1000;
  alert(area);
}
// #endregion
