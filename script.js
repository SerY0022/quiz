// HTML_CODEX - To'liq mantiq va 150 ta savol
const quizData = [
    {
        level: 1, // HTML Asoslari
        questions: [
            { q: "HTML nima degani?", a: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Tool Multi Language"], c: 0 },
            { q: "Eng katta sarlavha tegi?", a: ["<h6>", "<head>", "<h1>"], c: 2 },
            { q: "Yangi qatorga o'tish tegi?", a: ["<br>", "<lb>", "<break>"], c: 0 },
            { q: "Paragraf yaratish uchun qaysi teg ishlatiladi?", a: ["<para>", "<p>", "<text>"], c: 1 },
            { q: "HTML faylining kengaytmasi qanday bo'ladi?", a: [".txt", ".html", ".css"], c: 1 },
            { q: "Veb-sahifaning sarlavhasi qayerda yoziladi?", a: ["<title>", "<body>", "<header>"], c: 0 },
            { q: "HTML teglar qaysi qavslar ichida yoziladi?", a: ["{ }", "[ ]", "< >"], c: 2 },
            { q: "Hujjat turini e'lon qilish uchun qaysi kod ishlatiladi?", a: ["<html>", "<!DOCTYPE html>", "<body>"], c: 1 },
            { q: "Asosiy kontent qaysi teg ichida bo'ladi?", a: ["<head>", "<body>", "<footer>"], c: 1 },
            { q: "Teglar orasidagi yopilish belgisi qaysi?", a: ["/", "\\", "*"], c: 0 },
            { q: "HTML5 versiyasi qachon standart qilib qabul qilingan?", a: ["2010", "2014", "2018"], c: 1 },
            { q: "Bo'sh teg (yopilmaydigan) qaysi?", a: ["<div>", "<img>", "<p>"], c: 1 },
            { q: "Kommentariya (izoh) qanday yoziladi?", a: ["// izoh", "/* izoh */", "<!-- izoh -->"], c: 2 },
            { q: "Hujjatning meta-ma'lumotlari qayerda bo'ladi?", a: ["<head>", "<body>", "<html>"], c: 0 },
            { q: "HTML bu dasturlash tilimi?", a: ["Ha", "Yo'q", "Faqat murakkab qismi"], c: 1 }
        ]
    },
    {
        level: 2, // Matn formatlash
        questions: [
            { q: "Matnni qalin (bold) qilish tegi?", a: ["<bold>", "<strong>", "<big>"], c: 1 },
            { q: "Matnni kursiv (italic) qilish tegi?", a: ["<i>", "<italic>", "<it>"], c: 0 },
            { q: "Pastki indeks (H2O) qaysi teg?", a: ["<sup>", "<sub>", "<down>"], c: 1 },
            { q: "Yuqori indeks (X2) qaysi teg?", a: ["<sup>", "<sub>", "<up>"], c: 0 },
            { q: "O'chirilgan (ustidan chizilgan) matn tegi?", a: ["<del>", "<remove>", "<strike>"], c: 0 },
            { q: "Belgilangan (sariq rangda) matn tegi?", a: ["<yellow>", "<mark>", "<highlight>"], c: 1 },
            { q: "Matn ostiga chizish tegi?", a: ["<ins>", "<u>", "Ikkala javob ham to'g'ri"], c: 2 },
            { q: "Kichikroq matn yaratish tegi?", a: ["<small>", "<min>", "<little>"], c: 0 },
            { q: "Muhim matn tegi qaysi?", a: ["<b>", "<strong>", "<p>"], c: 1 },
            { q: "Matnni o'ngdan chapga yo'naltirish atributi?", a: ["direction", "dir", "lang"], c: 1 },
            { q: "Satr ichidagi matnni ajratish tegi?", a: ["<div>", "<span>", "<section>"], c: 1 },
            { q: "Matnni formatlanmagan holda chiqarish tegi?", a: ["<code>", "<pre>", "<text>"], c: 1 },
            { q: "Iqtibos (quote) keltirish tegi?", a: ["<q>", "<blockquote>", "Ikkalasi ham"], c: 2 },
            { q: "Qisqartma (abbr) uchun teg?", a: ["<abr>", "<abbr>", "<acronym>"], c: 1 },
            { q: "Matnni o'rtaga tekislash uchun qaysi eski teg bor?", a: ["<center>", "<middle>", "<align>"], c: 0 }
        ]
    },
    {
        level: 3, // Havolalar va Rasmlar
        questions: [
            { q: "Havola (link) yaratish tegi?", a: ["<link>", "<a>", "<href>"], c: 1 },
            { q: "Havola manzili qaysi atributda yoziladi?", a: ["link", "src", "href"], c: 2 },
            { q: "Havolani yangi oynada ochish?", a: ["target='_blank'", "target='_new'", "open='new'"], c: 0 },
            { q: "Rasm qo'shish tegi?", a: ["<picture>", "<image>", "<img>"], c: 2 },
            { q: "Rasm manzili atributi?", a: ["url", "src", "link"], c: 1 },
            { q: "Rasm yuklanmasa chiqadigan matn?", a: ["alt", "title", "text"], c: 0 },
            { q: "Rasm balandligi atributi?", a: ["height", "width", "size"], c: 0 },
            { q: "Elektron pochtaga havola?", a: ["mailto:test@mail.ru", "mail:test@mail.ru", "send:test@mail.ru"], c: 0 },
            { q: "Sahifa ichidagi ma'lum joyga sakrash uchun nima ishlatiladi?", a: ["class", "id", "name"], c: 1 },
            { q: "Rasm xaritasi yaratish tegi?", a: ["<map>", "<area>", "<image-map>"], c: 0 },
            { q: "Favicon qayerda belgilanadi?", a: ["<body>", "<footer>", "<head>"], c: 2 },
            { q: "Havolani yuklab olish rejimiga o'tkazish?", a: ["download", "save", "get"], c: 0 },
            { q: "Rasm kengligi uchun qaysi birlik ishlatiladi?", a: ["faqat px", "faqat %", "px, %, rem va h.k."], c: 2 },
            { q: "Sayt ichidagi ichki sahifaga havola qanday bo'ladi?", a: ["index.html", "https://site.uz", "www.site.uz"], c: 0 },
            { q: "Tugma shaklidagi havola yaratish mumkinmi?", a: ["Ha", "Yo'q", "Faqat JS bilan"], c: 0 }
        ]
    },
    {
        level: 4, // Ro'yxatlar va Jadvallar
        questions: [
            { q: "Tartiblanmagan (nuqtali) ro'yxat?", a: ["<ol>", "<ul>", "<li>"], c: 1 },
            { q: "Tartiblangan (raqamli) ro'yxat?", a: ["<ol>", "<ul>", "<li>"], c: 0 },
            { q: "Ro'yxat elementi tegi?", a: ["<list>", "<item>", "<li>"], c: 2 },
            { q: "Jadval yaratish tegi?", a: ["<grid>", "<table>", "<tab>"], c: 1 },
            { q: "Jadval qatori tegi?", a: ["<th>", "<td>", "<tr>"], c: 2 },
            { q: "Jadval sarlavha katagi?", a: ["<th>", "<td>", "<tr>"], c: 0 },
            { q: "Jadval ma'lumot katagi?", a: ["<th>", "<td>", "<tr>"], c: 1 },
            { q: "Ustunlarni birlashtirish atributi?", a: ["rowspan", "colspan", "merge"], c: 1 },
            { q: "Qatorlarni birlashtirish atributi?", a: ["rowspan", "colspan", "merge"], c: 0 },
            { q: "Jadval sarlavhasi (caption) tegi?", a: ["<head>", "<title>", "<caption>"], c: 2 },
            { q: "Ta'riflar ro'yxati tegi?", a: ["<dl>", "<dt>", "<dd>"], c: 0 },
            { q: "Jadvalning yuqori qismini guruhlash?", a: ["<thead>", "<tbody>", "<tfoot>"], c: 0 },
            { q: "Ro'yxat raqamini o'zgartirish (masalan: A, B, C)?", a: ["list-style", "type", "start"], c: 1 },
            { q: "Ro'yxatni teskari tartibda raqamlash?", a: ["reverse", "reversed", "back"], c: 1 },
            { q: "Jadval kataklari orasidagi masofa atributi?", a: ["spacing", "cellspacing", "padding"], c: 1 }
        ]
    },
    {
        level: 5, // Formalar va Inputlar
        questions: [
            { q: "Forma yaratish tegi?", a: ["<form>", "<input>", "<action>"], c: 0 },
            { q: "Matn kiritish maydoni?", a: ["<input type='text'>", "<input type='string'>", "<text>"], c: 0 },
            { q: "Parol kiritish maydoni?", a: ["<input type='hidden'>", "<input type='password'>", "<pass>"], c: 1 },
            { q: "Ma'lumotni jo'natish tugmasi?", a: ["<button>", "<input type='submit'>", "Ikkalasi ham"], c: 2 },
            { q: "Bir nechta variantdan birini tanlash (aylana)?", a: ["checkbox", "radio", "select"], c: 1 },
            { q: "Bir nechta variantni tanlash (kvadrat)?", a: ["checkbox", "radio", "multiple"], c: 0 },
            { q: "Pastga tushuvchi ro'yxat tegi?", a: ["<list>", "<select>", "<dropdown>"], c: 1 },
            { q: "Ko'p qatorli matn kiritish?", a: ["<input type='textarea'>", "<textarea>", "<text>"], c: 1 },
            { q: "Input ichidagi yordamchi matn?", a: ["value", "hint", "placeholder"], c: 2 },
            { q: "Inputni to'ldirish majburiy qilish?", a: ["required", "needed", "must"], c: 0 },
            { q: "Forma ma'lumotlari qayerga yuborilishi qaysi atributda?", a: ["method", "action", "target"], c: 1 },
            { q: "Ma'lumot yuborishning xavfsiz usuli?", a: ["GET", "POST", "SEND"], c: 1 },
            { q: "Fayl yuklash uchun qaysi tur ishlatiladi?", a: ["type='file'", "type='upload'", "type='doc'"], c: 0 },
            { q: "Inputni o'qishga ruxsat berish (lekin o'zgartirib bo'lmaslik)?", a: ["disabled", "readonly", "static"], c: 1 },
            { q: "Raqam kiritish maydoni?", a: ["type='number'", "type='digit'", "type='int'"], c: 0 }
        ]
    },
    {
        level: 6, // Semantik HTML
        questions: [
            { q: "Veb-saytning yuqori qismi tegi?", a: ["<top>", "<header>", "<head>"], c: 1 },
            { q: "Navigatsiya havolalari tegi?", a: ["<nav>", "<menu>", "<links>"], c: 0 },
            { q: "Asosiy kontent tegi?", a: ["<section>", "<main>", "<article>"], c: 1 },
            { q: "Mustaqil maqola tegi?", a: ["<article>", "<section>", "<div>"], c: 0 },
            { q: "Yon panel tegi?", a: ["<side>", "<aside>", "<sidebar>"], c: 1 },
            { q: "Veb-saytning eng pastki qismi?", a: ["<bottom>", "<footer>", "<end>"], c: 1 },
            { q: "Mantiqiy bo'limlarni ajratish tegi?", a: ["<section>", "<div>", "<span>"], c: 0 },
            { q: "Vaqt va sanani belgilash tegi?", a: ["<date>", "<time>", "<clock>"], c: 1 },
            { q: "Rasm va uning izohini guruhlash?", a: ["<figure>", "<image-box>", "<picture>"], c: 0 },
            { q: "Figure uchun sarlavha/izoh?", a: ["<description>", "<caption>", "<figcaption>"], c: 2 },
            { q: "O'z-o'zidan ochiladigan ma'lumotlar bloki?", a: ["<details>", "<summary>", "Ikkalasi birga"], c: 2 },
            { q: "Details ichidagi doimiy ko'rinib turadigan sarlavha?", a: ["<summary>", "<header>", "<label>"], c: 0 },
            { q: "HTML5 nima uchun semantik teglarni kiritgan?", a: ["Dizayn uchun", "SEO va tushunarlilik uchun", "Tezlik uchun"], c: 1 },
            { q: "Manzil ma'lumotlari uchun teg?", a: ["<address>", "<contact>", "<map>"], c: 0 },
            { q: "Muloqot oynasi tegi?", a: ["<modal>", "<dialog>", "<window>"], c: 1 }
        ]
    },
    {
        level: 7, // Multimedia
        questions: [
            { q: "Video qo'shish tegi?", a: ["<media>", "<video>", "<movie>"], c: 1 },
            { q: "Audio qo'shish tegi?", a: ["<sound>", "<audio>", "<music>"], c: 1 },
            { q: "Media boshqaruv tugmalarini ko'rsatish?", a: ["buttons", "controls", "play"], c: 1 },
            { q: "Video avtomatik qo'yilishi?", a: ["autoplay", "start", "auto"], c: 0 },
            { q: "Audio/Video fayl manbasi tegi?", a: ["<source>", "<src>", "<link>"], c: 0 },
            { q: "Media to'xtovsiz aylanishi (loop)?", a: ["repeat", "loop", "infinite"], c: 1 },
            { q: "Boshqa saytni sahifa ichida ko'rsatish?", a: ["<frame>", "<iframe>", "<embed>"], c: 1 },
            { q: "Canvas (chizish) uchun teg?", a: ["<draw>", "<canvas>", "<paint>"], c: 1 },
            { q: "SVG qisqartmasi nima?", a: ["Scalable Vector Graphics", "Simple Video Game", "Static Visual Graphic"], c: 0 },
            { q: "Video yuklanguncha ko'rinib turadigan rasm?", a: ["preview", "poster", "thumb"], c: 1 },
            { q: "Ovozni o'chirib qo'yish atributi?", a: ["silent", "muted", "no-audio"], c: 1 },
            { q: "Plug-inlar (masalan, Flash) qo'shish tegi?", a: ["<object>", "<embed>", "Ikkalasi ham"], c: 2 },
            { q: "Video o'lchamini o'zgartirish atributlari?", a: ["width/height", "size", "scale"], c: 0 },
            { q: "Veb-sahifada dinamik chizmalar yaratish uchun?", a: ["<canvas>", "<img>", "<svg>"], c: 0 },
            { q: "Audio formati qaysi biri HTML5 da qo'llab-quvvatlanadi?", a: ["mp3", "wav", "Hammasi"], c: 2 }
        ]
    },
    {
        level: 8, // Meta teglar va SEO
        questions: [
            { q: "Belgilar kodirovkasini belgilash?", a: ["<meta charset='UTF-8'>", "<meta lang='uz'>", "<meta encode>"], c: 0 },
            { q: "Sayt tavsifi (description) qaysi tegdagi?", a: ["meta", "title", "link"], c: 0 },
            { q: "Qidiruv tizimlari uchun kalit so'zlar?", a: ["keywords", "tags", "search"], c: 0 },
            { q: "Sayt muallifini ko'rsatish?", a: ["author", "creator", "admin"], c: 0 },
            { q: "Mobil qurilmalar uchun moslashuvchanlik (viewport)?", a: ["<meta name='viewport'...>", "<meta resizable>", "<meta mobile>"], c: 0 },
            { q: "Sahifani har 30 sekundda yangilash?", a: ["refresh", "reload", "update"], c: 0 },
            { q: "CSS faylini ulash tegi?", a: ["<style>", "<link>", "<css>"], c: 1 },
            { q: "Brauzer ikonkasini ulash?", a: ["rel='icon'", "rel='image'", "rel='logo'"], c: 0 },
            { q: "Qidiruv botlariga sahifani indekslashni taqiqlash?", a: ["noindex", "nofollow", "Ikkalasi"], c: 2 },
            { q: "Meta teglar qayerda yoziladi?", a: ["<body>", "<head>", "<footer>"], c: 1 },
            { q: "Tilni belgilash atributi?", a: ["<html lang='uz'>", "<meta language>", "<body lang>"], c: 0 },
            { q: "Meta teglar foydalanuvchiga ko'rinadimi?", a: ["Ha", "Yo'q", "Faqat sarlavha"], c: 1 },
            { q: "Ijtimoiy tarmoqlar uchun meta ma'lumotlar (Open Graph) qanday boshlanadi?", a: ["og:", "social:", "meta:"], c: 0 },
            { q: "Canonical havolasi nima uchun?", a: ["Havola rangini o'zgartirish", "Dublikat sahifalarni oldini olish", "Tezlikni oshirish"], c: 1 },
            { q: "Veb-ilova nomini ko'rsatish?", a: ["application-name", "site-name", "app-title"], c: 0 }
        ]
    },
    {
        level: 9, // HTML Murakkab elementlar
        questions: [
            { q: "Progress bar yaratish?", a: ["<progress>", "<loading>", "<bar>"], c: 0 },
            { q: "Qiymatni o'lchash (masalan, disk bandligi)?", a: ["<measure>", "<meter>", "<scale>"], c: 1 },
            { q: "Matnni tushuntirish (ruby annotation)?", a: ["<ruby>", "<rt>", "Ikkalasi"], c: 2 },
            { q: "Barcha havolalar uchun asosiy URL manzili?", a: ["<base>", "<url>", "<root>"], c: 0 },
            { q: "Input uchun oldindan tayyorlangan variantlar?", a: ["<datalist>", "<options>", "<select>"], c: 0 },
            { q: "Inline kod yozish tegi?", a: ["<code>", "<pre>", "<script>"], c: 0 },
            { q: "Klaviatura tugmasini ko'rsatish?", a: ["<key>", "<kbd>", "<button>"], c: 1 },
            { q: "Dastur natijasini ko'rsatish tegi?", a: ["<output>", "<result>", "<print>"], c: 0 },
            { q: "Matn yo'nalishini bekor qilish (BDI)?", a: ["<bdi>", "<bdo>", "<dir>"], c: 0 },
            { q: "WBR tegi nima qiladi?", a: ["Qatorni majburiy uzadi", "Mumkin bo'lgan uzilish joyini belgilaydi", "Matnni o'chiradi"], c: 1 },
            { q: "Xaritada kordinatalar bilan ishlash?", a: ["<area>", "<coord>", "<point>"], c: 0 },
            { q: "Data atributlari qanday boshlanadi?", a: ["data-*", "custom-*", "attr-*"], c: 0 },
            { q: "Hujjatning qismlari orasidagi gorizontal chiziq?", a: ["<br>", "<line>", "<hr>"], c: 2 },
            { q: "MathML nima uchun ishlatiladi?", a: ["Matematik formulalar", "Xaritalar", "Grafiklar"], c: 0 },
            { q: "SVG ichida aylana chizish?", a: ["<circle>", "<round>", "<ellipse>"], c: 0 }
        ]
    },
    {
        level: 10, // Global Atributlar va Standartlar
        questions: [
            { q: "Elementga noyob nom berish?", a: ["class", "id", "name"], c: 1 },
            { q: "Guruhlash uchun ishlatiladigan atribut?", a: ["class", "id", "group"], c: 0 },
            { q: "Elementni tahrirlash imkonini berish?", a: ["editable", "contenteditable", "modify"], c: 1 },
            { q: "Element ustiga borganda chiqadigan matn?", a: ["alt", "title", "hint"], c: 1 },
            { q: "Elementni yashirib qo'yish atributi?", a: ["invisible", "hidden", "none"], c: 1 },
            { q: "Tab tugmasi bilan o'tish tartibi?", a: ["index", "tabindex", "order"], c: 1 },
            { q: "Imlo xatosini tekshirish atributi?", a: ["spellcheck", "grammar", "check"], c: 0 },
            { q: "Drag and Drop imkoniyati atributi?", a: ["drag", "draggable", "drop"], c: 1 },
            { q: "Elementga qo'shimcha ma'lumot saqlash?", a: ["data-*", "value", "id"], c: 0 },
            { q: "W3C nima?", a: ["Brauzer nomi", "Veb standartlar konsorsiumi", "Dasturlash tili"], c: 1 },
            { q: "HTML validatsiya nima uchun kerak?", a: ["Tezlik", "Xatolarni topish va standartga muvofiqlik", "Dizayn"], c: 1 },
            { q: "Qaysi teg HTML5 da o'chirilgan?", a: ["<font>", "<header>", "<nav>"], c: 0 },
            { q: "Inline elementni toping?", a: ["<div>", "<span>", "<p>"], c: 1 },
            { q: "Block elementni toping?", a: ["<a>", "<b>", "<div>"], c: 2 },
            { q: "HTML codex tizimining maqsadi?", a: ["O'yin", "O'rganish", "Ikkala javob ham to'g'ri"], c: 2 }
        ]
    }
];

// Motivatsiyalar
const motivations = [
    "AJOYIB! Siz haqiqiy kod ustasisiz!",
    "DAHSHAT! Keyingi daraja sizni kutmoqda!",
    "SIZ TO'XTAB QOLMAYAPSIZ! Shunday davom eting!",
    "HTML OLAMI sizga bo'ysunmoqda!",
    "MUKAMMAL NATIJA! Siz bilan faxrlanamiz!",
    "BRAVO! Sizda katta potensial bor!",
    "SINTAKSIS MASTER! Keyingi bosqich ochiq!"
];

// O'yin holati
let currentLevelIndex = 0;
let currentQuestionIndex = 0;
let score = 0;
let unlockedLevels = parseInt(localStorage.getItem('unlockedLevels')) || 1;

// Splash Screen loading
window.onload = () => {
    setTimeout(() => {
        document.getElementById('splash').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('splash').classList.add('hidden');
            showLevelMenu();
        }, 500);
    }, 4000);
};

