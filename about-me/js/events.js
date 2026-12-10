console.log('обработчики событий подключены');
const helloBtn = document.querySelector('#hello-btn');
const helloResult = document.querySelector('#hello-result');
helloBtn.addEventListener('click', function () {
    helloResult.style.color = 'green';
    helloResult.textContent = 'Привет студент!';
    helloBtn.textContent = 'Нажал'
});
// 
let count = 0

const counter = document.querySelector('#counter');
const plusBtn = document.querySelector('#plus-btn');
const minusBtn = document.querySelector('#minus-btn');
const resetBtn = document.querySelector('#reset-btn');
const fiveBtn = document.querySelector('#five-btn');

plusBtn.addEventListener('click', function() {
    count = count +1;
    counter.textContent = count;
});

minusBtn.addEventListener('click', function () {
    count = count - 1;
    counter.textContent = count;
});

resetBtn.addEventListener('click', function (){
    count =0;
    counter.textContent = count;
});

fiveBtn.addEventListener('click', function (){
    count = count + 5;
    counter.textContent = count;
});
//
const nameInput = document.querySelector('#name-input');
const nameResult = document.querySelector('#name-result');


nameInput.addEventListener('input', function(){
    const userName = nameInput.value.trim();
    if (userName === '') {
        nameResult.textContent = 'Введите ваше имя';
    } else {
        nameResult.textContent = `Привет, ${userName}! Количесво символов ${userName.length}`;
    }
})
//
const colorBox = document.querySelector('#color-box'); 
const colorBtn = document.querySelector('#color-btn'); 

let isBlue = false;
const colorText = document.querySelector('#color-btn');

colorBtn.addEventListener('click', function () {  
      if (isBlue === false) {
          colorBox.style.backgroundColor = 'pink';
          colorText.textContent = 'Цвет включен';
          isBlue = true;
      } else { 
          colorBox.style.backgroundColor = 'white';
          isBlue = false;
          colorText.textContent = 'Цвет выключен';
      }
    });


//====================================================

const feedbackFrom = document.querySelector('#feedback-form');
const feedbackName = document.querySelector('#feedback-name');
const formResult = document.querySelector('#form-result');

feedbackFrom.addEventListener('submit', function(event) {
    event.preventDefault();

    const userName = feedbackName.value.trim();

    if (userName === '') {
        formResult.textContent = 'Ошибк авведите имя';
        formResult.style.color = 'red';
    } else {
        formResult.textContent = `Спасибо ${userName}! Данные проверены`;
        formResult.style.color = 'green';
    }
})