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
  ++n
  if (n === 19) break
  if (n % 4 === 0) continue
  console.log(n)
}

// ЗАДАЧА 1: Базовый синтаксис функции
// 1. Создай функцию sayHello, которая принимает имя (name) и выводит "Привет, name!"
// 2. Если имя не передано — используй значение по умолчанию "Гость"
// 3. Вызови функцию 3 раза с разными аргументами
function sayHello(name = 'Гость') {
  return console.log(name)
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
const a = function expression() {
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
function togAll(props) {
  console.log(...props)
}
togAll([5, 6, 'nthtnh', 'nthnt', 56])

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
function makeAdder() {
  let num = 0
  return (n = 0) => (num += n)
}
const add5 = makeAdder()
console.log(add5(5))
console.log(add5(10))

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

// ЗАДАЧА 1: Создание и базовая работа с объектами
// 1. Создай объект user с полями: name, age, city
// 2. Добавь метод greet(), который выводит "Привет, меня зовут имя"
// 3. Вызови метод greet()
const user = {
  name: 'Сергей',
  age: '19',
  city: 'Москва',
  greet: () => {
    console.log('Привет, меня зовут'[this.name])
  },
}
user.greet()

// ЗАДАЧА 2: Перебор ключей и значений
// 1. Создай объект fruits с полями: apple: 3, banana: 5, orange: 2
// 2. Используя for...in, выведи ключи
// 3. Используя for...in, выведи значения
const fruits = {
  apple: 3,
  banana: 5,
  orange: 2,
}
for (const key in fruits) {
  console.log(key)
  console.log(fruits[key])
}
// ЗАДАЧА 3: Сравнение объектов
// 1. Создай два объекта obj1 и obj2 с одинаковыми полями и значениями
// 2. Сравни их через == и === и выведи результат
// 3. Объясни в комментарии почему так происходит
const obj1 = {
  apple: 3,
  banana: 5,
  orange: 2,
}
const obj2 = {
  apple: 3,
  banana: 5,
  orange: 2,
}
// 2. Сравнение даст фаст т.к. ссылка на память разная

// ЗАДАЧА 4: Поверхностное копирование
// 1. Создай объект original с вложенным объектом inner = {x: 1, y: 2}
// 2. Скопируй его через Object.assign и через spread {...original}
// 3. Измени original.inner.x и посмотри, что произошло в копиях. Объясни результат
const original = {
  apple: 3,
  banana: 5,
  orange: 2,
  inner: { x: 1, y: 2 },
}
const original2 = Object.assign({}, original)
const original3 = { ...original }
//original.inner.x если я поменяю это в самом оригинал объекте то поменяются все объекты, если поменяю после записи объекта 2 и 3  то поменяется только 1ый объект

// ЗАДАЧА 5: Рекурсивный вывод свойств объекта
// 1. Создай объект user со свойствами:
// name: 'Alex'
// age: 25
// address: {
// city: 'Berlin',
// country: 'Germany'
// }
// 2. Напиши рекурсивную функцию printObject(obj),
// которая принимает объект и выводит все его свойства в консоль.
// Ожидаемый вывод:
// name: Alex
// age: 25
// city: Berlin
// country: Germany
const user = {
  name: 'Alex',
  age: 25,
  address: 'Berlin',
  country: 'Germany',
}
let user2 = Object.entries({ ...user })
function printObject(obj) {
  if (obj.length !== 0) {
    const [key, value] = obj.shift()
    console.log(key + ': ' + value)
    printObject(obj)
  }
}
printObject(user2)
// ЗАДАЧА 6: Объединение объектов
// 1. Создай два объекта: objA = {a:1, b:2}, objB = {b:3, c:4}
// 2. Объедини их всеми известными способами
// 3. Выведи результат в console.log
const objA = {
  a: 1,
  b: 2,
}
const objB = {
  c: 4,
  b: 3,
}
const objC = { ...objA, ...objB }
console.log(objC)

// ЗАДАЧА 7: Опциональная цепочка (?.)
// 1. Создай объект user с полем profile = { email: "a@b.com" }
// 2. Попробуй обратиться к user.profile.phone.number
// 3. Выведи результат — убедись, что ошибок нет. Если есть, как исправить?
const user = {
  profile: { email: 'a@b.com' },
}
console.log(user.profile.phone.number)
//Либо не искать то чего нет,либо добавить
console.log(user.profile.phone?.number)

// ЗАДАЧА 8: Деструктуризация объектов
// 1. Создай объект person = {name: "Alice", age: 25, city: "London"}
// 2. Вытяни name через деструктуризацию, остальное в rest
// 3. Выведи их в console.log
const person = {
  name: 'Alice',
  age: 25,
  city: 'London',
}
const [name, ...rest] = person
console.log(name, rest)

// ЗАДАЧА 9: Rest и Spread
// 1. Напиши функцию findMax(...nums), которая принимает любое количество чисел и возвращает максимальное.
// 2. Пример ниже:
// console.log(findMax(1, 5, 3)); // 5
// console.log(findMax(10, 2, 8, 15)); // 15
// console.log(findMax(-5, -2, -10)); // -2
function findMax(...nums) {
  return Math.max(...nums)
}
