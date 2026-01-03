// Сохраните как script.js
let currentCategory = '', currentAge = '', currentLevel = 1, currentCorrectAnswer = '';
let sessionPool = []; // Пул вопросов на текущую игру

const ages = ["2-4", "4-6", "6-8", "8-10", "12-14", "14-16", "18-20", "22-24"];

const dataBase = {
    math: {
        kids: [["2+2", "4"], ["3+1", "4"], ["5-2", "3"], ["1+4", "5"], ["4-4", "0"]],
        teens: [["15*4", "60"], ["144/12", "12"], ["3^4", "81"], ["√225", "15"], ["20% от 150", "30"]],
        adults: [["log2(256)", "8"], ["Производная 3x²", "6x"], ["sin(30°)", "0.5"], ["2^7", "128"], ["Корень из 1.44", "1.2"]]
    },
    puzzle: {
        kids: [
            {q: "Что растет на елке?", a: "шишки", alt: ["яблоки", "шишки", "бананы", "арбузы"]},
            {q: "Кто лает?", a: "собака", alt: ["кот", "собака", "мышь", "корова"]}
        ],
        teens: [
            {q: "Спутник Земли?", a: "луна", alt: ["марс", "луна", "солнце", "венера"]},
            {q: "Химический символ золота?", a: "au", alt: ["ag", "au", "fe", "cu"]}
        ],
        adults: [
            {q: "Автор теории относительности?", a: "эйнштейн", alt: ["ньютон", "эйнштейн", "тесла", "бор"]},
            {q: "Самая глубокая впадина?", a: "марианская", alt: ["байкал", "марианская", "каспий", "мертвое море"]}
        ]
    },
    letters: {
        kids: ["СЛОН", "МЯЧ", "ДОМ", "МАМА", "ЛУНА"],
        teens: ["ПЛАНЕТА", "РЕАКЦИЯ", "НОутбук", "ГИТАРА", "ЗДАНИЕ"],
        adults: ["ИНТЕЛЛЕКТУАЛ", "ТРАНСФОРМАЦИЯ", "СИНХРОНИЗАЦИЯ", "ФИЛОСОФИЯ", "ПРЕЦЕДЕНТ"]
    }
};

function getGroup(age) {
    let v = parseInt(age);
    if (v <= 8) return "kids";
    if (v <= 16) return "teens";
    return "adults";
}

const ageGrid = document.getElementById('age-buttons');
ages.forEach(age => {
    const btn = document.createElement('button');
    btn.innerText = age;
    btn.onclick = () => selectAge(age);
    ageGrid.appendChild(btn);
});

function selectCategory(cat) {
    currentCategory = cat;
    document.getElementById('category-screen').classList.add('hidden');
    document.getElementById('age-screen').classList.remove('hidden');
}

function selectAge(age) {
    currentAge = age;
    updateTheme(age);
    document.getElementById('age-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
    
    // Создаем копию базы данных для текущей сессии, чтобы вопросы не повторялись
    let group = getGroup(age);
    sessionPool = [...dataBase[currentCategory][group]];
    
    currentLevel = 1;
    generateTask();
}

function generateTask() {
    if (sessionPool.length === 0) {
        alert("Вы прошли все уровни этой категории!");
        location.reload();
        return;
    }

    const visual = document.getElementById('visual-area');
    const task = document.getElementById('task-text');
    const inputArea = document.getElementById('input-area');
    const optionsArea = document.getElementById('options-container');
    document.getElementById('level-num').innerText = currentLevel;
    
    // Выбираем случайный индекс и УДАЛЯЕМ его из пула
    const randomIndex = Math.floor(Math.random() * sessionPool.length);
    const item = sessionPool.splice(randomIndex, 1)[0];

    visual.innerText = '';
    optionsArea.innerHTML = '';
    optionsArea.classList.add('hidden');
    inputArea.classList.add('hidden');

    if (currentCategory === 'puzzle') {
        optionsArea.classList.remove('hidden');
        task.innerText = item.q;
        currentCorrectAnswer = item.a;
        item.alt.forEach(opt => {
            const b = document.createElement('button');
            b.className = 'option-btn';
            b.innerText = opt;
            b.onclick = () => checkAnswer(opt);
            optionsArea.appendChild(b);
        });
    } else if (currentCategory === 'letters') {
        inputArea.classList.remove('hidden');
        currentCorrectAnswer = item.toLowerCase();
        visual.innerText = item.split('').sort(() => Math.random() - 0.5).join(' ');
        task.innerText = "Собери слово:";
    } else {
        inputArea.classList.remove('hidden');
        task.innerText = `Реши: ${item[0]}`;
        currentCorrectAnswer = item[1];
    }
}

function checkAnswer(val) {
    const userAns = val ? val.toLowerCase() : document.getElementById('answer-input').value.toLowerCase().trim();
    const feed = document.getElementById('feedback');

    if (userAns === currentCorrectAnswer) {
        feed.innerText = "⭐ Верно!";
        feed.style.color = "var(--accent)";
        setTimeout(() => {
            currentLevel++;
            feed.innerText = "";
            document.getElementById('answer-input').value = "";
            generateTask();
        }, 800);
    } else {
        feed.innerText = "❌ Ошибка";
        feed.style.color = "red";
    }
}

function updateTheme(age) {
    const b = document.getElementById('body-theme');
    const v = parseInt(age);
    b.className = v <= 8 ? 'theme-kids' : (v <= 16 ? 'theme-teen' : 'theme-adult');
}
