const tg = window.Telegram?.WebApp;
if (tg) { tg.ready(); tg.expand(); }

const tasks = [
  {id:"logic-02-01",number:2,topic:"Логические выражения",question:"Для какого наименьшего целого x из чисел 1, 2, 3, 4 выражение (x > 2) ИЛИ (x = 2) истинно?",answer:"2",hint:"Объединение условий означает: достаточно, чтобы выполнилось хотя бы одно из них.",explanation:"При x = 1 оба условия ложны. При x = 2 второе условие истинно, поэтому выражение истинно. Это наименьшее подходящее число."},
  {id:"base-14-01",number:14,topic:"Системы счисления",question:"Переведи число 101101₂ в десятичную систему счисления.",answer:"45",hint:"Сложи степени двойки для единичных разрядов: 32 + 8 + 4 + 1.",explanation:"101101₂ = 1·32 + 0·16 + 1·8 + 1·4 + 0·2 + 1·1 = 45."},
  {id:"algo-05-01",number:5,topic:"Алгоритмы и исполнители",question:"Начальное значение переменной S равно 3. Выполни команды по порядку: S := S + 4; S := 2 * S; S := S - 5. Какое значение получится?",answer:"9",hint:"Подставляй новое значение S после каждой команды.",explanation:"Сначала S = 3 + 4 = 7, затем S = 2·7 = 14, затем S = 14 − 5 = 9."},
  {id:"encoding-04-01",number:4,topic:"Кодирование информации",question:"Каждый символ сообщения кодируется 8 битами. Сколько байт занимает сообщение из 15 символов, если все символы закодированы этим кодом?",answer:"15",hint:"В одном байте 8 бит.",explanation:"15 символов · 8 бит = 120 бит. 120 / 8 = 15 байт."},
  {id:"count-08-01",number:8,topic:"Комбинаторика и подсчёт вариантов",question:"Сколько трёхзначных чисел можно составить из цифр 1, 2, 3, 4, если цифры не повторяются?",answer:"24",hint:"Для первой позиции есть 4 выбора, для второй — 3, для третьей — 2.",explanation:"Число вариантов равно 4·3·2 = 24."},
  {id:"python-06-01",number:6,topic:"Программирование: трассировка",question:"Что напечатает Python-код?\n\ns = 0\nfor i in range(1, 4):\n    s += i\nprint(s)",answer:"6",hint:"range(1, 4) перебирает 1, 2 и 3. Найди их сумму.",explanation:"Цикл прибавляет к s значения 1, 2 и 3. Получается 0 + 1 + 2 + 3 = 6."},
  {id:"number-theory-25-01",number:25,topic:"Обработка целых чисел",question:"Сколько натуральных чисел от 1 до 30 включительно делятся на 4?",answer:"7",hint:"Перечисли кратные 4: 4, 8, 12 и так далее, пока число не превысит 30.",explanation:"Кратные 4 в диапазоне: 4, 8, 12, 16, 20, 24, 28. Всего 7 чисел."},
  {id:"strings-24-01",number:24,topic:"Анализ символьных строк",question:"В строке АББАБББА сколько букв Б?",answer:"5",hint:"Пройди строку слева направо и посчитай только буквы Б.",explanation:"В строке АББАБББА буква Б встречается пять раз."}
];

const byId = id => document.getElementById(id);
const storageKey = "ege-info-solved-v1";
let solved = new Set(JSON.parse(localStorage.getItem(storageKey) || "[]"));
let current = null;
const groups = [...new Map(tasks.map(t => [t.number, {number:t.number, topic:t.topic}])).values()].sort((a,b)=>a.number-b.number);
byId("solved-count").textContent = solved.size;

function renderTopics(){
  byId("topics").innerHTML = groups.map(group => {
    const count = tasks.filter(t=>t.number===group.number).length;
    return `<button class="topic" data-number="${group.number}"><span class="num">${group.number}</span><strong>${group.topic}</strong><small>${count} задание</small></button>`;
  }).join("");
  document.querySelectorAll(".topic").forEach(button=>button.addEventListener("click",()=>openTask(Number(button.dataset.number))));
}

function openTask(number){
  const pool = number ? tasks.filter(t=>t.number===number) : tasks;
  current = pool[Math.floor(Math.random()*pool.length)];
  byId("task-card").classList.remove("hidden");
  byId("task-topic").textContent = current.topic;
  byId("task-number").textContent = `Задание ${current.number}`;
  byId("question").textContent = current.question;
  byId("answer-input").value = "";
  byId("feedback").className = "feedback hidden";
  byId("hint").className = "hint hidden";
  byId("hint").textContent = current.hint;
  byId("solution-btn").classList.add("hidden");
  byId("task-card").scrollIntoView({behavior:"smooth",block:"start"});
  setTimeout(()=>byId("answer-input").focus(),250);
}

function checkAnswer(){
  if(!current) return;
  const answer = byId("answer-input").value.trim().toLowerCase().replaceAll("ё","е").replace(/\s+/g,"");
  const expected = current.answer.toLowerCase().replaceAll("ё","е").replace(/\s+/g,"");
  const feedback = byId("feedback");
  if(answer === expected){
    solved.add(current.id);
    localStorage.setItem(storageKey,JSON.stringify([...solved]));
    byId("solved-count").textContent = solved.size;
    feedback.textContent = "Верно! " + current.explanation;
    feedback.className = "feedback good";
    if(tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred("success");
  } else {
    feedback.textContent = "Пока не совпало. Попробуй ещё раз или открой подсказку.";
    feedback.className = "feedback bad";
    byId("solution-btn").classList.remove("hidden");
    if(tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred("error");
  }
}

byId("random-btn").addEventListener("click",()=>openTask());
byId("check-btn").addEventListener("click",checkAnswer);
byId("answer-input").addEventListener("keydown",event=>{if(event.key==="Enter")checkAnswer()});
byId("hint-btn").addEventListener("click",()=>byId("hint").classList.toggle("hidden"));
byId("solution-btn").addEventListener("click",()=>{byId("feedback").textContent=`Ответ: ${current.answer}. ${current.explanation}`;byId("feedback").className="feedback"});
byId("close-task").addEventListener("click",()=>byId("task-card").classList.add("hidden"));
renderTopics();
