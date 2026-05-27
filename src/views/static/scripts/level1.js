let pageIndex = 0;
let knowledge = 1;

const book = [
    {
        left: "📜 ГЛАВА I\n\nМагия начинается с имени.\nКаждый маг связан со словом, которое его определяет.",
        right: "console.log('Меня зовут aeon, мне 18')",
        unlocked: true
    },
    {
        left: "⚡ ГЛАВА II\n\nСлово может менять реальность.\nНо цена всегда существует.",
        right: "if (age >= 18) {console.log('ДОСТУП РАЗРЕШЕН')}",
        unlocked: true
    },
    {
        left: "⚡ ГЛАВА III\n\nСлово может менять реальность.\nНо цена всегда существует.",
        right: "function greet(name) {return `ПРИВЕТ, ${name}`} console.log(greet('Alex'))",
        unlocked: true
    },        {
        left: "⚡ ГЛАВА IV\n\nСлово может менять реальность.\nНо цена всегда существует.",
        right: "const arr = [1, 2, 3, 4];const sum = arr.reduce((acc, num) => acc + num, 0);console.log(sum); // 10",
        unlocked: true
    },
            {
        left: "⚡ ГЛАВА V\n\nСлово может менять реальность.\nНо цена всегда существует.",
        right: `"const user = {name: "Alex", "level": 5} console.log(user.name+ ' ' +user.level) "`,
        unlocked: true
    },
            {
        left: "⚡ ГЛАВА VI\n\nСлово может менять реальность.\nНо цена всегда существует.",
        right: "for (let i = 1; i <= 5; console.log(i++)); console.log(s); for (let i = 0; i < 3; console.log(`HELLO`), i++); let i = 1;let s = 0; for (let i = 1; i <= 5; i++) {s += i}; console.log(s);",
        unlocked: true
    },
            {
        left: "⚡ ГЛАВА II\n\nСлово может менять реальность.\nНо цена всегда существует.",
        right: "setTimeout(() => { console.log(`MAGIC`); }, 1000); new Promise((res, rej) => res()).then(() => console.log(`VOID`)); (async () => { await Promise.resolve(); console.log(`AWAITED`); })();",
        unlocked: true
    },
            {
        left: "⚡ ГЛАВА VII\n\nСлово может менять реальность.\nНо цена всегда существует.",
        right: "const mage = { name: `Alex`, mana: 100 }; console.log(mage.name, mage.mana); console.log([5,10,15].reduce((a,b)=>a+b,0));const spell = () => console.log(`ARCANE`); spell(); (async () => { await Promise.resolve(); console.log(`ETERNITY``); })();",
        unlocked: true
    },
    
];

function playSound() {
    const sound = document.getElementById("flipSound");
    if (!sound) return;

    sound.currentTime = 0;
    sound.play().catch(() => { });
}

function render() {
    const left = document.getElementById("leftPage");
    const right = document.getElementById("rightPage");

    const chapter = book[pageIndex];
    if (!chapter) return;

    if (!chapter.unlocked) {
        left.innerHTML = `<div class="ink">???</div>`;
        right.innerHTML = `<div class="ink">ВЫ НЕ ПОНИМАЕТЕ ТЕКСТА</div>`;
        return;
    }

    left.innerHTML = `<div class="ink">${chapter.left}</div>`;
    right.innerHTML = `<div class="ink">${chapter.right}</div>`;
}

function flip(direction) {
    const right = document.getElementById("rightPage");

    right.classList.add(direction === "next" ? "turn-page" : "turn-back");

    playSound();

    setTimeout(() => {

        if (direction === "next") {
            if (pageIndex < book.length - 1) pageIndex++;
        } else {
            if (pageIndex > 0) pageIndex--;
        }

        render();

        right.classList.remove("turn-page");
        right.classList.remove("turn-back");

    }, 300);
}

function next() {
    flip("next");
}

function prev() {
    flip("prev");
}

function openBook() {
    document.getElementById("bookModal").style.display = "flex";
    render();
}

function closeBook() {
    document.getElementById("bookModal").style.display = "none";
}

function unlockSecret() {
    if (knowledge >= 3) {
        book[0].unlocked = true;
    }
}

function gainKnowledge() {
    knowledge++;
    unlockSecret();
}



const dialogue = document.getElementById("dialogue");
const result = document.getElementById("result");

