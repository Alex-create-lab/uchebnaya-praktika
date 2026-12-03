console.log('Dom подключён')
/*const mainTitle = document.querySelector('#main-title');
mainTitle.textContent = 'Моя первая работа с DOM';
const message = document.querySelector('#message');
message.textContent = 'Теперь я умею менять содержимое страницы!';*/
// самостоятельно //
const mainTitle = document.querySelector('#main-title');
mainTitle.textContent = 'Практическая работа - Миридонов Александр';
const title = document.querySelector('#student-group');
title.textContent = 'Группа - ИС-2К-25';
console.log(mainTitle.textContent);
// Текст на странице поменялся потому что мы поменяли его в JS указывая айди который был изначально указан в HTML файле//
const studentName = 'Миридонов Александр';
const studentGroup = 'ИС-2К-25';
document.querySelector('#student-name').textContent = `Студент: ${studentName}`;
document.querySelector('#student-group').textContent = `Группа: ${studentGroup}`;
const studentAge = '17'
document.querySelector('#student-age').textContent = `Возраст: ${studentAge}`;
const bestSlang = 'Python'
document.querySelector('#best-slang').textContent = `Любимый язык программирования: ${bestSlang}`;
const productCard = document.querySelector('#product-card');
productCard.style.backgroundColor = '#e9a4e0';
productCard.style.padding = '10px';
productCard.style.border = '2px solid blue';
productCard.style.borderRadius = '10px';
productCard.style.color = 'white';
productCard.style.width = '300px';
const productPrice = document.querySelector('#product-price');
productPrice.style.color = 'green';
productPrice.style.fontWeight = 'bold';
productPrice.style.fontSize = '24px';
/* в css одно правило может
применяться ко всем карточкам.
через element.style меняется оформление конкретного элемента,
например после какого то действия пользователя. */
const items = document.querySelectorAll('#subjects li');
console.log('Количество предметов: ', items.length);
for (const item of items) {
    item.style.color = 'darkblue';
    item.style.fontSize = '20px';
    items[0].textContent = 'Веб-разработка';
    items[2].style.fontWeight = 'bold';
}
const statusText = document.querySelector('#status');
statusText.classList.add('success');
statusText.textContent = 'Статус: выполнено';