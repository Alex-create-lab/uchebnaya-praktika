const massage = document.querySelector('#up');
massage.textContent = "практика УП 09";

const studentgroup = document.querySelector('#student-group');
studentgroup.textContent = "ИС-2к-25"

const studentName = 'Миридонов Александр';
const studentGroup = 'Ис-2к-25';

document.querySelector('#student-name').textContent = `Студент: ${studentName}`;
document.querySelector('#student-group').textContent = `Группа: ${studentGroup}`;


const statusText = document.querySelector('#status');
statusText.classList.add('success');
statusText.textContent = 'Практическая завершена!';