const whisper = new Audio('/audio/whisper1.wav')
const music = new Audio('/audio/academy.mp3')
music.loop = true
music.volume = 0.3
whisper.volume = 0.5


document.body.addEventListener('click', () => {
    music.play()
    showDialogue()
}, { once: true })


let step = 0
let attempts = 0
const MAX_ATTEMPTS = 3
const userName = document.getElementById('boss').getAttribute('userName')

let stars = 1
const intro = [

    "ПРИВЕТ ПУТЕШЕСТВЕННИК",
    "ТЕБЯ ПРИВЕТСТВУЮТ ВРАТА АКАДЕМИИ ИМЕН.",
    "БЕЗ ИМЕНИ НЕ СРАБОТАЕТ НИ ОДНО ЗАКЛИНАНИЕ.",
    "ПРОИЗНЕСИ СВОИ ПЕРВЫЕ СЛОВА ПРИ ПОМОЩИ JAVASCRIPT.",
    "Я ПОКАЖУ ТЕБЕ ПРИМЕР:",
    "console.log('Меня зовут Архимаг Элдран, мне 151')",
    "ТЕПЕРЬ ТВОЯ ОЧЕРЕДЬ.",
    "**ПЕРЕДАЕТ СВИТОК**"
]
Ы
async function typeText(text) {
    dialogue.innerHTML += "> "
    for(let i = 0; i < text.length; i++) {
        dialogue.innerHTML += text[i]
        whisper.currentTime = 0
        whisper.playbackRate =
            0.8 + Math.random() * 0.4
        whisper.play()
        await new Promise(resolve =>
            setTimeout(resolve, 35)
        )
    }
    dialogue.innerHTML += "<br>"
}

async function showDialogue() {
    if(step < intro.length) {
        await typeText(intro[step])
        step++
        setTimeout(showDialogue, 500)
    } else {
        document
            .getElementById("code")
            .removeAttribute('readonly')
        book[0].unlocked = true
    }
}

function runCode() {
    const code =
        document.getElementById("code").value
    try {
        let output = ""
        const originalLog = console.log
        console.log = (...msg) => {
            output += msg.join(" ")
        }
        eval(code)
        console.log = originalLog
        const success =
            output.includes(
                `Меня зовут ${userName}`
            )
            &&
            output.includes("18")
        if(success) {
            if(attempts === 0) {
                stars = 3
            }
            if(attempts === 1) {
                stars = 2
            }
            if(attempts === 2) {
                stars = 1
            }
            showWinScreen(stars)
            return
        }
        attempts++
        if(attempts >= MAX_ATTEMPTS) {
            showLoseScreen()
            return
        }
        result.innerHTML = `
            > ЗАКЛИНАНИЕ РАССЫПАЛОСЬ<br>
            > ПОПЫТКИ: ${attempts}/3
        `
    } catch(e) {
        attempts++
        if(attempts >= MAX_ATTEMPTS) {
            showLoseScreen()
            return
        }
        result.innerHTML = `
            > ОШИБКА МАГИИ<br>
            > ${e.message}<br>
            > ПОПЫТКИ: ${attempts}/3
        `
    }
}
function showWinScreen(stars) {
    fetch('API/updateLevel/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            levelid: 1,
            userName: userName,
            score: stars
        })
    })

    .then(() => {
        document.body.innerHTML = `
            <div id="end-screen">
                <h1>ТЫ ПОБЕДИЛ</h1>
                <p>${getStars(stars)}</p>
                <button onclick="goMenu()">
                    ГЛАВНОЕ МЕНЮ
                </button>
            </div>
        `
    })
}


function showLoseScreen() {
    document.body.innerHTML = `
        <div id="end-screen">
            <h1>ТЕБЯ ПОГЛОТИЛА МАГИЯ</h1>
            <p>ЗАКЛИНАНИЕ РАЗРУШИЛО ТВОЙ РАЗУМ</p>
            <button onclick="retryLevel()">
                ПОПРОБОВАТЬ СНОВА
            </button>
            <button onclick="goMenu()">
                ВЫЙТИ
            </button>
        </div>
    `
}

function getStars(count) {
    if(count === 3) {
        return "★★★"
    }
    if(count === 2) {
        return "★★"
    }
    return "★"
}
function retryLevel() {
    location.reload()
}
function goMenu() {
    document.location = '/'
}