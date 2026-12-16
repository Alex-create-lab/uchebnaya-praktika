<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Основы PHP</title>
</head>
<body>
    <h1>Моя первая программа PHP</h1>
    <h2>Задача 1. Основы вывода</h2>

    <?php
        echo "Я изучаю PHP<br>";
        echo "Имя: Александр<br>";
        echo "Группа: ИС-2К-25<br>";
    ?>
    <h2>Задача 2. Переменные</h2>

  <?php
    $name = "Александр";
    $group = "ИС-2К-25";
    $age = 17;
    $city = "Чебоксары";
    $course = 2;

    echo "Имя: " . $name . "<br>";
    echo "Группа: " . $group . "<br>";
    echo "Возраст: " . $age . "<br>";
    echo "Город: " . $city . "<br>";
    echo "Курс: " . $course . "<br>";
  ?>
    <h2>Задача 3. Арифметика</h2>

  <?php
    $a = 30;
    $b = 6;

    echo "Сложение: " . ($a + $b) . "<br>";
    echo "Вычитание: " . ($a - $b) . "<br>";
    echo "Умножение: " . ($a * $b) . "<br>";
    echo "Деление: " . ($a / $b) . "<br>";
    echo "Остаток от деления: " . ($a % $b) . "<br>";

    $width = 8;
    $height = 5;
    $area = $width * $height;
    $perimeter = 2 * ($width + $height);

    echo "Площадь прямоугольника: " . $area . "<br>";
    echo "Периметр прямоугольника: " . $perimeter . "<br>";
  ?>
  <h2>Задача 4. Типы данных</h2>

  <?php
    $name = "Александр";
    $age = 17;
    $average = 4.5;
    $isStudent = true;

    var_dump($name);
    echo "<br>";

    var_dump($age);
    echo "<br>";

    var_dump($average);
    echo "<br>";

    var_dump($isStudent);
    echo "<br>";

    $price = 1500;
    $product = "Ноутбук";
    $available = false;

    var_dump($price);
    echo "<br>";

    var_dump($product);
    echo "<br>";

    var_dump($available);
    echo "<br>";
  ?>
    <h2>Информация о товаре</h2>

  <?php
    $product = "Клавиатура";
    $price = 2500;
    $quantity = 3;

    $total = $price * $quantity;
    $discountPrice = $total * 0.9;

    echo "Название товара: " . $product . "<br>";
    echo "Цена за одну штуку: " . $price . " рублей<br>";
    echo "Количество товаров: " . $quantity . "<br>";
    echo "Общая стоимость: " . $total . " рублей.<br>";
    echo "Стоимость со скидкой: " . $discountPrice . " рублей.<br>";
  ?>

</body>
</html>