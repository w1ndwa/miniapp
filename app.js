const tg = window.Telegram?.WebApp;
if (tg) { tg.ready(); tg.expand(); }

const lessons = [
  {
    id:"logic", number:2, topic:"Логика и условия", title:"Считаем числа по условию",
    copy:"Когда условие составное, проверяй его отдельно для каждого значения. В Python логическое И записывается как and, ИЛИ — как or.",
    code:"left = 1\nright = 12\ncount = 0\n\nfor x in range(left, right + 1):\n    if x % 3 == 0 or x > 8:\n        count += 1\n\nprint(count)",
    explain:"range(left, right + 1) включает правую границу. Для каждого x проверяется условие, а счётчик увеличивается только при True.",
    hint:"Ключевые слова: перебрать все x, проверить условие, увеличить счётчик.\nПлан: count = 0 → цикл по диапазону → if → count += 1 → print(count).",
    hintBlocks:["Создать счётчик count = 0","Перебрать x от начала до конца включительно","Проверить делимость на k ИЛИ превышение границы","Увеличить счётчик для подходящего x","Вывести count"],
    skeleton:"count = 0\nfor x in range(START, END + 1):\n    if (x % DIVISOR == 0) or (x > BORDER):\n        count += 1\nprint(count)",
    make(){const a=1+Math.floor(Math.random()*3), b=a+8+Math.floor(Math.random()*7), k=2+Math.floor(Math.random()*4), threshold=a+Math.floor((b-a)*.55);let ans=0;for(let x=a;x<=b;x++)if(x%k===0||x>threshold)ans++;return {question:`Сколько целых чисел x от ${a} до ${b} включительно удовлетворяют условию: x делится на ${k} ИЛИ x больше ${threshold}? Напиши программу, которая выводит количество.`,expected:String(ans),starter:"# Перебери значения и проверь условие\n",id:crypto.randomUUID()};}
  },
  {
    id:"base", number:14, topic:"Системы счисления", title:"Переводим число из двоичной системы",
    copy:"У Python есть функция int(строка, основание). Она переводит запись числа в указанной системе счисления в десятичное целое число.",
    code:"binary = \"101101\"\nnumber = int(binary, 2)\nprint(number)",
    explain:"int(binary, 2) читает строку как число в системе с основанием 2. Затем print выводит результат.",
    hint:"Ключевые слова: строка с цифрами, основание системы, int.\nПлан: сохранить двоичную запись → вызвать int(запись, 2) → вывести результат.",
    hintBlocks:["Сохранить двоичную запись в строке","Перевести строку через int(строка, 2)","Сохранить десятичный результат","Вывести результат"],
    skeleton:"binary = \"BINARY_NUMBER\"\nnumber = int(binary, 2)\nprint(number)",
    make(){const n=12+Math.floor(Math.random()*400), binary=n.toString(2);return {question:`Дана двоичная запись числа ${binary}. Напиши программу, которая переводит её в десятичную систему и выводит результат.`,expected:String(n),starter:"binary = \""+binary+"\"\n# Переведи binary в десятичное число\n",id:crypto.randomUUID()};}
  },
  {
    id:"sequence", number:5, topic:"Алгоритмы и исполнители", title:"Выполняем команды по порядку",
    copy:"Чтобы проследить алгоритм, перенеси каждую команду в код и выполняй её строго в указанном порядке.",
    code:"s = 3\ns = s + 4\ns = 2 * s\ns = s - 5\nprint(s)",
    explain:"После первой команды S равно 7, после второй — 14, после третьей — 9. Последняя строка выводит итог.",
    hint:"Ключевые слова: начальное значение, выполнить команды по порядку, вывести итог.\nПлан: создать переменную → записать операции в той же последовательности → print переменной.",
    hintBlocks:["Задать начальное значение s","Прибавить первое число","Умножить на второе число","Вычесть третье число","Вывести итоговое s"],
    skeleton:"s = START\ns = s + ADD\ns = s * MULTIPLIER\ns = s - SUBTRACT\nprint(s)",
    make(){const start=1+Math.floor(Math.random()*9), add=2+Math.floor(Math.random()*8), mul=2+Math.floor(Math.random()*4), sub=1+Math.floor(Math.random()*12), expected=(start+add)*mul-sub;return {question:`Переменная s сначала равна ${start}. Затем выполни команды: s = s + ${add}; s = s * ${mul}; s = s - ${sub}. Напиши программу, которая выводит итоговое значение s.`,expected:String(expected),starter:`s = ${start}\n# Запиши команды по порядку\n`,id:crypto.randomUUID()};}
  },
  {
    id:"encoding", number:4, topic:"Кодирование информации", title:"Считаем информационный объём",
    copy:"Если каждый символ занимает одинаковое число бит, общий объём равен числу символов, умноженному на бит на символ. Чтобы получить байты, раздели число бит на 8.",
    code:"symbols = 15\nbits_per_symbol = 8\nbytes = symbols * bits_per_symbol // 8\nprint(bytes)",
    explain:"Сначала считаем биты, затем делим на 8. Оператор // выполняет целочисленное деление.",
    hint:"Ключевые слова: символы, бит на символ, 8 бит в байте.\nПлан: symbols * bits_per_symbol → разделить на 8 → вывести байты.",
    hintBlocks:["Задать число символов","Задать бит на один символ","Умножить число символов на бит на символ","Разделить общее число бит на 8","Вывести байты"],
    skeleton:"symbols = SYMBOLS\nbits_per_symbol = BITS\nbytes = symbols * bits_per_symbol // 8\nprint(bytes)",
    make(){const symbols=5+Math.floor(Math.random()*36), bits=[8,16,24][Math.floor(Math.random()*3)], expected=symbols*bits/8;return {question:`Сообщение содержит ${symbols} символов. На каждый символ отведено ${bits} бит. Сколько байт занимает сообщение? Напиши программу и выведи количество байт.`,expected:String(expected),starter:`symbols = ${symbols}\nbits_per_symbol = ${bits}\n# Вычисли количество байт\n`,id:crypto.randomUUID()};}
  },
  {
    id:"counting", number:8, topic:"Комбинаторика", title:"Считаем варианты без повторов",
    copy:"Если выбираем несколько разных элементов по очереди и повторять их нельзя, число вариантов получается умножением количества доступных выборов на каждом шаге.",
    code:"digits = 4\npositions = 3\nways = 1\n\nfor i in range(positions):\n    ways *= digits - i\n\nprint(ways)",
    explain:"Для первой позиции 4 выбора, для второй 3, для третьей 2. Цикл перемножает 4 · 3 · 2.",
    hint:"Ключевые слова: порядок важен, без повторений, выбор на каждой позиции.\nПлан: ways = 1 → цикл по позициям → умножать на digits - i → вывести ways.",
    hintBlocks:["Начать произведение вариантов с ways = 1","Пройти по всем позициям последовательности","Для каждой позиции умножить на число оставшихся цифр","Вывести ways"],
    skeleton:"ways = 1\nfor i in range(POSITIONS):\n    ways *= DIGITS - i\nprint(ways)",
    make(){const digits=4+Math.floor(Math.random()*4), positions=2+Math.floor(Math.random()*Math.min(3,digits-1));let ways=1;for(let i=0;i<positions;i++)ways*=digits-i;return {question:`Есть ${digits} разных цифр. Сколько последовательностей длины ${positions} можно составить, если цифры не повторяются? Напиши программу, которая выводит число вариантов.`,expected:String(ways),starter:`digits = ${digits}\npositions = ${positions}\n# Посчитай число вариантов\n`,id:crypto.randomUUID()};}
  },
  {
    id:"loops", number:6, topic:"Циклы и суммы", title:"Накапливаем сумму в цикле",
    copy:"Для суммы значений в цикле заведи переменную с начальным значением 0. На каждой итерации прибавляй очередное значение.",
    code:"n = 6\ntotal = 0\nfor x in range(1, n + 1):\n    total += x\nprint(total)",
    explain:"range(1, n + 1) проходит числа от 1 до n включительно. total сохраняет сумму всех пройденных чисел.",
    hint:"Ключевые слова: сумма, от 1 до n включительно, накопитель.\nПлан: total = 0 → цикл for → total += x → print(total).",
    hintBlocks:["Создать накопитель total = 0","Перебрать числа от 1 до n включительно","Прибавить очередное число к total","Вывести total"],
    skeleton:"total = 0\nfor x in range(1, N + 1):\n    total += x\nprint(total)",
    make(){const n=5+Math.floor(Math.random()*21), expected=n*(n+1)/2;return {question:`Напиши программу, которая находит сумму всех целых чисел от 1 до ${n} включительно и выводит её. Используй цикл.`,expected:String(expected),starter:`n = ${n}\ntotal = 0\n# Добавь цикл и выведи total\n`,id:crypto.randomUUID()};}
  },
  {
    id:"divisibility", number:25, topic:"Делимость чисел", title:"Считаем числа, кратные k",
    copy:"Чтобы проверить, делится ли число на k, используй остаток от деления: n % k == 0. Перебирай диапазон и увеличивай счётчик для подходящих чисел.",
    code:"limit = 30\nk = 4\ncount = 0\nfor n in range(1, limit + 1):\n    if n % k == 0:\n        count += 1\nprint(count)",
    explain:"Условие n % k == 0 истинно для кратных k. Верхняя граница включается с помощью limit + 1.",
    hint:"Ключевые слова: диапазон, остаток от деления, кратное, счётчик.\nПлан: count = 0 → цикл по числам → if n % k == 0 → count += 1 → print(count).",
    hintBlocks:["Создать счётчик count = 0","Перебрать n от 1 до limit включительно","Проверить, равен ли остаток n % k нулю","Увеличить счётчик кратных","Вывести count"],
    skeleton:"count = 0\nfor n in range(1, LIMIT + 1):\n    if n % K == 0:\n        count += 1\nprint(count)",
    make(){const limit=20+Math.floor(Math.random()*61), k=2+Math.floor(Math.random()*9), expected=Math.floor(limit/k);return {question:`Сколько натуральных чисел от 1 до ${limit} включительно делятся на ${k}? Напиши программу с циклом и выведи количество.`,expected:String(expected),starter:`limit = ${limit}\nk = ${k}\ncount = 0\n# Перебери числа и посчитай кратные\n`,id:crypto.randomUUID()};}
  },
  {
    id:"strings", number:24, topic:"Строки и текст", title:"Считаем символы в строке",
    copy:"Строка перебирается циклом for по одному символу. Сравни каждый символ с нужной буквой и увеличивай счётчик совпадений.",
    code:"text = \"ABBAABBBA\"\nletter = \"B\"\ncount = 0\nfor char in text:\n    if char == letter:\n        count += 1\nprint(count)",
    explain:"Цикл проходит всю строку. Счётчик растёт только тогда, когда текущий символ равен искомой букве.",
    hint:"Ключевые слова: строка, каждый символ, совпадение, счётчик.\nПлан: count = 0 → for char in text → if char == letter → count += 1 → print(count).",
    hintBlocks:["Создать счётчик count = 0","Перебрать символы строки по одному","Сравнить каждый символ с искомой буквой","Увеличить счётчик при совпадении","Вывести count"],
    skeleton:"text = \"TEXT\"\nletter = \"LETTER\"\ncount = 0\nfor char in text:\n    if char == letter:\n        count += 1\nprint(count)",
    make(){const alphabet="АБВГД", target=alphabet[Math.floor(Math.random()*alphabet.length)], length=8+Math.floor(Math.random()*9);let text="", expected=0;for(let i=0;i<length;i++){const ch=Math.random()<.38?target:alphabet[Math.floor(Math.random()*alphabet.length)];text+=ch;if(ch===target)expected++;}return {question:`В строке ${text} посчитай, сколько раз встречается буква ${target}. Напиши программу, которая выводит количество.`,expected:String(expected),starter:`text = \"${text}\"\nletter = \"${target}\"\ncount = 0\n# Пройди по строке и посчитай совпадения\n`,id:crypto.randomUUID()};}
  }
];

