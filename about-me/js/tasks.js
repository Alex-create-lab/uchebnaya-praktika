console.log('Скрипт подключен');
const fullName = 'Чернова Вера и Миридонов Александр';
const group = 'ИС-2К-25';
let pagesCount = 5;
const isStudent = true;
console.log('Имя: + fullName');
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
const city = 'Чебоксары';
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