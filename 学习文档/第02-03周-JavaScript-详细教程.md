# 第二阶段 · 第 2–3 周：JavaScript 详细教程

> **这两周的唯一目标：做出一个真正能用的待办清单，并且能用手写 JS 解释它是怎么跑的。**
> 学完这一包，第 4 周用 Vue3 重写它的时候，你会清楚地知道"框架帮我省掉了哪些活"。

**每天 60–90 分钟，14 天。** 语法部分比上一周枯燥，所以每天都有"看得见的小结果"。

**先说清楚一件反常识的事：JS 不是"看懂"的，是"敲出来"的。**
看懂一段代码只要 30 秒，但关掉页面自己写，你会发现 `const` 写成了 `cosnt`、括号少一个、`return` 忘了写。**只有手敲，肌肉记忆才会建立。** 这两周所有的代码，请你手敲，不要复制。

---

# Day 8｜变量、类型、运算符

## 8.1 怎么跑 JavaScript（不用建任何文件）

按 `F12`（或右键 → 检查）→ 选 **Console（控制台）** 面板。

光标在 `>` 后面闪，直接输入代码，按 **回车** 立即执行：

```js
1 + 1
```

你会看到下面出现一行灰色的 `2`。**这就是 JS 最简单的运行方式，今天的练习全在 Console 里做。**

> 想清空 Console：`Ctrl + L`。
> 想输入多行代码：按 `Shift + 回车` 换行，最后按回车执行。

## 8.2 变量：把数据装进盒子

```js
let age = 18;
const name = "张三";

age = 19;      // ✅ let 可以改
name = "李四"; // ❌ 报错：Assignment to constant variable
```

| 关键字 | 能不能改 | 什么时候用 |
|---|---|---|
| `let` | 能改 | 值会变化的（计数、输入内容） |
| `const` | 不能改 | **默认全用它**，只有确实要改时才换 `let` |

`var` 是老写法，**看到别人代码里有 var 你先忽略**，一律用 `let` / `const`。

**命名规则（会报错的那种）：**
- 只能包含字母、数字、`_`、`$`，不能以数字开头
- 区分大小写：`userName` 和 `username` 是两个变量
- 不能用 `class`、`new`、`function` 这些保留字
- 用小驼峰：`todoList`、`userName`、`isDone` ✅

## 8.3 五种基本类型

```js
const a = "你好";      // string 字符串，用引号包起来
const b = 42;          // number 数字（没有 int/float 之分）
const c = true;        // boolean 布尔，只有 true / false
const d = null;        // null 空值，表示"这里故意没有值"
let e;                 // undefined 未定义，声明了但没赋值

typeof a;   // "string"
typeof b;   // "number"
typeof c;   // "boolean"
typeof d;   // "object"  ← JS 的历史 bug，记住就行
typeof e;   // "undefined"
```

**`null` 和 `undefined` 的区别（面试常问）：**
- `undefined`：我没赋值，系统给的
- `null`：我主动给的"空"

## 8.4 模板字符串（比拼接好用一百倍）

```js
const name = "张三";
const age = 18;

// ❌ 老写法，加号拼到手酸
console.log("我叫" + name + "，今年" + age + "岁");

// ✅ 模板字符串：反引号 ` + ${}
console.log(`我叫${name}，今年${age}岁`);
```

**反引号在键盘左上角，Tab 键上面那个键（英文状态下按）。**
`${}` 里面可以放任何表达式：`${age + 1}`、`${name.toUpperCase()}`。

> 这是 JS 里使用频率最高的语法之一，Vue 模板里也是同款写法。今天就练熟。

## 8.5 运算符

```js
/* 算术 */
10 + 3    // 13
10 - 3    // 7
10 * 3    // 30
10 / 3    // 3.3333...
10 % 3    // 1  ← 取余数，判断奇偶、做循环用它

/* 比较 */
1 === 1        // true   全等（值和类型都相同）
1 == "1"       // true   ← 危险！会偷偷转换类型，永远别用
1 !== 2        // true

/* 逻辑 */
true && false  // false  与：两边都真才真
true || false  // true   或：一边真就真
!true          // false  非

/* 赋值简写 */
let n = 1;
n += 1;   // n = n + 1，结果是 2
n++;      // 自增 1，结果是 3
```

🔴 **铁律：比较永远用 `===` 和 `!==`，永远不用 `==` 和 `!=`。**

```js
0 == ""        // true  ← 这什么鬼？
0 === ""       // false ← 这才对
```

## 8.6 类型转换（会遇到）

```js
Number("42")     // 42
Number("abc")    // NaN（Not a Number，不是数字）
"42" + 1         // "421"  ← 字符串拼接，不是加法！高频 bug
"42" - 1         // 41     ← 减号会强制转数字
parseInt("42px") // 42     ← 从头开始取整数
```

**从输入框拿到的值永远是字符串**（`input.value` 是 `"42"` 不是 `42`）。这是新手第一大坑，第 15 天会反复遇到。

## 8.7 今日练习（全部在 Console 里做）

1. 定义 `const myName = "你的名字"`，用模板字符串输出 `我叫XX，正在学前端`
2. 定义 `let count = 0`，连续执行 `count++` 三次，最后打印 `count`（应该 3）
3. 判断 `17 % 2 === 0` 的结果，用一句话解释这个表达式在判断什么
4. 下面这段代码输出什么？先想再敲：
   ```js
   console.log("10" + 5);
   console.log("10" - 5);
   console.log(10 === "10");
   ```

<details>
<summary>答案</summary>

`"105"`（字符串拼接）、`5`（减号转数字）、`false`（类型不同）

</details>

## 8.8 常见错误

| 报错 | 原因 |
|---|---|
| `Assignment to constant variable` | 给 `const` 重新赋值了，改成 `let` |
| `xxx is not defined` | 变量名拼错，或没声明就用 |
| `Unexpected identifier` | 少了引号、括号、分号 |
| `Unexpected token '}'` | 括号不配对，数一下 `{` 和 `}` |

---

# Day 9｜条件与循环

## 9.1 if / else if / else

```js
const score = 85;

if (score >= 90) {
  console.log("优秀");
} else if (score >= 60) {
  console.log("及格");
} else {
  console.log("不及格");
}
```

**规则：从上往下判断，命中一个就不再往下走。**

**三元运算符（简单的二选一，省 3 行）：**

```js
const age = 18;
const label = age >= 18 ? "成年人" : "未成年";
// 条件 ? 为真时的值 : 为假时的值
```

**什么时候用三元：** 只有两个分支、每边只有一个值的时候。
**什么时候不用：** 超过两层嵌套，或者分支里要干好几件事——那时候用 `if` 更好读。

## 9.2 for 循环

```js
for (let i = 0; i < 5; i++) {
  console.log(i);   // 0 1 2 3 4
}
```

三段式拆解：
- `let i = 0` → 起点（只执行一次）
- `i < 5` → 条件（每次循环前检查，false 就停）
- `i++` → 每轮结束后执行

**为什么从 0 开始？** 因为数组索引从 0 开始。`arr[0]` 是第一个元素。

## 9.3 for...of（遍历数组首选）

```js
const fruits = ["苹果", "香蕉", "橙子"];

