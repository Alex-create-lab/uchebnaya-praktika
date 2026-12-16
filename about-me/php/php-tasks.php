<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <title>PHP: условия и циклы</title>
</head>
<body>
  <h1>Практика PHP</h1>
  <?php
    echo "PHP работает!";
  ?>
    <h2>Задача 1. Проверка числа</h2>
  <?php
    $number = 15;

    if ($number > 0) {
      echo "Число положительное<br>";
    } elseif ($number < 0) {
      echo "Число отрицательное<br>";
    } else {
      echo "Число равно нулю<br>";
    }
    if ($number % 2 === 0) {
      echo "Чётное";
    } else {
      echo "Нечётное";
    }
  ?>
    <h2>Задача 2. Оценка</h2>
  <?php
    $score = 85;

    if ($score < 0 || $score > 100) {
      echo "Ошибка: баллы от 0 до 100";
    } elseif ($score >= 90) {
      echo "Оценка: 5";
    } elseif ($score >= 75) {
      echo "Оценка: 4";
    } elseif ($score >= 60) {
      echo "Оценка: 3";
    } else {
      echo "Оценка: 2";
    }
  ?>
  <h2>Задача 3. Циклы</h2>
  <?php
    echo "Числа от 1 до 10:<br>";
    for ($i = 1; $i <= 10; $i++) {
      echo $i . " ";
    }

    echo "<br><br>";

    echo "Обратный отсчёт:<br>";
    $i = 5;
    while ($i >= 1) {
      echo $i . "<br>";
      $i--;
    }

    echo "<br>Числа от 1 до 20:<br>";
    for ($i = 1; $i <= 20; $i++) {
      echo $i . " ";
    }

    echo "<br><br>Чётные числа от 2 до 20:<br>";
    for ($i = 2; $i <= 20; $i += 2) {
      echo $i . " ";
    }

    echo "<br><br>";
    $sum = 0;
    for ($i = 1; $i <= 10; $i++) {
      $sum = $sum + $i;
    }
    echo "Сумма: " . $sum;

    echo "<br><br>Таблица умножения на 5:<br>";
    for ($i = 1; $i <= 10; $i++) {
      echo "5 * " . $i . " = " . (5 * $i) . "<br>";
    }
  ?>
  <h2>Задача 4. Массивы</h2>
  <?php
    $subjects = [
      "Математика",
      "Информатика",
      "Физика"
    ];

    echo "Первый предмет: " . $subjects[0] . "<br>";
    echo "Второй предмет: " . $subjects[1] . "<br>";

    $subjects[] = "История";

    echo "Третий предмет: " . $subjects[2] . "<br>";
    echo "Четвёртый предмет: " . $subjects[3] . "<br>";
    echo "Количество предметов: " . count($subjects);
  ?>
  <h2>Задача 5. Список предметов</h2>
  <?php
    $subjects = [
      "Математика", "Информатика", "Физика", "История", "Английский язык"
    ];

    echo "<ul>";
    foreach ($subjects as $subject) {
      echo "<li>" . $subject . "</li>";
    }
    echo "</ul>";

    $grades = array(5, 4, 3, 5, 4);
    $sum = 0;

    echo "Оценки: ";
    foreach ($grades as $grade) {
      echo $grade . " ";
      $sum = $sum + $grade;
    }

    echo "<br>Сумма оценок: " . $sum;
  ?>
  <h2>Успеваемость студента</h2>
  <?php
    $student = "Александр";
    $grades = array(5, 4, 3, 5, 4);

    echo "Студент: " . $student . "<br>";

    $sum = 0;
    echo "Оценки: <ul>";
    foreach ($grades as $grade) {
      echo "<li>" . $grade . "</li>";
      $sum = $sum + $grade;
    }
    echo "</ul>";

    $count = count($grades);
    echo "Количество оценок: " . $count . "<br>";

    echo "Сумма оценок: " . $sum . "<br>";

    $average = $sum / $count;
    echo "Средний балл: " . number_format($average, 2, '.', '') . "<br>";

    if ($average >= 3.5 && !in_array(2, $grades)) {
      echo "Итог: Зачёт";
    } else {
      echo "Итог: Незачёт";
    }
  ?>
</body>
</html>
<!-- Цикл for используется, когда заранее известно точное количество повторений
(счётчик, условие и шаг задаются в заголовке цикла),
а цикл while выполняет блок кода до тех пор, пока заданное условие остаётся истинным. -->
<!-- Массив нужен для хранения набора из нескольких связанных значений в одной переменной
(например, списка учебных предметов или оценок студента). -->
<!-- Цикл foreach последовательно перебирает каждый элемент массива от начала до конца
без необходимости вручную создавать счётчик и следить за границами массива. -->
<!-- Функция count() возвращает общее количество элементов в массиве. -->