function showLevelMenu() {
    const menu = document.getElementById('level-menu');
    const grid = document.getElementById('levels-grid');
    menu.classList.remove('hidden');
    document.getElementById('quiz-area').classList.add('hidden');
    document.getElementById('result-screen').classList.add('hidden');
    
    grid.innerHTML = '';
    for (let i = 1; i <= 10; i++) {
        const btn = document.createElement('button');
        const isLocked = i > unlockedLevels;
        btn.className = `lvl-btn ${isLocked ? 'locked' : ''}`;
        btn.innerHTML = isLocked ? `LOCKED` : `LEVEL ${i}`;
        btn.onclick = () => { if (!isLocked) startLevel(i - 1); };
        grid.appendChild(btn);
    }
}

function startLevel(idx) {
    currentLevelIndex = idx;
    currentQuestionIndex = 0;
    score = 0;
    document.getElementById('level-menu').classList.add('hidden');
    document.getElementById('quiz-area').classList.remove('hidden');
    loadQuestion();
}

function loadQuestion() {
    const data = quizData[currentLevelIndex].questions[currentQuestionIndex];
    document.getElementById('level-title').innerText = `Level: ${currentLevelIndex + 1}`;
    document.getElementById('progress-text').innerText = `Savol: ${currentQuestionIndex + 1}/15`;
    document.getElementById('bar-fill').style.width = `${((currentQuestionIndex + 1) / 15) * 100}%`;
    document.getElementById('question-text').innerText = data.q;

    const box = document.getElementById('options-box');
    box.innerHTML = '';
    data.a.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt;
        btn.onclick = () => handleAnswer(i);
        box.appendChild(btn);
    });
}