const byId = id => document.getElementById(id);
const storageKey = "infoege-python-solved-v2";
const scoreKey = "infoege-python-stars-v1";
let solved = new Set(JSON.parse(localStorage.getItem(storageKey) || "[]"));
let taskScores = JSON.parse(localStorage.getItem(scoreKey) || "{}");
let selected = null;
let practice = null;
let hintLevel = 0;
let practiceFinished = false;
let blockOrder = [];
let worker = null;
let runTimer = null;
let ready = false;
byId("solved-count").textContent = solved.size;
byId("stars-total").textContent = Object.values(taskScores).reduce((sum,value)=>sum+value,0);

function recordTask(stars){
  if(!practice || Object.prototype.hasOwnProperty.call(taskScores,practice.id))return false;
  taskScores[practice.id]=stars;
  localStorage.setItem(scoreKey,JSON.stringify(taskScores));
  if(stars>0){solved.add(practice.id);localStorage.setItem(storageKey,JSON.stringify([...solved]));}
  byId("stars-total").textContent=Object.values(taskScores).reduce((sum,value)=>sum+value,0);
  byId("solved-count").textContent=solved.size;
  return true;
}

function renderTopics(){
  byId("topics").innerHTML = lessons.map(item => `<button class="topic" data-id="${item.id}"><span class="num">${item.number}</span><strong>${item.topic}</strong><small>Разбор + Python практика</small></button>`).join("");
  document.querySelectorAll(".topic").forEach(button=>button.addEventListener("click",()=>openLesson(button.dataset.id)));
}

