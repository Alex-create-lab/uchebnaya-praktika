<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <title>Магазин PHP</title>
</head>
<body>

  <h1>Интернет-магазин на PHP</h1>

  <h2>О разработчике</h2>
  <?php
    $studentName = "Миридонов Александр Сергеевич";
    $group = "ИС-2к-25";
    $course = 2;
    $city = "Чебоксары";

    echo "<ul>";
    echo "<li>Имя: " . $studentName . "</li>";
    echo "<li>Группа: " . $group . "</li>";
    echo "<li>Курс: " . $course . "</li>";
    echo "<li>Город: " . $city . "</li>";
    echo "</ul>";
  ?>

  <h2>Карточка товара</h2>
  <?php
    $product = "Клавиатура механическая";
    $price = 3000;
    $quantity = 2;
    $discount = 10;

    $total1 = $price * $quantity;
    $discountRub1 = $total1 * ($discount / 100);
    $finalPrice1 = $total1 - $discountRub1;

    echo "<h3>" . $product . "</h3>";
    echo "Цена за одну штуку: " . $price . " руб.<br>";
    echo "Количество: " . $quantity . " шт.<br>";
    echo "Общая стоимость без скидки: " . $total1 . " руб.<br>";
    echo "Размер скидки (" . $discount . "%): " . $discountRub1 . " руб.<br>";
    echo "Итоговая стоимость со скидкой: " . $finalPrice1 . " руб.<br>";

    $product2 = "Беспроводная мышь";
    $price2 = 1500;
    $quantity2 = 3;
    $discount2 = 15;

    $total2 = $price2 * $quantity2;
    $discountRub2 = $total2 * ($discount2 / 100);
    $finalPrice2 = $total2 - $discountRub2;

    echo "<h3>" . $product2 . "</h3>";
    echo "Цена за одну штуку: " . $price2 . " руб.<br>";
    echo "Количество: " . $quantity2 . " шт.<br>";
    echo "Общая стоимость без скидки: " . $total2 . " руб.<br>";
    echo "Размер скидки (" . $discount2 . "%): " . $discountRub2 . " руб.<br>";
    echo "Итоговая стоимость со скидкой: " . $finalPrice2 . " руб.<br>";

    $product3 = "Игровой коврик";
    $price3 = 800;
    $quantity3 = 4;
    $discount3 = 5;

    $total3 = $price3 * $quantity3;
    $discountRub3 = $total3 * ($discount3 / 100);
    $finalPrice3 = $total3 - $discountRub3;

    echo "<h3>" . $product3 . "</h3>";
    echo "Цена за одну штуку: " . $price3 . " руб.<br>";
    echo "Количество: " . $quantity3 . " шт.<br>";
    echo "Общая стоимость без скидки: " . $total3 . " руб.<br>";
    echo "Размер скидки (" . $discount3 . "%): " . $discountRub3 . " руб.<br>";
    echo "Итоговая стоимость со скидкой: " . $finalPrice3 . " руб.<br>";
  ?>

  <h2>Типы данных</h2>
  <?php
    $inStock = true;
    $rating = 4.7;

    var_dump($product);
    echo "<br>";

    var_dump($price);
    echo "<br>";

    var_dump($quantity);
    echo "<br>";

    var_dump($discount);
    echo "<br>";

    var_dump($inStock);
    echo "<br>";

    var_dump($rating);
    echo "<br>";
  ?>
</body>
</html>