function handleAnswer(selected) {
    if (selected === quizData[currentLevelIndex].questions[currentQuestionIndex].c) {
        score++;
    }
    
    currentQuestionIndex++;
    if (currentQuestionIndex < 15) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    document.getElementById('quiz-area').classList.add('hidden');
    const res = document.getElementById('result-screen');
    res.classList.remove('hidden');

    const percent = Math.round((score / 15) * 100);
    document.getElementById('final-score').innerText = percent;
    
    const title = document.getElementById('result-title');
    const mot = document.getElementById('motivation-text');
    const btns = document.getElementById('result-buttons');
    btns.innerHTML = '';

    if (percent >= 80) {
        title.innerText = "DARAJA YAKUNLANDI!";
        title.style.color = "#4efc4e";
        mot.innerText = motivations[Math.floor(Math.random() * motivations.length)];
        
        if (currentLevelIndex + 1 === unlockedLevels && unlockedLevels < 10) {
            unlockedLevels++;
            localStorage.setItem('unlockedLevels', unlockedLevels);
        }

        btns.innerHTML = `<button class="option-btn" onclick="showLevelMenu()">MENYUGA QAYTISH</button>`;
        if(currentLevelIndex < 9) {
            btns.innerHTML += `<button class="option-btn" onclick="startLevel(${currentLevelIndex + 1})">KEYINGI LEVEL</button>`;
        }
    } else {
        title.innerText = "NATIJA YETARLI EMAS";
        title.style.color = "#ff4e4e";
        mot.innerText = "Sizga kamida 80% natija kerak. Yana bir bor urinib ko'ring!";
        btns.innerHTML = `<button class="option-btn" onclick="startLevel(${currentLevelIndex})">QAYTADAN BOSHLASH</button>`;
        btns.innerHTML += `<button class="option-btn" onclick="showLevelMenu()">MENYUGA QAYTISH</button>`;
    }
}