function openLesson(id){
  if(practice && !practiceFinished)recordTask(0);
  selected = lessons.find(item=>item.id===id);
  byId("lesson-tag").textContent = `№ ${selected.number} · ${selected.topic}`;
  byId("lesson-title").textContent = selected.title;
  byId("lesson-copy").textContent = selected.copy;
  byId("example-code").textContent = selected.code;
  byId("lesson-explain").textContent = selected.explain;
  byId("practice-panel").classList.add("hidden");
  byId("lesson-panel").classList.remove("hidden");
  byId("lesson-panel").scrollIntoView({behavior:"smooth",block:"start"});
}

function openPractice(){
  if(!selected)return;
  if(practice && !practiceFinished)recordTask(0);
  practice = selected.make();
  hintLevel=0;
  practiceFinished=false;
  blockOrder=[];
  byId("practice-tag").textContent = `№ ${selected.number} · ${selected.topic}`;
  byId("practice-title").textContent = "Твоя задача";
  byId("practice-question").textContent = practice.question;
  byId("hint").textContent = selected.hint;
  byId("hint").classList.add("hidden");
  byId("hint-btn").classList.remove("hidden");
  byId("hint2-btn").classList.add("hidden");
  byId("blocks-panel").classList.add("hidden");
  byId("hint3-btn").classList.add("hidden");
  byId("skeleton-panel").classList.add("hidden");
  byId("blocks-feedback").textContent="";
  byId("blocks-feedback").className="blocks-feedback";
  byId("code-input").value = practice.starter;
  byId("output").textContent = ready ? "Нажми «Запустить», чтобы проверить программу." : "Загружаю Python. Первый запуск может занять несколько секунд.";
  byId("output").className = "output";
  byId("lesson-panel").classList.add("hidden");
  byId("practice-panel").classList.remove("hidden");
  byId("practice-panel").scrollIntoView({behavior:"smooth",block:"start"});
}

