console.log('Скрипт подключен');
const fullName = 'Чернова Вера и Миридонов Александр';
const group = 'ИС-2К-25';
let pagesCount = 5;
const isStudent = true;
console.log('Имя:' + fullName);
console.log(`Группа: ${group}, страниц на сайте: ${pagesCount}`);
pagesCount = pagesCount + 1;
console.log(`Помле доработки страниц: ${pagesCount}`);
console.log('Студент:', isStudent);
//Uncaught SyntaxError: Identifier 'fullName' has already been declared (at tasks.js:11:7)//
console.log(typeof 42);
console.log(typeof 'text');
console.log(typeof true);
let notSet;
console.log(typeof notSet);
console.log('5' + 5);
console.log('5' - 2);
console.log(5 + 5);
console.log(Number('12') + 3);
console.log(Number('abc'));
//задача 3//
const width = 8;
const height = 5;
console.log('Площадь:', width * height);
console.log('Периметр', 2 * (width + height));
const mark1 = 5;
const mark2 = 4;
const mark3 = 5;
const average = (mark1 + mark2 + mark3) / 3;
console.log('Средний балл: ', average.toFixed(2));

const totalMinutes = 135;
const hours = Math.floor(totalMinutes / 60);
const minutes = totalMinutes % 60;
console.log(`${totalMinutes} минут = ${hours} ч ${minutes} мин`);
// задача 4 //
const city = 'Чебоксары ';
console.log(city.length);
console.log(city.trim());
console.log(city.trim().toUpperCase());
const text = 'Практика по веб-разработке';
console.log(text.slice(0, 8));
console.log(text.includes('веб'));
const greeting = `Привет, ${fullName}! Добро пожаловать на сайт.`;
console.log(greeting);
// самостоятльно //
let myPhrase = 'Is so cute little kitten';
console.log(myPhrase.length);
console.log(myPhrase.slice(0, 5));
console.log(myPhrase.toUpperCase());
console.log(myPhrase.includes("cute"));
console.log('Привет');
// Uncaught SyntaxError: Invalid or unexpected token (at tasks.js:53:13) не понимает не закрытую скобку// 
// tasks.js:55 Uncaught ReferenceError: fulName is not defined (at tasks.js:55:13) программа пытается использует переменную которой нет.
//Uncaught SyntaxError: Identifier 'pagesCount' has already been declared (at tasks.js:56:5) нельзя повторно в той же области//
// Uncaught SyntaxError: Identifier 'city' has already been declared (at tasks.js:57:7) попытка изменить значение существующей переменной конст//
const rate = 95.5
const rubles = 15000
const result = (rubles / rate);
console.log('Сумма в долларах: ', result.toFixed(2));

// пара 23 условия и циклы//
const userNumber = Number(prompt('Введите целое число'));
if (Number.isNaN(userNumber)) {
    console.log('Это не число');
}else if (userNumber % 2 === 0) {
    console.log(userNumber + ' - чётное');
} else {
    console.log(userNumber + ' - нечётное');
}
const score = 78;
let mark;
if (score >= 90) {
    mark = 5;
}
else if (score >= 75) {
    mark = 4;
}
else if (score >= 60) {
    mark = 3;
}
else {
    mark = 2;
}
console.log(`Баллов: ${score}, оценка: ${mark}`);
const dayNumber = 3;
let dayName;
switch (dayNumber) {
    case 1:
        dayName = 'понедельник';
        break;
    case 2:
        dayName = 'вторник';
        break;
    case 3:
        dayName = 'среда';
        break;
    case 4:
        dayName = 'четверг';
        break;
    case 5:
        dayName = 'пятница';
        break;
    case 6:
        dayName = 'суббота';
        break;
    case 7:
        dayName = 'воскресенье';
        break;
    default:
        dayName = 'такого дня нет';
}
console.log(`День ${dayNumber}: ${dayName}`);
const isWeekend = dayNumber === 6 || dayNumber === 7;
console.log('Выходной:', isWeekend)
for (let i = 1; i < 10; i++) {
    console.log(`7 x ${i} = ${7 * i}`);
}
const n = 5;
let sum = 0;
let k = 1;
while (k <= n) {
    sum = sum + k;
    k = k + 1;
}
console.log(`Сумма чисел от 1 до ${n}: ${sum}`);