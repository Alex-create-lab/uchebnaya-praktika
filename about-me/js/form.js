//1
console.log('Проверка формы подключена');

//2
const form = document.querySelector('#registration-form');
const nameInput = document.querySelector('#student-name');
const emailInput = document.querySelector('#student-email');
const passwordInput = document.querySelector('#student-password');
const result = document.querySelector('#result');

form.addEventListener('submit', function (event) {

  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (name === '') {
    result.textContent = 'Введите имя';
    result.className = 'error';
    return;
  }

  if (name.length < 2) {
    result.textContent = 'Имя слишком короткое';
    result.className = 'error';
    return;
  }

  if (name.length > 30) {
    result.textContent = 'Имя слишком длинное';
    result.className = 'error';
    return;
  }

  // 3
  if (email === '') {
    result.textContent = 'Введите email';
    result.className = 'error';
    return;
  }

  if (!email.includes('@') || !email.includes('.')) {
    result.textContent = 'Неверный email';
    result.className = 'error';
    return;
  }

  if (password.trim() === '') {
    result.textContent = 'Пароль не может состоять только из пробелов';
    result.className = 'error';
    return;
  }

  if (password.length < 6) {
    result.textContent = 'Пароль слишком короткий';
    result.className = 'error';
    return;
  }

  result.textContent = `Данные проверены. Пользователь: ${name}, Email: ${email}`;
  result.className = 'success';

});
// 4
const saveBtn = document.querySelector('#save-name');
const showBtn = document.querySelector('#show-name');
const deleteBtn = document.querySelector('#delete-name');
const savedResult = document.querySelector('#saved-result');

saveBtn.addEventListener('click', function () {
  const name = nameInput.value.trim();

  if (name === '') {
    savedResult.textContent = 'Сначала введите имя';
    return;
  }

  localStorage.setItem('studentName', name);
  savedResult.textContent = 'Имя сохранено';
});

showBtn.addEventListener('click', function () {
  const name = localStorage.getItem('studentName');

  if (name === null) {
    savedResult.textContent = 'Имя не сохранено';
  } else {
    savedResult.textContent = 'Ваше имя: ' + name;
  }
});

deleteBtn.addEventListener('click', function () {
  localStorage.removeItem('studentName');
  savedResult.textContent = 'Имя удалено';
});

const groupInput = document.querySelector('#student-group');
const saveGroupBtn = document.querySelector('#save-group');
const showGroupBtn = document.querySelector('#show-group');
const savedGroupResult = document.querySelector('#saved-group-result');

saveGroupBtn.addEventListener('click', function () {
  const group = groupInput.value.trim();

  if (group === '') {
    savedGroupResult.textContent = 'Сначала введите группу';
    return;
  }

  localStorage.setItem('studentGroup', group);
  savedGroupResult.textContent = 'Группа сохранена';
});

showGroupBtn.addEventListener('click', function () {
  const group = localStorage.getItem('studentGroup');

  if (group === null) {
    savedGroupResult.textContent = 'Группа не сохранена';
  } else {
    savedGroupResult.textContent = 'Ваша группа: ' + group;
  }
});
// 5
const themeBtn = document.querySelector('#theme-btn');
const themeStatus = document.querySelector('#theme-status');

const theme = localStorage.getItem('theme');

if (theme === 'dark') {
  document.body.classList.add('dark');
  themeStatus.textContent = 'Тёмная тема включена';
} else {
  themeStatus.textContent = 'Светлая тема включена';
}

themeBtn.addEventListener('click', function () {
  document.body.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
    themeStatus.textContent = 'Тёмная тема включена';
  } else {
    localStorage.setItem('theme', 'light');
    themeStatus.textContent = 'Светлая тема включена';
  }
});
// 6
const langInput = document.querySelector('#fav-lang');
const saveLangBtn = document.querySelector('#save-lang');
const loadLangBtn = document.querySelector('#load-lang');
const clearLangBtn = document.querySelector('#clear-lang');
const langResult = document.querySelector('#lang-result');

// сохранить
saveLangBtn.addEventListener('click', function () {
  const lang = langInput.value.trim();

  if (lang === '') {
    langResult.textContent = 'Сначала введите язык программирования';
    return;
  }

  localStorage.setItem('favoriteLanguage', lang);
  langResult.textContent = 'Любимый язык сохранён';
});

// показать
loadLangBtn.addEventListener('click', function () {
  const lang = localStorage.getItem('favoriteLanguage');

  if (lang === null) {
    langResult.textContent = 'Язык не сохранён';
  } else {
    langResult.textContent = 'Любимый язык программирования: ' + lang;
  }
});

// очистить
clearLangBtn.addEventListener('click', function () {
  localStorage.removeItem('favoriteLanguage');
  langInput.value = '';
  langResult.textContent = 'Настройка очищена';
});