function useHint1(){
  hintLevel=Math.max(hintLevel,1);
  byId("hint").classList.remove("hidden");
  byId("hint-btn").classList.add("hidden");
  byId("hint2-btn").classList.remove("hidden");
}

function useHint2(){
  hintLevel=Math.max(hintLevel,2);
  blockOrder=selected.hintBlocks.map((text,id)=>({id,text}));
  for(let i=blockOrder.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[blockOrder[i],blockOrder[j]]=[blockOrder[j],blockOrder[i]];}
  if(blockOrder.every((block,index)=>block.id===index)&&blockOrder.length>1)[blockOrder[0],blockOrder[1]]=[blockOrder[1],blockOrder[0]];
  byId("blocks-panel").classList.remove("hidden");
  byId("hint2-btn").classList.add("hidden");
  byId("hint3-btn").classList.remove("hidden");
  byId("blocks-feedback").textContent="";
  renderBlocks();
}

function renderBlocks(){
  const list=byId("blocks-list");
  list.replaceChildren();
  blockOrder.forEach((block,index)=>{
    const row=document.createElement("div");row.className="block-row";
    const text=document.createElement("span");text.className="block-text";text.textContent=block.text;
    const controls=document.createElement("div");controls.className="move-buttons";
    const up=document.createElement("button");up.className="move-button";up.type="button";up.textContent="↑";up.setAttribute("aria-label","Переместить вверх");up.disabled=index===0;
    up.addEventListener("click",()=>{[blockOrder[index-1],blockOrder[index]]=[blockOrder[index],blockOrder[index-1]];renderBlocks();});
    const down=document.createElement("button");down.className="move-button";down.type="button";down.textContent="↓";down.setAttribute("aria-label","Переместить вниз");down.disabled=index===blockOrder.length-1;
    down.addEventListener("click",()=>{[blockOrder[index],blockOrder[index+1]]=[blockOrder[index+1],blockOrder[index]];renderBlocks();});
    controls.append(up,down);row.append(text,controls);list.append(row);
  });
}