for (const fruit of fruits) {
  console.log(fruit);
}
```

比 `for (let i = 0; i < fruits.length; i++)` 好读得多。**遍历数组默认用它。**

想同时拿到索引：

```js
for (const [index, fruit] of fruits.entries()) {
  console.log(index, fruit);
}
```

> 这里用到了"解构"，Day 12 会讲。今天先照着用。

## 9.4 while（知道就行）

```js
let n = 0;
while (n < 3) {
  console.log(n);
  n++;
}
```

**用途：不知道要循环几次的时候**（比如"一直问用户，直到他输入 quit"）。
⚠️ 忘了写 `n++` 就是死循环，浏览器会卡死，只能关标签页。

## 9.5 break 和 continue

```js
for (let i = 0; i < 10; i++) {
  if (i === 3) continue;   // 跳过本轮，继续下一轮
  if (i === 7) break;      // 直接结束整个循环
  console.log(i);          // 0 1 2 4 5 6
}
```

## 9.6 今日练习（Console 里做）

1. **打印 1–100 之间的所有偶数**（两种写法：`i += 2`，和 `i % 2 === 0`）
2. **求 1 到 100 的和**，结果是 5050
3. **FizzBuzz**（经典面试题）：1 到 30，能被 3 整除打印 `Fizz`，能被 5 整除打印 `Buzz`，能同时被 3 和 5 整除打印 `FizzBuzz`，其他打印数字
4. **打印九九乘法表**（提示：两层 for 嵌套）

<details>
<summary>FizzBuzz 答案</summary>

```js
for (let i = 1; i <= 30; i++) {
  if (i % 15 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}
```

注意顺序：**先判断 `% 15`，再判断 `% 3`**。反了就永远走不到 FizzBuzz。

</details>

## 9.7 常见错误

| 现象 | 原因 |
|---|---|
| 浏览器卡死 | `while` 忘了让条件变化，死循环 |
| 循环少跑一次 / 多跑一次 | `i < 5` 和 `i <= 5` 搞混 |
| 只打印了最后一个值 | 把 `console.log` 写在了循环**外面** |

---

# Day 10｜函数：把代码打包复用

## 10.1 三种写法，先掌握两种

```js
/* ① 函数声明（最常用，适合有名字、要复用的逻辑） */
function add(a, b) {
  return a + b;
}
add(2, 3);   // 5

/* ② 函数表达式 + 箭头函数（最常用，适合简短逻辑、回调） */
const add2 = (a, b) => {
  return a + b;
};

/* 箭头函数简写：只有一行 return 时可以省略 {} 和 return */
const add3 = (a, b) => a + b;

/* 只有一个参数时，括号也能省（但不建议省，容易看错） */
const double = n => n * 2;
```

**建议：**
- 需要"多行逻辑 + 明确名字" → 用 `function`
- 传给别的函数用的小逻辑（回调）→ 用箭头函数

## 10.2 参数与返回值

```js
function greet(name = "陌生人") {   // 默认参数：不传就用它
  return `你好，${name}`;
}

greet("张三");   // "你好，张三"
greet();         // "你好，陌生人"
```

🔴 **`return` 的两个关键点：**

```js
function test() {
  return 1;
  console.log("这行永远不会执行");   // return 后面的代码是死代码
}

function noReturn() {
  const x = 1 + 1;   // 没有 return
}
noReturn();          // undefined  ← 不写 return 就返回 undefined
```

**新手最常犯的错：函数里算完了，但忘了 `return`，外面拿到的是 `undefined`。**

## 10.3 作用域：变量在哪儿能用

```js
const global = "全局";

function outer() {
  const local = "局部";

  function inner() {
    console.log(global);   // ✅ 能访问外层
    console.log(local);    // ✅ 能访问外层
  }

  inner();
}

outer();
console.log(local);   // ❌ 报错：local is not defined
```

**规则：内层能看外层，外层看不到内层。** 就像房间能看到走廊，走廊看不到房间里。

**实践建议：** 变量尽量定义在"离使用它最近的地方"，不要全堆在文件顶部。

## 10.4 回调函数（这个必须理解，第 11 天全靠它）

**函数也是一种"值"，可以当参数传给别的函数。**

```js
function doTwice(fn) {
  fn();
  fn();
}

doTwice(() => console.log("你好"));
// 输出两次"你好"
```

`() => console.log("你好")` 就是"回调函数"——**你不调用它，你把它交给别人，让别人在合适的时机调用。**

这就是 `map`、`filter`、`addEventListener` 的原理。今天只要"能看懂"，明天就天天用。

## 10.5 今日练习

在 Console 里写这 5 个函数，每个都调用一次验证：

1. `sum(a, b)` 返回两数之和
2. `isAdult(age)` 返回布尔值，≥18 为 true
3. `getMax(arr)` 返回数组里最大的数（不能用 `Math.max`，用循环写）
4. `repeat(str, times)` 返回重复 times 次的字符串（不能用 `str.repeat`）
5. `formatMoney(num)` 返回 `¥1,234.50` 这种格式（提示：`toFixed(2)` 后手动加逗号？—— 先只做 `¥` + `toFixed(2)`，逗号明天再说）

<details>
<summary>第 3 题答案</summary>

```js
function getMax(arr) {
  if (arr.length === 0) return null;   // 边界条件：空数组

  let max = arr[0];
  for (const n of arr) {
    if (n > max) max = n;
  }
  return max;
}
```

**注意第一行**：空数组直接返回 `null`。如果不写，`arr[0]` 是 `undefined`，后面比较全错。**这就是"边界条件"——每次写函数都问自己：传空值会怎样？**

</details>

---

# Day 11｜数组：前端 80% 的工作在这里

**今天是最重要的一天。** Vue 项目里你写的大部分逻辑，本质是"对一个数组做筛选、映射、查找"。

## 11.1 创建与基础操作

```js
const arr = ["a", "b", "c"];

arr.length        // 3        长度
arr[0]            // "a"      第一个（索引从 0 开始）
arr[arr.length - 1] // "c"    最后一个
arr[99]           // undefined  越界不报错，返回 undefined

arr.push("d");        // 末尾加，返回新长度
arr.pop();            // 删末尾，返回被删的元素
arr.unshift("z");     // 开头加
arr.shift();          // 删开头

arr.includes("b")     // true   是否包含
arr.indexOf("b")      // 1      位置，找不到返回 -1
arr.join("-")         // "a-b-c"  拼成字符串

arr.slice(0, 2)       // ["a","b"]   截取，不改原数组
arr.splice(1, 1)      // 从索引 1 删 1 个，会改原数组 ← 小心
```

**`slice` 和 `splice` 差一个字母，行为完全不同：**
- `slice`：切一份出来，**原数组不变**
- `splice`：动刀，**原数组被改**

## 11.2 六个必会的方法（重点中的重点）

假设有这个数组：

```js
const todos = [
  { id: 1, text: "学 HTML", done: true },
  { id: 2, text: "学 CSS", done: true },
  { id: 3, text: "学 JS", done: false },
];
```

### forEach —— 遍历，不返回新数组

```js
todos.forEach((todo) => {
  console.log(todo.text);
});
```

**用途：** 只想"对每一项做点事"（打印、累加、改 DOM）。
**注意：** 它永远返回 `undefined`，别写 `const x = todos.forEach(...)`。

### map —— 转换，返回**等长**的新数组

```js
const texts = todos.map((todo) => todo.text);
// ["学 HTML", "学 CSS", "学 JS"]

const cards = todos.map((todo) => `<li>${todo.text}</li>`);
```

**用途：** "把数据变成另一种样子"。**Vue 里渲染列表、生成 HTML 字符串全靠它。**

### filter —— 筛选，返回**新数组**（长度可能变）

```js
const doneList = todos.filter((todo) => todo.done);
// 前两条

const undoneList = todos.filter((todo) => !todo.done);
// 第三条
```

**回调返回 `true` 就留下，`false` 就丢掉。**

### find —— 找**第一个**符合条件的，返回那个元素

```js
const target = todos.find((todo) => todo.id === 2);
// { id: 2, text: "学 CSS", done: true }

const notFound = todos.find((todo) => todo.id === 99);
// undefined  ← 找不到返回 undefined，不是报错
```

**用途：** 按 id 查一条数据。**注意：找不到时返回 `undefined`，用之前要判断。**

### findIndex —— 找位置，找不到返回 `-1`

```js
const index = todos.findIndex((todo) => todo.id === 2);   // 1
```

**用途：** 想改某一条时，先找到它的位置，再 `arr[index] = 新值`。

### some / every —— 判断"有没有" / "是不是都"

```js
todos.some((t) => t.done)    // true   至少一个完成
todos.every((t) => t.done)   // false  是不是全部完成
```

## 11.3 一张表记住它们

| 方法 | 返回什么 | 用来干什么 | 长度变化 |
|---|---|---|---|
| `forEach` | `undefined` | 遍历做事 | — |
| `map` | 新数组 | 转换每一项 | 不变 |
| `filter` | 新数组 | 筛选 | 变少 |
| `find` | 元素或 `undefined` | 找一条 | — |
| `findIndex` | 索引或 `-1` | 找位置 | — |
| `some` | 布尔 | 有没有 | — |
| `every` | 布尔 | 是不是都 | — |

**口诀：map 变样子，filter 变数量，find 找一条。**

## 11.4 链式调用（Vue 项目里到处都是）

```js
const result = todos
  .filter((t) => !t.done)          // 先筛出未完成的
  .map((t) => t.text.toUpperCase()) // 再取文字并大写
  .join("、");

// "学 JS"
```

**因为 `filter` 返回数组，数组又能继续 `.map`，所以能一路点下去。** 这叫链式调用。

## 11.5 排序（有坑）

```js
const nums = [10, 9, 100, 1];

nums.sort();                  // [1, 10, 100, 9]  ← 按字符串排的，错的！
nums.sort((a, b) => a - b);   // [1, 9, 10, 100]  升序 ✅
nums.sort((a, b) => b - a);   // [100, 10, 9, 1]  降序

const list = [{ age: 20 }, { age: 18 }];
list.sort((a, b) => a.age - b.age);   // 按对象属性排
```

🔴 **`sort()` 默认按字符串排序，排数字必须传比较函数。** 这是经典坑。

⚠️ 另外 `sort` 会**修改原数组**。想保留原数组先 `[...arr].sort(...)`（`...` 明天讲）。

## 11.6 今日练习

Console 里粘贴这个数组，然后完成 6 个任务：

```js
const products = [
  { id: 1, name: "机械键盘", price: 399, stock: 12, category: "外设" },
  { id: 2, name: "显示器", price: 1299, stock: 0, category: "屏幕" },
  { id: 3, name: "鼠标垫", price: 29, stock: 88, category: "外设" },
  { id: 4, name: "人体工学椅", price: 899, stock: 3, category: "家具" },
  { id: 5, name: "显示器支架", price: 199, stock: 0, category: "屏幕" },
];
```

1. 取出所有商品名字，组成数组
2. 筛出 `stock > 0` 的商品（有货的）
3. 筛出"外设"分类且有货的商品
4. 计算所有商品的总库存（提示：用 `reduce` 或 `forEach` 累加）
5. 找出价格最高的商品对象
6. 把有货商品按价格从低到高排序，并生成 `"机械键盘 ¥399"` 这样的字符串数组

<details>
<summary>第 4、6 题答案</summary>

```js
// 4. 总库存
const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

// 6. 有货 + 排序 + 格式化
const result = products
  .filter((p) => p.stock > 0)
  .sort((a, b) => a.price - b.price)
  .map((p) => `${p.name} ¥${p.price}`);
```

`reduce` 的第二个参数 `0` 是初始值。不写的话，第一项会被当成初始值，容易出错。

</details>

## 11.7 今天的坑

| 现象 | 原因 |
|---|---|
| `todos.map is not a function` | 你操作的变量不是数组，可能是 `undefined`（比如 `find` 没找到） |
| `filter` 之后原数组没变 | 正常，`filter` 返回新数组，要接住：`const newArr = arr.filter(...)` |
| `sort` 排数字乱序 | 没传比较函数 |
| 箭头函数写成 `(t) => { t.done }` 却返回 `undefined` | 加了 `{}` 就必须写 `return`；不写 `{}` 才是隐式返回 |

---

# Day 12｜对象与解构

## 12.1 对象：用键值对描述一个东西

```js
const user = {
  name: "张三",
  age: 18,
  isStudent: true,
  skills: ["HTML", "CSS"],
  address: {           // 对象可以嵌套
    city: "杭州",
    district: "西湖区",
  },
};

user.name              // "张三"   点语法，最常用
user["name"]           // "张三"   方括号，键是变量时只能用这个
user.address.city      // "杭州"   一层层点下去

user.age = 19;         // 改
user.email = "a@b.com"; // 加新属性（对象可以随便加）
delete user.isStudent;  // 删
```

**什么时候必须用方括号？** 键存在变量里的时候：

```js
const key = "name";
user[key];    // "张三"  ✅
user.key;     // undefined ❌（找的是名为 "key" 的属性）
```

## 12.2 解构（写 Vue 之后每天都在用）

```js
const user = { name: "张三", age: 18, city: "杭州" };

/* 老写法 */
const name = user.name;
const age = user.age;

/* 解构：一行搞定 */
const { name, age } = user;

/* 重命名（想用别的变量名） */
const { name: userName } = user;

/* 默认值（属性不存在时用） */
const { phone = "未填写" } = user;
```

**数组也能解构（按位置）：**

```js
const arr = [10, 20, 30];
const [first, second] = arr;    // 10, 20
const [, , third] = arr;        // 30（跳过的用逗号占位）
```

**函数参数直接解构（超常用）：**

```js
function greet({ name, age }) {
  return `${name} ${age} 岁`;
}
greet({ name: "张三", age: 18 });
```

## 12.3 展开运算符 `...`（三个点）

```js
/* ① 复制数组 / 对象（浅拷贝） */
const a = [1, 2, 3];
const b = [...a];          // 全新的数组，改 b 不影响 a

const obj1 = { x: 1 };
const obj2 = { ...obj1 };  // 全新对象

/* ② 合并 */
const arr1 = [1, 2];
const arr2 = [3, 4];
const all = [...arr1, ...arr2];        // [1,2,3,4]

const merged = { ...obj1, y: 2 };      // { x:1, y:2 }

/* ③ 覆盖属性（后面的赢） */
const updated = { ...obj1, x: 99 };    // { x: 99 }

/* ④ 追加元素 */
const newArr = [...a, 4];              // [1,2,3,4]
```

**为什么 `...` 这么重要？** 因为**不能直接改原数据**。Vue 里更新状态要"创建一个新数组/新对象"，这是核心习惯。今天先记住这个写法。

⚠️ `...` 是**浅拷贝**：只复制第一层。嵌套对象里层还是同一个引用。这个坑以后再说，现在不影响。

## 12.4 遍历对象

```js
const scores = { 语文: 90, 数学: 85, 英语: 92 };

Object.keys(scores);      // ["语文","数学","英语"]
Object.values(scores);    // [90, 85, 92]
Object.entries(scores);   // [["语文",90], ["数学",85], ["英语",92]]

/* 遍历键值对 */
for (const [subject, score] of Object.entries(scores)) {
  console.log(`${subject}: ${score}`);
}
```

**注意：对象不能用 `for...of` 直接遍历**（会报 `is not iterable`），必须先 `Object.entries()`。

## 12.5 JSON：对象和字符串互转

```js
const obj = { name: "张三", age: 18 };

const str = JSON.stringify(obj);   // '{"name":"张三","age":18}'
const back = JSON.parse(str);      // { name: "张三", age: 18 }
```

**为什么需要？** 因为 `localStorage` 只能存字符串（Day 17 用得上），因为网络传输只能传文本。

⚠️ `JSON.parse` 遇到非法字符串会直接抛错（整个脚本停住），所以真实代码要包 `try/catch`（Day 20 讲）。

## 12.6 今日练习

```js
const students = [
  { name: "张三", scores: { chinese: 90, math: 85, english: 92 } },
  { name: "李四", scores: { chinese: 70, math: 95, english: 60 } },
  { name: "王五", scores: { chinese: 88, math: 88, english: 88 } },
];
```

1. 用 `map` 生成 `["张三", "李四", "王五"]`
2. 用 `map` 生成每个人的总分，得到 `[267, 225, 264]`
3. 找出总分最高的人（提示：先算出带总分的数组，再 `sort` 或 `reduce`）
4. 生成一个新数组，每人多一个 `average` 字段（保留 1 位小数），**不能修改原数组**
5. 生成这个样子：`[{ 姓名: "张三", 平均分: 89 }]`

<details>
<summary>第 4 题答案（重点看 `...` 的用法）</summary>

```js
const withAvg = students.map((s) => {
  const { chinese, math, english } = s.scores;
  const sum = chinese + math + english;
  return {
    ...s,                          // 复制原有字段
    average: Number((sum / 3).toFixed(1)),   // 加一个新字段
  };
});
```

`{ ...s, average: ... }` 这个模式，**Vue 里更新列表项时你会写几百遍**。

</details>

---

# Day 13｜字符串与数字的日常操作

这些零碎但天天用，今天一次性打包。

## 13.1 字符串

```js
const s = "  Hello World  ";

s.trim()               // "Hello World"  去掉首尾空格（处理用户输入必用）
s.toUpperCase()        // "  HELLO WORLD  "
s.toLowerCase()        // "  hello world  "
s.includes("World")    // true
s.startsWith("  H")    // true
s.replace("World", "JS")  // 替换第一个
s.split(" ")           // 按空格切成数组
s.slice(0, 5)          // 截取
s.length               // 长度
s[0]                   // "H"  取字符
s.padStart(3, "0")     // 不足 3 位前面补 0（"5" → "005"）
```

**最常用的三个：`trim()`、`includes()`、`split()`。**
用户输入几乎一定要 `.trim()`，否则全是空白字符也能通过校验。

## 13.2 数字

```js
(1234.567).toFixed(2)     // "1234.57"  ← 注意返回的是字符串！
Number("42")              // 42
parseInt("42px", 10)      // 42
parseFloat("3.14abc")     // 3.14

Math.round(4.6)   // 5   四舍五入
Math.floor(4.9)   // 4   向下取整
Math.ceil(4.1)    // 5   向上取整
Math.max(1, 5, 3) // 5
Math.abs(-3)      // 3
Math.random()     // 0~1 之间的随机小数（不含 1）
```

**随机整数万能公式：**

```js
// 0 到 9
Math.floor(Math.random() * 10);

// 1 到 10
Math.floor(Math.random() * 10) + 1;
```

## 13.3 生成唯一 id（项目里要用）

```js
const id = Date.now();                  // 毫秒时间戳，一般够用
const id2 = crypto.randomUUID();        // 更规范，现代浏览器都支持
```

## 13.4 格式化金额（练手）

```js
function formatMoney(num) {
  const fixed = num.toFixed(2);              // "1234.50"
  const [intPart, decPart] = fixed.split(".");
  const withComma = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `¥${withComma}.${decPart}`;
}

formatMoney(1234.5);    // "¥1,234.50"
formatMoney(99);        // "¥99.00"
```

> 正则那一行现在不用懂，记住"格式化千分位"有现成写法就行。真实项目会用 `Intl.NumberFormat`：
> `new Intl.NumberFormat("zh-CN", { style: "currency", currency: "CNY" }).format(1234.5)`

## 13.5 今日练习

1. 写 `normalize(str)`：去掉首尾空格 + 转小写 + 中间多余空格合并成一个
2. 写 `isValidName(str)`：去掉空格后长度在 1–20 之间返回 `true`
3. 写 `countWords(str)`：返回单词数量（按空格切）
4. 写 `maskPhone(phone)`：`"13812345678"` → `"138****5678"`
5. 写 `randomColor()`：返回 `#A1B2C3` 这种随机颜色（提示：`Math.random().toString(16)`）

<details>
<summary>第 4 题答案</summary>

```js
function maskPhone(phone) {
  if (phone.length !== 11) return phone;   // 边界条件先处理
  return `${phone.slice(0, 3)}****${phone.slice(-4)}`;
}
```

`slice(-4)` 表示"从倒数第 4 个取到最后"。

</details>

---

# Day 14｜复盘与小测

**今天不学新东西。** 做三件事：

## 14.1 整理代码

把这两周在 Console 里写过的练习，挑 3 个你觉得有意思的，保存成文件：

```
02-js\day10-14\
├── practice.html      ← 引一个 script
└── practice.js
```

`practice.html`：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>JS 练习</title>
</head>
<body>
  <h1>按 F12 打开 Console 看结果</h1>
  <script src="practice.js"></script>
</body>
</html>
```

> `<script>` 放在 `</body>` 前面。原因：浏览器从上往下执行，放前面的话 DOM 还没生成，JS 找不到元素。这个原因第 15 天会验证。

`practice.js` 里写你的练习代码，每完成一个就用 `console.log()` 打印结果。

## 14.2 自测 12 题

1. `let` 和 `const` 的区别？
2. 为什么比较要用 `===` 而不是 `==`？
3. `"5" + 2` 和 `"5" - 2` 分别是什么？
4. `for...of` 和 `for...in` 用哪个遍历数组？
5. 箭头函数 `(x) => { x * 2 }` 有什么问题？
6. `map` 和 `filter` 的区别？
7. `find` 找不到时返回什么？
8. `sort()` 排数字为什么会错？
9. `slice` 和 `splice` 的区别？
10. `{ ...obj }` 是做深拷贝还是浅拷贝？
11. `localStorage` 能直接存数组吗？
12. 函数没写 `return` 会返回什么？

<details>
<summary>答案</summary>

1. `let` 可重新赋值，`const` 不可；默认用 `const`。
2. `==` 会做隐式类型转换（`0 == ""` 为 true），`===` 严格比较值和类型。
3. `"52"`（拼接）和 `3`（转数字相减）。
4. 数组用 `for...of`；`for...in` 遍历的是键名/索引字符串，一般不用。
5. 加了 `{}` 却没写 `return`，返回 `undefined`；应写成 `(x) => x * 2`。
6. `map` 转换每一项、长度不变；`filter` 按条件筛选、长度可能变。
7. `undefined`。
8. 默认按字符串比较（`"10" < "9"`），排数字必须传 `(a, b) => a - b`。
9. `slice` 不改原数组，`splice` 会改。
10. 浅拷贝，只复制第一层。
11. 不能，只能存字符串，需要 `JSON.stringify` / `JSON.parse`。
12. `undefined`。

</details>

**对 9 题以上 → 继续。少于 9 题 → 回头重看对应那天的内容，别硬往前走，第 15 天开始全靠这些。**

---

# Day 15｜DOM：让 JS 能碰到页面

## 15.1 DOM 是什么

浏览器把你的 HTML 读进去后，会建一棵**树**：

```
document
└── html
    ├── head
    │   └── title
    └── body
        ├── h1  "标题"
        └── ul
            ├── li  "第一项"
            └── li  "第二项"
```

**每个标签都是一个"节点/元素对象"**，JS 可以找到它、读它、改它、删它、造新的。

**HTML 是图纸，DOM 是盖好的房子，JS 是装修队。**

## 15.2 找到元素

```js
document.querySelector("h1");            // 找到第一个 h1
document.querySelector(".card");         // 第一个 class="card"
document.querySelector("#email");        // id="email"

document.querySelectorAll(".todo-item"); // 找到所有，返回 NodeList
document.querySelectorAll("li")[0];      // 用索引取第一个
```

**规则和 CSS 选择器完全一样**（这就是 Day 3 学选择器的回报）。
`querySelector` 只返回**第一个**，`querySelectorAll` 返回**全部**。

🔴 **找不到时返回 `null`，不是报错。** 接着对 `null` 操作就会报：

```
Uncaught TypeError: Cannot read properties of null (reading 'textContent')
```

**看到这个报错，第一反应永远是：选择器写错了，或者元素还不存在。**

## 15.3 读和改内容

```html
<h1 id="title">原标题</h1>
<div id="box"><span>里面</span></div>
```

```js
const title = document.querySelector("#title");

title.textContent;              // "原标题"  读纯文本
title.textContent = "新标题";    // 改

const box = document.querySelector("#box");
box.innerHTML;                  // "<span>里面</span>"  读 HTML
box.innerHTML = "<b>加粗</b>";   // 改（会解析标签）
```

**`textContent` vs `innerHTML`：**

| | 作用 | 安全性 | 用在哪 |
|---|---|---|---|
| `textContent` | 当纯文本处理，标签会显示成文字 | 安全 | 显示**用户输入**的内容 |
| `innerHTML` | 当 HTML 解析，标签会生效 | ⚠️ 有 XSS 风险 | 渲染**你自己拼的**结构 |

🔴 **用户输入的内容，永远用 `textContent`。** 否则用户在输入框里写 `<img src=x onerror="alert(1)">`，你的页面就被执行了任意代码。这是前端最基础的安全意识。

## 15.4 改样式和 class

```js
const card = document.querySelector(".card");

card.style.color = "red";          // 直接改行内样式（不推荐大量用）
card.style.backgroundColor = "red"; // 注意：CSS 的 background-color 要写成 backgroundColor

card.classList.add("done");        // 加 class ← 推荐
card.classList.remove("done");
card.classList.toggle("done");     // 有就删，没有就加（做开关最方便）
card.classList.contains("done");   // 判断 → true/false
```

**推荐用 `classList` + CSS 类，而不是直接改 `style`。** 原因：样式该写在 CSS 里，JS 只负责"切换状态"。

## 15.5 读表单的值

```html
<input id="todo-input" type="text">
<input id="agree" type="checkbox">
```

```js
const input = document.querySelector("#todo-input");
input.value;                  // 读当前内容（永远是字符串！）
input.value = "";             // 清空

const agree = document.querySelector("#agree");
agree.checked;                // true / false
```

🔴 **`input.value` 永远是字符串。** 想当数字用得 `Number(input.value)`。

## 15.6 创建和插入元素

```js
const li = document.createElement("li");   // 造一个 li（还没进页面）
li.textContent = "新任务";
li.className = "todo-item";
li.dataset.id = "3";                        // 对应 HTML 的 data-id="3"

const list = document.querySelector("#todo-list");
list.appendChild(li);                       // 塞到末尾
```

**两种渲染列表的写法，第 18 天要选一种：**

```js
/* 写法 A：createElement 一个个造（适合频繁局部更新） */
items.forEach((item) => {
  const li = document.createElement("li");
  li.textContent = item.text;
  list.appendChild(li);
});

/* 写法 B：拼字符串 + innerHTML 一次性塞（适合整体重渲染，代码短） */
list.innerHTML = items
  .map((item) => `<li>${item.text}</li>`)
  .join("");
```

**我们项目用写法 B**，因为它和第 4 周 Vue 的"状态驱动视图"思路一致：**数据变了 → 整个列表重新生成一遍**。简单、不易出错、不用记"哪个元素要局部改"。

⚠️ 写法 B 要注意：**用户输入必须转义**，第 18 天会给 `escapeHtml` 函数。

## 15.7 今日练习

新建 `02-js\day15\index.html`：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>DOM 练习</title>
  <style>
    body { font-family: system-ui, "Microsoft YaHei", sans-serif; padding: 24px; }
    .done { text-decoration: line-through; color: #888; }
    li { padding: 6px 0; }
  </style>
</head>
<body>
  <h1 id="title">DOM 练习</h1>
  <ul id="list"></ul>
  <button id="btn">点我改标题</button>

  <script src="app.js"></script>
</body>
</html>
```

`app.js` 完成：

1. 用 `querySelector` 拿到 `#title`，把文字改成 `"我改的标题"`
2. 用 JS 创建 3 个 `li`，加到 `#list` 里，内容是周一到周三
3. 给第三个 `li` 加上 `done` class
4. 点按钮时，把 `#title` 的文字来回切换（"被点了"/"原样"）

## 15.8 今天的坑

| 报错 | 原因 |
|---|---|
| `Cannot read properties of null` | 选择器找不到元素：先 `console.log(document.querySelector("你的选择器"))` 确认 |
| 改了没效果 | `<script>` 放在了 `<head>` 里，元素还没生成 |
| 拿到了 `undefined` | 用了 `querySelectorAll` 却当单个元素用，要 `[0]` |
| 样式不生效 | CSS 属性名要转驼峰：`background-color` → `backgroundColor` |

---

# Day 16｜事件：让页面能响应操作

## 16.1 绑定事件

```js
const btn = document.querySelector("#btn");

btn.addEventListener("click", () => {
  console.log("被点了");
});
```

`addEventListener(事件名, 处理函数)`。常用事件：

| 事件 | 什么时候触发 |
|---|---|
| `click` | 点击 |
| `input` | 输入框内容**变化时**（每按一个键都触发） |
| `change` | 输入框**失去焦点后**且值变了 / 勾选框变化 |
| `submit` | 表单提交 |
| `keydown` | 按键按下 |
| `keyup` | 按键松开 |
| `mouseenter` / `mouseleave` | 鼠标移入 / 移出 |
| `blur` / `focus` | 失焦 / 聚焦 |

## 16.2 事件对象 `e`

```js
btn.addEventListener("click", (e) => {
  console.log(e.target);         // 实际被点击的元素
  console.log(e.currentTarget);  // 绑定监听器的元素（这里是 btn）
});
```

**`e.target` vs `e.currentTarget`（重要）：**

```html
<div id="box">
  <button id="inner">点我</button>
</div>
```

```js
document.querySelector("#box").addEventListener("click", (e) => {
  console.log(e.target.id);        // "inner"  ← 真正被点的那个
  console.log(e.currentTarget.id); // "box"    ← 绑定监听的元素
});
```

点按钮时，`e.target` 是按钮，`e.currentTarget` 是外层的 box。**这就是"事件冒泡"：事件从被点的元素往外层一层层传。**

## 16.3 表单提交（必学，待办清单要用）

```html
<form id="todo-form">
  <input id="todo-input" type="text">
  <button type="submit">添加</button>
</form>
```

```js
const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");

form.addEventListener("submit", (e) => {
  e.preventDefault();          // 🔴 阻止表单默认行为（刷新页面）

  const text = input.value.trim();
  if (!text) return;           // 空输入直接返回

  console.log("要添加：", text);
  input.value = "";            // 清空
  input.focus();               // 让光标回到输入框
});
```

🔴 **`e.preventDefault()` 是重点。** 不写的话，表单提交会刷新页面，你刚添加的数据瞬间消失。**所有 `<form>` 的 submit 处理里第一行都是它。**

## 16.4 键盘事件

```js
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    console.log("按了回车");
  }
  if (e.key === "Escape") {
    console.log("按了 ESC");
  }
});
```

`e.key` 是按键名字符串：`"Enter"`、`"Escape"`、`"a"`、`"ArrowUp"`。

## 16.5 事件委托（今天的重点，项目里必用）

**问题：** 列表里有 100 个待办，每个都有删除按钮，难道要绑 100 个监听器？而且新加的项还要再绑一次。

**解法：把监听器绑在父元素上，靠冒泡统一处理。**

```js
const list = document.querySelector("#todo-list");

list.addEventListener("click", (e) => {
  const li = e.target.closest(".todo-item");   // 找最近的祖先 li
  if (!li) return;                             // 点的不是列表项，忽略

  const id = li.dataset.id;                    // 读 data-id

  if (e.target.classList.contains("del-btn")) {
    console.log("删除", id);
  }
});
```

**三个关键点：**
1. **只绑一个监听器**在父容器上，不管里面有多少子元素
2. `e.target.closest(".todo-item")` 往上找最近的匹配祖先（点按钮也能找到它所在的 li）
3. `li.dataset.id` 读取 HTML 上的 `data-id="3"` 属性

**这就是为什么项目里每个 `li` 都要带 `data-id`。**

## 16.6 今日练习

在 Day 15 的页面上继续：

1. 加一个输入框和一个"添加"按钮，点击后把输入内容作为新的 `li` 加到列表里（空内容不添加）
2. 改成"回车也能添加"
3. 每个 `li` 加一个"删除"按钮，用**事件委托**实现点击删除
4. `li` 点击自身时切换 `done` 样式（用 `classList.toggle`）
5. 在页面顶部显示"共 N 项"（每次变化后更新）

**这 5 步做完，你就已经把待办清单的核心功能写完了。** 第 18 天只是把它做完整、做好看。

## 16.7 今天的坑

| 现象 | 原因 |
|---|---|
| 点一下页面就刷新、数据没了 | 表单 submit 没写 `e.preventDefault()` |
| 监听器完全没触发 | 元素在绑定时还不存在（`null`），或选择器写错 |
| 点按钮时父元素的事件也被触发两次 | 正常冒泡，用 `e.target` 判断具体是谁，或 `e.stopPropagation()` |
| `dataset.id` 拿不到 | HTML 属性要写成 `data-id`（中划线），JS 里读 `dataset.id`（驼峰） |

---

# Day 17｜localStorage：刷新不丢数据

## 17.1 三个方法

```js
localStorage.setItem("name", "张三");   // 存
localStorage.getItem("name");           // 读，不存在返回 null
localStorage.removeItem("name");        // 删
localStorage.clear();                   // 清空全部（慎用）
```

**特点：**
- 存在浏览器里，**关掉浏览器、重启电脑都还在**（除非用户清缓存）
- 容量约 5MB
- **只能存字符串**，这是唯一的限制

## 17.2 存数组/对象必须转 JSON

```js
const todos = [{ id: 1, text: "学 JS", done: false }];

// 存：先转成字符串
localStorage.setItem("todos", JSON.stringify(todos));

// 读：先确认有值，再解析
const raw = localStorage.getItem("todos");
const list = raw ? JSON.parse(raw) : [];
```

🔴 **`raw ? ... : []` 这个判断不能省。** 第一次打开页面时 `getItem` 返回 `null`，直接 `JSON.parse(null)` 得到 `null`，后面 `list.map()` 就报错。

## 17.3 更安全的读法（真实项目用这个）

```js
function loadTodos() {
  try {
    const raw = localStorage.getItem("todos");
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data : [];   // 防止存进去的不是数组
  } catch (err) {
    console.warn("本地数据损坏，已重置", err);
    return [];
  }
}
```

**为什么要 `try/catch`？** 用户可能手动改过 localStorage，或者旧版本存了别的格式。`JSON.parse` 失败会抛出错误，整段脚本就停了。**包一层，出错时退回默认值，页面至少还能用。**

## 17.4 数据流的完整循环（项目的骨架）

```
读取（loadTodos）→ 放进 state → 渲染（render）→ 用户操作 → 修改 state → 保存（saveTodos）→ 重新渲染
```

**这是所有前端应用的核心循环。** Vue 只是把"修改 state → 重新渲染"这一步自动化了。

```js
function update() {
  save();
  render();
}

function save() {
  localStorage.setItem(KEY, JSON.stringify(state.todos));
}
```

**约定：任何修改 `state.todos` 的地方，最后都调一次 `update()`。** 这样就不会出现"数据改了但页面没变"或"页面变了但没存进去"。

## 17.5 今日练习

1. 做一个输入框 + 按钮，把输入的内容存进 localStorage（用数组，不是单条）
2. 刷新页面，之前存的还在（页面加载时读出来显示在 `<ul>` 里）
3. 加一个"清空全部"按钮
4. 手动去 F12 → Application → Local Storage 里看一眼你存的数据长什么样（**这一步必须做，你会对"存的是字符串"有实感**）

---

# Day 18｜项目实战 v1：能跑的待办清单

**从今天起，我们做项目。规则：先做"能跑但丑"的版本，再加功能，最后美化。** 反过来做（先美化）是新手最大的时间黑洞。

## 18.1 需求（v1 只做 4 件事）

- 输入文字 → 回车或点按钮 → 添加到列表
- 点勾选框 → 标记完成（文字划线变灰）
- 点删除 → 删掉这一条
- 刷新页面 → 数据还在

**不做：** 筛选、编辑、统计、动画。这些是 v2（明天）。

## 18.2 目录与文件

```
02-js\todo\
├── index.html
├── style.css
└── app.js
```

## 18.3 index.html

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>待办清单</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="app">
    <h1>待办清单</h1>

    <form id="todo-form" class="todo-form">
      <input id="todo-input" type="text" placeholder="今天要做什么？" autocomplete="off">
      <button type="submit">添加</button>
    </form>

    <ul id="todo-list" class="todo-list"></ul>
  </div>

  <script src="app.js"></script>
</body>
</html>
```

**注意 `<script>` 在 `</body>` 前面**，这样脚本执行时 `#todo-list` 已经存在了。

## 18.4 先写骨架，不写功能

**这一步很重要：先把"程序的结构"搭出来，一行功能都不实现。** 术语叫"骨架优先"，能避免写着写着结构崩掉。

`app.js`：

```js
/* ---------- 1. 常量与状态 ---------- */
const STORAGE_KEY = "vue3-learning-todos";

const state = {
  todos: loadTodos(),
};

/* ---------- 2. DOM 引用 ---------- */
const formEl = document.querySelector("#todo-form");
const inputEl = document.querySelector("#todo-input");
const listEl = document.querySelector("#todo-list");

/* ---------- 3. 数据层 ---------- */
function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data : [];
  } catch (err) {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.todos));
}

/* ---------- 4. 渲染层 ---------- */
function render() {
  console.log("render 被调用了", state.todos);
}

/* ---------- 5. 事件 ---------- */
formEl.addEventListener("submit", (e) => {
  e.preventDefault();
});

/* ---------- 6. 启动 ---------- */
render();
```

**跑一下：** 打开页面，Console 里应该看到 `render 被调用了 []`。

⚠️ 如果报 `Cannot read properties of null`，说明 `app.js` 加载时机不对，或者选择器写错了。

## 18.5 Step 1：先让列表能显示数据

手动往 localStorage 里塞一条数据看看：

在 Console 里执行：

```js
localStorage.setItem("vue3-learning-todos", JSON.stringify([
  { id: 1, text: "测试任务", done: false }
]));
location.reload();
```

然后实现 `render()`：

```js
function render() {
  listEl.innerHTML = state.todos
    .map(
      (todo) => `
        <li class="todo-item ${todo.done ? "done" : ""}" data-id="${todo.id}">
          <input type="checkbox" class="check" ${todo.done ? "checked" : ""}>
          <span class="text">${todo.text}</span>
          <button class="del-btn" type="button">删除</button>
        </li>
      `
    )
    .join("");
}
```

刷新页面，应该看到「测试任务」那一行。

**这一步只做"显示"，不做任何交互。确认显示对了，再往下。**

## 18.6 Step 2：添加

```js
function addTodo(text) {
  state.todos.push({
    id: Date.now(),        // 用时间戳当 id，简单够用
    text,
    done: false,
  });
  update();
}

function update() {
  saveTodos();
  render();
}

formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = inputEl.value.trim();
  if (!text) return;              // 空内容不添加

  addTodo(text);
  inputEl.value = "";             // 清空输入框
  inputEl.focus();                // 光标回位
});
```

**验证：** 输入「买牛奶」回车，列表出现一行，刷新页面还在。

## 18.7 Step 3：勾选完成

```js
function toggleTodo(id) {
  const todo = state.todos.find((t) => t.id === id);
  if (!todo) return;               // 防御：找不到就退出

  todo.done = !todo.done;
  update();
}
```

绑定事件（用事件委托）：

```js
listEl.addEventListener("click", (e) => {
  const li = e.target.closest(".todo-item");
  if (!li) return;

  const id = Number(li.dataset.id);   // 🔴 dataset 读出来是字符串，要转数字

  if (e.target.classList.contains("check")) {
    toggleTodo(id);
  }
});
```

⚠️ **`Number(li.dataset.id)` 这一步是关键。** `dataset` 读出来是 `"1699..."` 字符串，而 `state.todos` 里存的 `id` 是数字。`"123" === 123` 是 `false`，`find` 永远找不到——这是本项目最容易卡住的地方。

**验证：** 勾选后文字变灰划线，刷新后状态还在。

## 18.8 Step 4：删除

```js
function removeTodo(id) {
  state.todos = state.todos.filter((t) => t.id !== id);
  update();
}
```

事件里加一个分支：

```js
if (e.target.classList.contains("del-btn")) {
  removeTodo(id);
}
```

**注意：这里用了 `state.todos = ...` 重新赋值，而不是 `splice`。** 因为"创建新数组"比"原地改"更安全，也不会有遍历时改数组的坑。

## 18.9 v1 的最小样式

先把功能调通，样式可以最后统一加。如果现在就想要能看，先写这几行：

```css
* { box-sizing: border-box; }

body {
  margin: 0;
  padding: 48px 16px;
  background: #f1efe8;
  font-family: system-ui, -apple-system, "Microsoft YaHei", sans-serif;
  color: #2c2c2a;
}

.app {
  max-width: 520px;
  margin: 0 auto;
  background: #fff;
  padding: 28px;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #f1efe8;
}

.todo-item.done .text {
  color: #888780;
  text-decoration: line-through;
}

.text { flex: 1; }
```

（完整样式在参考实现里，v2 做完再统一美化。）

## 18.10 v1 验收

- [ ] 输入文字回车，列表出现新行
- [ ] 空输入回车，什么都没发生
- [ ] 添加后输入框自动清空，光标还在输入框
- [ ] 勾选后文字划线变灰
- [ ] 点删除，那一行消失
- [ ] 刷新页面，数据和状态都还在
- [ ] Console 没有红色报错
- [ ] 添加 `<b>试试</b>` 这种文本，显示的是原样文字（不是加粗）→ 说明 `textContent` 思路对了

> 最后一条现在其实做不到（我们用了 `innerHTML` 拼字符串）。**这是 v1 已知的安全缺口，明天用 `escapeHtml` 补上。** 先知道有这么个问题，比不知道好。

---

# Day 19｜项目实战 v2：做成一个真能用的产品

今天加 5 个功能，并且补上安全漏洞。

## 19.1 新增需求

1. **筛选**：全部 / 未完成 / 已完成
2. **统计**：共 N 项、未完成 N 项、进度条
3. **编辑**：双击文字改成输入框，回车保存，ESC 取消
4. **清除已完成**
5. **空状态**：没有数据时显示提示文字
6. **安全**：转义用户输入

## 19.2 先扩展 state

```js
const state = {
  todos: loadTodos(),
  filter: "all",        // "all" | "active" | "done"
  editingId: null,      // 正在编辑的 id，null 表示没有
};
```

**注意：`filter` 和 `editingId` 也放进 state。**

为什么？因为它们**会影响页面显示**。只要"影响显示的东西"变了，就调 `render()`。这就是「状态驱动视图」——
**页面 = f(state)**。你只要维护好 state，然后无脑重渲染。

第 4 周学 Vue 时，你会发现 Vue 帮你做的就是"state 变了自动调 render"。

## 19.3 完整 app.js

```js
/* ---------- 1. 常量与状态 ---------- */
const STORAGE_KEY = "vue3-learning-todos";

const state = {
  todos: loadTodos(),
  filter: "all",
  editingId: null,
};

/* ---------- 2. DOM 引用 ---------- */
const formEl = document.querySelector("#todo-form");
const inputEl = document.querySelector("#todo-input");
const listEl = document.querySelector("#todo-list");
const emptyEl = document.querySelector("#empty");
const totalEl = document.querySelector("#total");
const remainingEl = document.querySelector("#remaining");
const barEl = document.querySelector("#progress-bar");
const filterEl = document.querySelector("#filters");
const clearDoneEl = document.querySelector("#clear-done");

/* ---------- 3. 数据层 ---------- */
function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.warn("本地数据损坏，已重置");
    return [];
  }
}

function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.todos));
  } catch (err) {
    console.warn("保存失败（可能是存储空间满了）", err);
  }
}

/* ---------- 4. 工具 ---------- */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getVisibleTodos() {
  if (state.filter === "active") return state.todos.filter((t) => !t.done);
  if (state.filter === "done") return state.todos.filter((t) => t.done);
  return state.todos;
}

/* ---------- 5. 业务操作 ---------- */
function addTodo(text) {
  state.todos.push({ id: Date.now(), text, done: false });
  update();
}

function toggleTodo(id) {
  const todo = state.todos.find((t) => t.id === id);
  if (!todo) return;
  todo.done = !todo.done;
  update();
}

function removeTodo(id) {
  state.todos = state.todos.filter((t) => t.id !== id);
  update();
}

function startEdit(id) {
  state.editingId = id;
  render();
}

function commitEdit(value) {
  const text = value.trim();
  if (text) {
    const todo = state.todos.find((t) => t.id === state.editingId);
    if (todo) todo.text = text;
    saveTodos();
  }
  state.editingId = null;
  render();
}

function cancelEdit() {
  state.editingId = null;
  render();
}

function setFilter(filter) {
  state.filter = filter;
  render();
}

function clearDone() {
  state.todos = state.todos.filter((t) => !t.done);
  update();
}

/* ---------- 6. 渲染层 ---------- */
function render() {
  const visible = getVisibleTodos();

  listEl.innerHTML = visible
    .map((todo) => {
      const isEditing = todo.id === state.editingId;
      return `
        <li class="todo-item ${todo.done ? "done" : ""}" data-id="${todo.id}">
          <input type="checkbox" class="check" ${todo.done ? "checked" : ""}>
          ${
            isEditing
              ? `<input class="edit-input" type="text" value="${escapeHtml(todo.text)}">`
              : `<span class="text">${escapeHtml(todo.text)}</span>`
          }
          <button class="edit-btn" type="button" title="编辑">编辑</button>
          <button class="del-btn" type="button" title="删除">删除</button>
        </li>
      `;
    })
    .join("");

  // 空状态
  emptyEl.hidden = visible.length > 0;
  if (state.todos.length === 0) {
    emptyEl.textContent = "还没有任务，先加一条吧";
  } else if (visible.length === 0) {
    emptyEl.textContent = state.filter === "done" ? "还没有已完成的任务" : "太棒了，全部完成";
  }

  // 统计
  const total = state.todos.length;
  const done = state.todos.filter((t) => t.done).length;
  totalEl.textContent = total;
  remainingEl.textContent = total - done;
  barEl.style.width = total === 0 ? "0%" : `${(done / total) * 100}%`;

  // 筛选按钮高亮
  filterEl.querySelectorAll("button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === state.filter);
  });

  // 编辑框自动聚焦，光标放到末尾
  const editInput = listEl.querySelector(".edit-input");
  if (editInput) {
    editInput.focus();
    editInput.setSelectionRange(editInput.value.length, editInput.value.length);
  }
}

function update() {
  saveTodos();
  render();
}

/* ---------- 7. 事件 ---------- */
formEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = inputEl.value.trim();
  if (!text) return;
  addTodo(text);
  inputEl.value = "";
  inputEl.focus();
});

listEl.addEventListener("click", (e) => {
  const li = e.target.closest(".todo-item");
  if (!li) return;

  const id = Number(li.dataset.id);

  if (e.target.classList.contains("check")) toggleTodo(id);
  else if (e.target.classList.contains("del-btn")) removeTodo(id);
  else if (e.target.classList.contains("edit-btn")) startEdit(id);
});

listEl.addEventListener("dblclick", (e) => {
  const li = e.target.closest(".todo-item");
  if (!li) return;
  if (e.target.classList.contains("text")) startEdit(Number(li.dataset.id));
});

listEl.addEventListener("keydown", (e) => {
  if (!e.target.classList.contains("edit-input")) return;
  if (e.key === "Enter") commitEdit(e.target.value);
  if (e.key === "Escape") cancelEdit();
});

// blur 不冒泡，要用捕获阶段
listEl.addEventListener(
  "blur",
  (e) => {
    if (e.target.classList.contains("edit-input")) commitEdit(e.target.value);
  },
  true
);

filterEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-filter]");
  if (!btn) return;
  setFilter(btn.dataset.filter);
});

clearDoneEl.addEventListener("click", () => {
  if (state.todos.some((t) => t.done)) {
    if (confirm("确定清除所有已完成的任务吗？")) clearDone();
  }
});

/* ---------- 8. 启动 ---------- */
render();
```

## 19.4 配套 index.html

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>待办清单</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="app">
    <header class="app-head">
      <h1>待办清单</h1>
      <p class="meta">共 <span id="total">0</span> 项 · 未完成 <span id="remaining">0</span> 项</p>
    </header>

    <form id="todo-form" class="todo-form">
      <input id="todo-input" type="text" placeholder="今天要做什么？" autocomplete="off">
      <button type="submit">添加</button>
    </form>

    <div id="progress" class="progress">
      <div id="progress-bar" class="progress-bar"></div>
    </div>

    <div id="filters" class="filters">
      <button type="button" data-filter="all" class="active">全部</button>
      <button type="button" data-filter="active">未完成</button>
      <button type="button" data-filter="done">已完成</button>
    </div>

    <ul id="todo-list" class="todo-list"></ul>
    <p id="empty" class="empty" hidden>还没有任务，先加一条吧</p>

    <footer class="app-foot">
      <button id="clear-done" type="button" class="clear-btn">清除已完成</button>
      <span class="hint">双击文字可以编辑</span>
    </footer>
  </div>

  <script src="app.js"></script>
</body>
</html>
```

## 19.5 完整 style.css

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  padding: 48px 16px;
  background: #f1efe8;
  color: #2c2c2a;
  font-family: system-ui, -apple-system, "Microsoft YaHei", sans-serif;
  font-size: 15px;
  line-height: 1.6;
}

.app {
  max-width: 540px;
  margin: 0 auto;
  padding: 28px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
}

.app-head h1 {
  margin: 0;
  font-size: 22px;
  font-weight: 500;
  color: #26215c;
}

.meta {
  margin: 4px 0 20px;
  font-size: 13px;
  color: #888780;
}

.todo-form {
  display: flex;
  gap: 8px;
}

.todo-form input {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #d3d1c7;
  border-radius: 8px;
  font-size: 14px;
  font-family: inherit;
  outline-color: #534ab7;
}

.todo-form button {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  background: #534ab7;
  color: #fff;
  font-size: 14px;
  font-family: inherit;
  cursor: pointer;
}

.todo-form button:hover {
  background: #3c3489;
}

.progress {
  height: 4px;
  margin: 18px 0 14px;
  background: #f1efe8;
  border-radius: 999px;
  overflow: hidden;
}

.progress-bar {
  width: 0;
  height: 100%;
  background: #1d9e75;
  border-radius: 999px;
  transition: width 0.25s ease;
}

.filters {
  display: flex;
  gap: 6px;
  margin-bottom: 8px;
}

.filters button {
  padding: 4px 12px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: #5f5e5a;
  font-size: 13px;
  font-family: inherit;
  cursor: pointer;
}

.filters button:hover {
  background: #f1efe8;
}

.filters button.active {
  background: #eeedfe;
  color: #3c3489;
}

.todo-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #f1efe8;
}

.todo-item .check {
  width: 16px;
  height: 16px;
  accent-color: #534ab7;
  cursor: pointer;
  flex-shrink: 0;
}

.todo-item .text {
  flex: 1;
  word-break: break-word;
  cursor: default;
}

.todo-item.done .text {
  color: #b4b2a9;
  text-decoration: line-through;
}

.edit-input {
  flex: 1;
  padding: 4px 8px;
  border: 1px solid #534ab7;
  border-radius: 6px;
  font-size: 15px;
  font-family: inherit;
  outline: none;
}

.edit-btn,
.del-btn {
  padding: 2px 8px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: #888780;
  font-size: 12px;
  font-family: inherit;
  cursor: pointer;
  flex-shrink: 0;
}

.edit-btn:hover {
  background: #eeedfe;
  color: #3c3489;
}

.del-btn:hover {
  background: #fcebeb;
  color: #a32d2d;
}

.empty {
  padding: 28px 0;
  margin: 0;
  text-align: center;
  color: #b4b2a9;
  font-size: 14px;
}

.app-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 18px;
}

.clear-btn {
  padding: 4px 10px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: #888780;
  font-size: 12px;
  font-family: inherit;
  cursor: pointer;
}

.clear-btn:hover {
  background: #fcebeb;
  color: #a32d2d;
}

.hint {
  font-size: 12px;
  color: #b4b2a9;
}
```

## 19.6 v2 验收清单（逐条点，别跳）

**基础功能**
- [ ] 添加：回车和点按钮都能加
- [ ] 添加：纯空格不会添加
- [ ] 勾选：文字变灰划线，取消勾选能恢复
- [ ] 删除：点删除，该行消失

**新增功能**
- [ ] 筛选：三个按钮切换，列表跟着变，当前按钮紫色高亮
- [ ] 统计：共 N 项 / 未完成 N 项 数字正确
- [ ] 进度条：全部完成时是满的，没完成时是 0
- [ ] 编辑：双击文字变输入框，回车保存，ESC 取消
- [ ] 编辑：改成空字符串后回车，不会把任务清空（保持原文字）
- [ ] 清除已完成：有已完成时弹确认框，没有时点不动
- [ ] 空状态：一条数据都没有时显示提示文字
- [ ] 空状态：筛选"已完成"但没有已完成项时，显示对应的提示

**持久化**
- [ ] 刷新页面，所有数据和完成状态都还在
- [ ] 刷新页面，筛选状态会重置为"全部"（这是正常的，因为我们只存了 todos）

**安全与健壮性**
- [ ] 添加 `<b>加粗</b>` 作为任务名，页面显示的是**原样文字**，不是加粗
- [ ] 添加超长文字（200 字），不会把布局撑破（`word-break` 生效）
- [ ] F12 → Application → Local Storage，能看到 `vue3-learning-todos` 这个键

**代码质量**
- [ ] `app.js` 里没有一个 `var`
- [ ] 所有比较都用 `===`
- [ ] 没有任何 `console.log` 遗留（`console.warn` 保留是合理的）
- [ ] 每个函数不超过 20 行

## 19.7 如果你卡住了

**症状 → 定位方法：**

| 症状 | 先查什么 |
|---|---|
| 添加没反应 | Console 有没有报错；`formEl` 是不是 `null`；`e.preventDefault()` 写了吗 |
| 勾选后没变化 | `Number(li.dataset.id)` 转了吗；`state.todos.find` 找得到吗（临时 `console.log(id, state.todos)`） |
| 刷新后数据没了 | `saveTodos()` 有没有在 `update()` 里调用；Application 面板里有没有这个键 |
| 编辑框弹出但没聚焦 | `render()` 最后那段 `editInput.focus()` 在不在 |
| 双击没反应 | 你点的是 `.text` 吗；`dblclick` 事件绑在 `listEl` 上吗 |
| 筛选后列表不更新 | `setFilter` 里调 `render()` 了吗（不是 `update()`） |

**调试万能三行**，插在怀疑的地方：

```js
console.log("state:", state);
console.log("visible:", getVisibleTodos());
console.log("点击目标:", e.target);
```

---

# Day 20｜fetch：从网上拿数据

## 20.1 先理解"异步"

**同步**：你去窗口买饭，站在那儿等，饭好了才走。期间啥也干不了。
**异步**：你点外卖，下单后去干别的，饭到了手机响。

网络请求就是异步的——**发出去之后不等，先干别的，回来了再处理。**

```js
console.log("1");
fetch("data.json").then(() => console.log("3"));
console.log("2");

// 输出顺序：1 2 3  ← 网络请求还没回来，先执行了后面的代码
```

## 20.2 用 async / await（现在都用这个写法）

```js
async function getData() {
  try {
    const res = await fetch("data.json");   // 等请求回来
    if (!res.ok) throw new Error(`请求失败：${res.status}`);
    const data = await res.json();          // 等解析成 JS 对象
    console.log(data);
  } catch (err) {
    console.error("出错了：", err.message);
  }
}

getData();
```

**三个要点：**
1. `async` 函数里才能用 `await`
2. `await` 的意思是"等它完成，把结果给我"
3. **必须包 `try/catch`**，否则网络一失败整个脚本就停了

**`res.ok` 是什么？** HTTP 状态码 200–299 时为 `true`。`fetch` **只在网络层失败时 reject**，服务器返回 404/500 它照样"成功"，所以要自己判断 `res.ok`。

## 20.3 必须先起一个本地服务器

🔴 **直接双击打开 HTML（`file://` 协议）时，`fetch` 本地文件会失败**，报：

```
Access to fetch at 'file:///.../data.json' from origin 'null' has been blocked by CORS policy
```

**原因：** 浏览器安全策略不允许 `file://` 页面读取其他本地文件。

**解法（选一个）：**

**方式 A：VS Code 插件 Live Server（推荐，零基础最省事）**
1. VS Code 左侧扩展 → 搜 `Live Server` → Install
2. 右键 `index.html` → `Open with Live Server`
3. 浏览器自动打开 `http://127.0.0.1:5500/...`

**方式 B：命令行**
```powershell
cd D:\xuexiao\web\djia\02-js\fetch-demo
npx serve
```
（第一次会问是否安装 `serve`，输 `y`）

**方式 A 更适合你，以后每天都能用。**

## 20.4 今天的小项目：远程数据渲染

目录：`02-js\fetch-demo\`

`data.json`：

```json
[
  { "id": 1, "title": "学习 async/await", "done": true },
  { "id": 2, "title": "用 fetch 拿数据", "done": false },
  { "id": 3, "title": "渲染到页面", "done": false }
]
```

`index.html` + `app.js`：请求这个 JSON，渲染成列表，加载中显示"加载中..."，失败显示"加载失败"。

**这个"加载中 / 失败 / 成功"三态，是所有真实项目的标配。** 少一个都会显得很业余。

## 20.5 参考实现

`02-js\fetch-demo\` 里有完整代码。核心：

```js
const listEl = document.querySelector("#list");
const statusEl = document.querySelector("#status");

async function loadTodos() {
  statusEl.textContent = "加载中...";
  statusEl.hidden = false;
  listEl.innerHTML = "";

  try {
    const res = await fetch("data.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();

    listEl.innerHTML = data
      .map((item) => `<li class="${item.done ? "done" : ""}">${item.title}</li>`)
      .join("");

    statusEl.hidden = true;
  } catch (err) {
    statusEl.textContent = `加载失败：${err.message}（记得用 Live Server 打开）`;
    statusEl.classList.add("error");
  }
}

loadTodos();
```

## 20.6 拓展：真实公开 API（可选）

想试试真数据，换这几个（可能因网络原因失败，失败不影响你已完成的部分）：

```js
// 随机名言
const res = await fetch("https://api.quotable.io/random");
const data = await res.json();
console.log(data.content, "——", data.author);
```

**做这个拓展时你会遇到新问题：字段名不一样、有的接口需要 key、有的跨域被拦。** 这些都是真实工作日常，遇到就搜，搜不到就换一个接口——**不要在一个 API 上卡一小时。**

## 20.7 今日验收

- [ ] 用 Live Server 打开，列表能显示出 3 条数据
- [ ] 断网后刷新，显示"加载失败"而不是白屏
- [ ] 能说清楚：为什么不能双击 HTML 打开
- [ ] 能说清楚：`res.ok` 判断的是什么

---

# Day 21｜复盘：把痛点列清楚，准备迎接 Vue

**今天不写新代码。做三件事，第三件最重要。**

## 21.1 整理项目

```
02-js\
├── todo\           ← v2 成品，这就是你的项目 B
│   ├── index.html
│   ├── style.css
│   └── app.js
├── fetch-demo\
└── 练习\            ← 这两周的 Console 练习
```

把 `todo` 再跑一遍完整验收清单，确认没有回归问题。

## 21.2 自测 8 题（关于项目本身）

1. 页面第一次打开时，`state.todos` 是怎么来的？
2. 为什么每次修改数据后都要调 `update()` 而不是直接改 DOM？
3. `Number(li.dataset.id)` 里的 `Number()` 不写会怎样？
4. `escapeHtml` 防的是什么攻击？不写会有什么后果？
5. 为什么编辑功能要把 `editingId` 放进 `state`，而不是直接操作 DOM？
6. 事件为什么绑在 `listEl` 上而不是每个 `li` 上？
7. `blur` 事件为什么要用捕获阶段（第三个参数 `true`）？
8. 如果现在要加一个"任务截止日期"字段，你需要改哪几个地方？

<details>
<summary>第 8 题答案（这题最能检验你有没有真的理解结构）</summary>

四处：
1. `addTodo` 里新任务对象加 `dueDate` 字段
2. `render` 的模板里多渲染一个日期
3. 表单里加一个 `<input type="date">`，submit 时读它的 value
4. `commitEdit` 如果允许改日期，也要处理

**注意：`loadTodos` 不用改**（旧数据没有这个字段也能跑，显示时判断一下即可）。这就是"数据结构向后兼容"的意识。

</details>

## 21.3 把痛点列出来（为 Vue 做准备）

打开 `学习文档\学习笔记.md`，回答这个问题：

> **这个待办清单，手写 JS 最烦的地方是哪 5 个？**

我的答案（你可以对照，但请先自己写）：

1. **每次数据一改，都要手动调 `update()`。** 忘一次页面就不更新，而且很难查。
2. **渲染全靠拼字符串。** 一个 `map` 里套模板字符串嵌套三层，改一个标签要在引号里数括号。
3. **状态和 DOM 是两份东西。** `state.todos` 里 `done: true` 了，但 checkbox 的 `checked` 属性是另一份，得靠 `render` 同步。
4. **`dataset` 读出来是字符串，`find` 是数字比较。** 这种类型问题没有任何提示，只能靠 `console.log` 猜。
5. **每加一个功能，都要动 3 个地方：** state 加字段、render 加分支、事件加处理。功能一多，`app.js` 就变成一锅粥。

**记住这 5 条。第 4 周学 Vue 的第一天，你会看到它们是怎么被一条条解决掉的：**
- 第 1 条 → 响应式（改数据，页面自动更新）
- 第 2 条 → 模板语法（`v-for` 写在 HTML 里，不用拼字符串）
- 第 3 条 → `v-model`（数据和表单双向绑定）
- 第 4 条 → 类型问题还在，但你会有更清晰的代码组织
- 第 5 条 → 组件化（一个功能一个文件）

**这就是为什么我让你先手写一遍。** 没被这些问题折磨过，学 Vue 时你只会觉得"语法好多"，而不是"原来如此"。

## 21.4 结项确认

- [ ] `02-js\todo\` 能完整跑通，19.6 的清单全过
- [ ] `02-js\fetch-demo\` 能用 Live Server 跑通
- [ ] 自测 8 题能答出 6 题以上
- [ ] 写下了 5 个痛点

**全打勾 → 回复我「第 2–3 周学完了」，开始第 4 周 Vue3。**

---

# 附录 A：JS 速查表

```js
/* 变量 */
const a = 1;        // 不可重新赋值
let b = 2;          // 可重新赋值

/* 模板字符串 */
`你好 ${name}，今年 ${age} 岁`

/* 比较：永远用 === */
if (a === 1 && b !== 2) { }

/* 数组 */
arr.push(x) / arr.pop() / arr.unshift(x) / arr.shift()
arr.length / arr[0] / arr.includes(x) / arr.indexOf(x)
arr.slice(0, 2)          // 截取，不改原数组
arr.splice(1, 1)         // 删除，改原数组
arr.join("-")            // 拼成字符串
arr.sort((a, b) => a - b) // 数字排序必须传函数

/* 数组高阶（核心） */
arr.forEach(x => { })              // 遍历，无返回
arr.map(x => x * 2)                // 转换，等长
arr.filter(x => x > 0)             // 筛选
arr.find(x => x.id === 1)          // 找第一个，找不到 undefined
arr.findIndex(x => x.id === 1)     // 找位置，找不到 -1
arr.some(x => x.done)              // 有没有
arr.every(x => x.done)             // 是不是都
arr.reduce((sum, x) => sum + x, 0) // 归并

/* 对象 */
obj.key / obj["key"]
const { name, age = 18 } = obj     // 解构
const copy = { ...obj, x: 1 }      // 展开合并
Object.keys(obj) / Object.values(obj) / Object.entries(obj)

/* JSON */
JSON.stringify(obj) / JSON.parse(str)

/* 字符串 / 数字 */
str.trim() / str.includes(s) / str.split(",") / str.slice(0, 3)
num.toFixed(2) / Number(s) / parseInt(s, 10)
Math.round / floor / ceil / max / min / random

/* DOM */
document.querySelector(".x") / document.querySelectorAll(".x")
el.textContent / el.innerHTML
el.classList.add/remove/toggle/contains("x")
el.value / el.checked
el.dataset.id
document.createElement("li")
el.appendChild(child)
el.style.width = "50%"

/* 事件 */
el.addEventListener("click", (e) => { })
e.target / e.currentTarget / e.preventDefault()
e.target.closest(".item")
el.addEventListener("keydown", e => e.key === "Enter")

/* 存储 */
localStorage.setItem(k, JSON.stringify(v))
JSON.parse(localStorage.getItem(k) || "[]")

/* 异步 */
async function fn() {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
  } catch (err) { }
}
```

# 附录 B：报错急救表

| 报错 | 原因 | 修法 |
|---|---|---|
| `xxx is not defined` | 变量名拼错 / 没声明 | 检查拼写；作用域外访问了 |
| `Cannot read properties of null (reading 'x')` | `querySelector` 没找到 | 先 `console.log(选择器结果)`；确认 script 在 body 末尾 |
| `Cannot read properties of undefined` | 上一步返回了 `undefined`（如 `find` 没找到） | 用之前判断 `if (!x) return` |
| `xxx.map is not a function` | 变量不是数组 | `console.log(typeof x, x)`；可能 `JSON.parse` 失败返回了 `null` |
| `Assignment to constant variable` | 给 `const` 赋值 | 改成 `let`，或换新变量 |
| `Unexpected token <` | `res.json()` 解析到了 HTML（多半是 404 页面） | 检查 URL；先 `console.log(res.status)` |
| `blocked by CORS policy` | 用 `file://` 打开的页面在 fetch | 用 Live Server 打开 |
| 点了按钮页面刷新 | 表单 submit 没 `preventDefault()` | 加 `e.preventDefault()` |
| 数据改了页面没变 | 忘了调 `render()` | 检查是否走了 `update()` |
| 页面变了刷新就没了 | 忘了 `saveTodos()` | 检查 `update()` 里有没有保存 |

# 附录 C：调试三件套

```js
console.log(value);                          // 这个值到底是什么
console.table(arrayOfObjects);               // 数组对象用表格看，比 log 清楚十倍
console.log(JSON.stringify(obj, null, 2));   // 嵌套对象格式化输出
```

配合 `debugger;` 一行：在代码里写上，打开 F12 后执行到那里会暂停，可以鼠标悬停看每个变量的值。**比打十个 log 都有效。**
