console.log('jQuery подключена');
console.log('Версия:', $.fn.jquery);
//2
$('#change-btn').click(function () {
  $('#message')
    .text('Я изучаю jQuery')
    .css('color', 'green')
    .css('font-size', '20px');
});
//3

$('#hide-btn').click(function () {
  $('#info-box').hide();
});

$('#show-btn').click(function () {
  $('#info-box').show();
});

$('#toggle-btn').click(function () {
  $('#info-box').toggle();
});
//4

$('#hello-btn').click(function () {

  const name = $('#name-input').val().trim();

  if (name === '') {
    $('#hello-result')
      .text('Введите имя')
      .css('color', 'red');
  } else if (name.length < 2) {
    $('#hello-result')
      .text('Имя должно содержать минимум 2 символа')
      .css('color', 'red');
  } else {
    $('#hello-result')
      .text('Привет, ' + name + '!')
      .css('color', 'green');
  }

});
//5

$('#load-btn').click(function () {

  $('#users').text('Загрузка...');

  $.ajax({
    url: "https://jsonplaceholder.typicode.com/users",
    method: 'GET',

    success: function (users) {

      $('#users').empty();

      $('<p>').text('Всего пользователей: ' + users.length).appendTo('#users');

      for (const user of users) {

        const card = $('<div>').addClass('card');

        $('<h3>').text(user.name).appendTo(card);
        $('<p>').text('Email: ' + user.email).appendTo(card);

        $('<p>').text('Телефон: ' + user.phone).appendTo(card);

        $('<p>').text('Город: ' + user.address.city).appendTo(card);

        $('#users').append(card);
      }

    },

    error: function () {
      $('#users').text('Ошибка загрузки');
    }

  });

});
//6

$('#course-btn').click(function () {
  $('#course-info')
    .text('Дисциплина: Разработка веб-приложений, Группа: ИС-2К-25, Студент: Миридонов Александр')
    .toggle();
});