function checkBlocks(){
  const correct=blockOrder.every((block,index)=>block.id===index);
  const feedback=byId("blocks-feedback");
  feedback.textContent=correct?"Порядок верный. Теперь напиши программу в редакторе.":"Пока порядок не совпал. Переставь блоки и проверь ещё раз.";
  feedback.className="blocks-feedback "+(correct?"good":"bad");
}

function useHint3(){
  hintLevel=3;
  byId("hint-skeleton").textContent=selected.skeleton;
  byId("skeleton-panel").classList.remove("hidden");
  byId("hint3-btn").classList.add("hidden");
}

function makeWorker(){
  if(worker)worker.terminate();
  worker = new Worker("./python-worker.js");
  worker.onmessage = event => {
    const data=event.data;
    if(data.type==="ready"){
      ready=true;byId("runtime-state").textContent="Python готов";
      if(byId("output").textContent.startsWith("Загружаю Python"))byId("output").textContent="Нажми «Запустить», чтобы проверить программу.";
    }else if(data.type==="init-error"){
      ready=false;byId("runtime-state").textContent="Python не загрузился";byId("output").textContent="Не удалось загрузить Python: "+data.error;byId("output").className="output bad";
    }else if(data.type==="result"){
      clearTimeout(runTimer);byId("run-btn").disabled=false;
      const actual=(data.output||"").trim();
      if(data.error){byId("output").textContent=data.error;byId("output").className="output bad";return;}
      if(actual===practice.expected){
        practiceFinished=true;
        const stars=hintLevel===0?3:hintLevel===1?2:1;
        recordTask(stars);
        byId("output").textContent=`Верно! Вывод: ${actual}\nНаграда: ${"★".repeat(stars)}${"☆".repeat(3-stars)} · ${stars} из 3`;byId("output").className="output good";
        if(tg?.HapticFeedback)tg.HapticFeedback.notificationOccurred("success");
      }else{
        byId("output").textContent=`Программа вывела: ${actual||"(пустой вывод)"}\nПроверь условие и попробуй ещё раз.`;byId("output").className="output bad";
        if(tg?.HapticFeedback)tg.HapticFeedback.notificationOccurred("error");
      }
    }
  };
  worker.onerror = event=>{byId("runtime-state").textContent="Ошибка запуска Python";byId("output").textContent=event.message||"Не удалось загрузить среду Python. Проверь интернет и перезагрузи Mini App.";byId("output").className="output bad";};
}

function runCode(){
  if(!ready){byId("output").textContent="Python ещё загружается. Подожди немного и запусти снова.";return;}
  byId("run-btn").disabled=true;byId("output").textContent="Выполняю…";byId("output").className="output";
  worker.postMessage({code:byId("code-input").value});
  runTimer=setTimeout(()=>{if(worker)worker.terminate();ready=false;byId("run-btn").disabled=false;byId("runtime-state").textContent="Перезапускаю Python";byId("output").textContent="Код выполнялся слишком долго и был остановлен. Убери бесконечный цикл и попробуй снова.";byId("output").className="output bad";makeWorker();},5000);
}

byId("random-btn").addEventListener("click",()=>openLesson(lessons[Math.floor(Math.random()*lessons.length)].id));
byId("understood-btn").addEventListener("click",openPractice);
byId("close-panel").addEventListener("click",()=>{byId("lesson-panel").classList.add("hidden");byId("practice-panel").classList.add("hidden")});
byId("hint-btn").addEventListener("click",useHint1);
byId("hint2-btn").addEventListener("click",useHint2);
byId("hint3-btn").addEventListener("click",useHint3);
byId("check-blocks-btn").addEventListener("click",checkBlocks);
byId("run-btn").addEventListener("click",runCode);
byId("clear-btn").addEventListener("click",()=>{byId("code-input").value="";byId("code-input").focus()});
byId("next-btn").addEventListener("click",()=>{if(practice&&!practiceFinished)recordTask(0);openPractice();});
byId("code-input").addEventListener("keydown",event=>{if(event.key==="Tab"){event.preventDefault();const input=event.currentTarget,start=input.selectionStart,end=input.selectionEnd;input.value=input.value.slice(0,start)+"    "+input.value.slice(end);input.selectionStart=input.selectionEnd=start+4;}});
renderTopics();
makeWorker();
