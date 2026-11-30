// ЗАДАЧА 1: Цикл for — базовый перебор чисел
// 1. С помощью for выведи числа от 1 до 10 включительно
// 2. Затем выведи только чётные числа от 2 до 20
for (let i = 1; i < 11; i++) {
  console.log(i)
}
for (let i = 2; i < 21; i += 2) {
  console.log(i)
}

// ЗАДАЧА 2: Цикл while — работа до условия
// 1. Создай переменную count = 5
// 2. С помощью while выводи count и уменьши его до 0
// 3. Когда счётчик станет 0 — выведи "Готово!"
let count = 5
while (count !== 0) {
  console.log(count)
  count--
}
console.log('Готово!')

// ЗАДАЧА 3: break
// 1. Создай цикл for от 1 до 100
// 2. Когда счётчик дойдёт до 7 — выведи "Нашли число 7" и останови цикл через break
for (let i = 1; i <= 100; i++) {
  if (i === 7) {
    console.log('Нашли число 7')
    break
  }
  console.log(i)
}

// ЗАДАЧА 4: continue
// 1. С помощью for выведи числа от 1 до 15
// 2. Пропусти числа 5 и 10 (continue)
// 3. Все остальные — выводи в console.log
for (let i = 1; i <= 15; i++) {
  if (i === 7 || i === 10) {
    continue
  }
  console.log(i)
}

// ЗАДАЧА 5: Вложенный цикл
// 1. Используя два вложенных цикла for, выведи такую структуру:
//    1
//    1 2
//    1 2 3
//    1 2 3 4
// 2. Используй строки или любой другой простой способ
for (let i = 1; i <= 4; i++) {
  for (let j = 1; j <= i; j++) {
    console.log(j)
  }
}

// ЗАДАЧА 6: while + break/continue
// 1. Пусть есть число n = 1
// 2. Запусти цикл while, который увеличивает n до 20
// 3. Если n делится на 4 — пропусти вывод (continue)
// 4. Если n становится равным 19 — останови цикл (break)
// 5. Всё остальное выводи в console.log
let n = 1
while (n <= 20) {
  if (n % 4 === 0) {
    ++n
  } else if (n === 19) {
    ++n
    break
  } else {
    console.log(n)
    ++n
  }
}

// ЗАДАЧА 1: Базовый синтаксис функции
// 1. Создай функцию sayHello, которая принимает имя (name) и выводит "Привет, name!"
// 2. Если имя не передано — используй значение по умолчанию "Гость"
// 3. Вызови функцию 3 раза с разными аргументами
function sayHello(name) {
  if (name) {
    console.log(name)
  } else {
    console.log('Гость')
  }
}
sayHello('Сергей')
sayHello('Антон')
sayHello('Евгений')

// ЗАДАЧА 2: Параметры, аргументы и return
// 1. Создай функцию sum(a, b), которая возвращает сумму двух чисел
// 2. Выведи результат её работы в console.log
// 3. Сделай вторую функцию multiply(a, b), где b имеет значение по умолчанию
function sum(a, b) {
  return a + b
}
console.log(sum)
function multiply(a, b = 5) {
  return a + b
}
console.log(multiply)

// ЗАДАЧА 3: Область видимости
// 1. Создай переменную outside = "Я снаружи"
// 2. Создай функцию testScope(), внутри которой объяви переменную inside = "Я внутри"
// 3. Попробуй вывести inside снаружи функции (ожидаем ошибку)
// 4. Выведи outside внутри функции. Объясни результат
const outside = 'Я снаружи'
function testScope() {
  const inside = 'Я внутри'
  console.log(`${outside}`)
  return inside
}
console.log(testScope())

// ЗАДАЧА 4: Виды функций — практика
// 1. Создай function declaration
// 2. Создай function expression
// 3. Создай стрелочную функцию
// 4. Все функции должны выводить разные фразы
function declaration() {
  console.log('привет')
}
function expression() {
  console.log('пока')
}
const number = () => {
  console.log('2')
}
// ЗАДАЧА 5: Callback-функции
// 1. Создай функцию calc(a, b, operation), где operation — callback
// 2. Передай в неё callback для сложения, затем для умножения
function calc(a, b, operation) {
  console.log(operation(a, b))
}
const sumnum = (a, b) => a + b
const proizvedenie = (a, b) => a * b
calc(5, 6, sumnum())
calc(5, 6, proizvedenie())

// ЗАДАЧА 6: arguments — работа с неизвестным числом аргументов
// 1. Создай функцию logAll(), которая выводит ВСЕ переданные аргументы
// 2. Вызови её с разным количеством аргументов
function togAll(...props) {
  console.log(...props)
}
togAll(5, 6, 'nthtnh', 'nthnt', 56)

// ЗАДАЧА 7: Замыкание — базовая практика
// 1. Создай функцию createCounter(), которая возвращает внутреннюю функцию
// 2. Внутренняя функция должна увеличивать счётчик и выводить его
// 3. Создай два независимых счётчика и протестируй
function createCounter() {
  let count = 1
  return () => count++
}
const fun1 = createCounter()
const fun2 = createCounter()
console.log(fun1())
console.log(fun2())

// ЗАДАЧА 10: Замыкание — параметризация
// 1. Создай функцию makeAdder(n), которая возвращает функцию,
//    прибавляющую к числу значение n
// 2. Например: const add5 = makeAdder(5); add5(10) → 15
function makeAdder(n) {
  let num = 0
  return () => num + n
}
console.log(makeAdder(5))

// ЗАДАЧА 11: Рекурсия — факториал
// 1. Создай функцию factorial(n), которая считает факториал рекурсивно
// 2. Вызови её для нескольких значений
// P.S. Формулу факториала можно подгуглить, только формулу, без решения в коде
function factorial(n) {
  if (n < 0) return
  if (n === 0 || n === 1) return 1
  return n * factorial(n - 1)
}
console.log(factorial(5))

// ЗАДАЧА 12: Рекурсия — вывод чисел от N до 1
// 1. Создай функцию printDown(n), которая выводит числа: n, n-1, ..., 1
// 2. Используй только рекурсию
function printDown(n) {
  if (n < 0) return
  if (n === 1) return 1
  console.log(n)
  return printDown(n - 1)
}
console.log(printDown(5))
