// пара 22 условия и циклы//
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