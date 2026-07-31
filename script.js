/*=========================================
        PART 3A-1
 LOADER • MUSIC • SCROLL REVEAL
=========================================*/

const loader = document.getElementById("loader");
const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");

/* =========================
        LOADER
========================= */

window.addEventListener("load", () => {

setTimeout(() => {

loader.classList.add("hide");

},2500);

});

/* =========================
      AUTOPLAY MUSIC
========================= */

let musicPlaying = false;

function playMusic(){

music.play();

musicPlaying = true;

musicButton.innerHTML="🔊";

}

document.body.addEventListener("click",()=>{

if(!musicPlaying){

playMusic();

}

},{once:true});

/* =========================
      MUSIC BUTTON
========================= */

musicButton.addEventListener("click",()=>{

if(music.paused){

music.play();

musicButton.innerHTML="🔊";

}else{

music.pause();

musicButton.innerHTML="🎵";

}

});

/* =========================
      SCROLL REVEAL
========================= */

const observer = new IntersectionObserver(

(entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},

{

threshold:.2

}

);

document.querySelectorAll("section,.card,.letter").forEach((item)=>{

item.classList.add("fade-up");

observer.observe(item);

});

/* =========================
      BUTTON RIPPLE
========================= */

document.querySelectorAll("button").forEach(button=>{

button.addEventListener("click",(e)=>{

const ripple=document.createElement("span");

const rect=button.getBoundingClientRect();

const size=Math.max(rect.width,rect.height);

ripple.style.width=size+"px";

ripple.style.height=size+"px";

ripple.style.left=e.clientX-rect.left-size/2+"px";

ripple.style.top=e.clientY-rect.top-size/2+"px";

ripple.className="ripple";

button.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},700);

});

});

/* =========================
      SMOOTH SCROLL
========================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});

/* =========================
      PAGE TITLE EFFECT
========================= */

let visible=true;

setInterval(()=>{

document.title=visible?

"❤️ Happy Girlfriend's Day ❤️":

"💖 I Love You Shana 💖";

visible=!visible;

},3000);
/*=========================================
        PART 3A-2
 TYPEWRITER • LOVE LETTER • OPEN BUTTON
=========================================*/

const typing = document.getElementById("typing");
const openButton = document.getElementById("openLetter");
const letterSection = document.getElementById("letterSection");

const loveLetter = `Happy Girlfriend's Day, My Love ❤️

Every day with you, even from miles away, has become one of the most beautiful parts of my life.

You make ordinary moments feel special, and somehow you make my heart smile even when we're far apart.

Thank you for being patient with me.
Thank you for making me laugh.
Thank you for staying.

If I had to choose again...
I would still choose you.

Today.
Tomorrow.
And every day after that.

No matter how many oceans separate us,
my heart will always find its way back to you.

I love you more than words could ever explain.

Forever yours. ❤️`;

let index = 0;
let startedTyping = false;

function typeLetter() {

    if (index < loveLetter.length) {

        typing.textContent += loveLetter.charAt(index);

        index++;

        setTimeout(typeLetter, 35);

    }

}

openButton.addEventListener("click", () => {

    letterSection.scrollIntoView({

        behavior: "smooth"

    });

    if (!startedTyping) {

        startedTyping = true;

        typing.textContent = "";

        typeLetter();

    }

});

/* =========================
      GLOWING TITLE
========================= */

const heroTitle = document.querySelector(".hero h1");

setInterval(() => {

    heroTitle.classList.toggle("gradient-text");

}, 3500);

/* =========================
      HEARTBEAT EFFECT
========================= */

setInterval(() => {

    heroTitle.classList.add("pulse");

    setTimeout(() => {

        heroTitle.classList.remove("pulse");

    }, 900);

}, 4500);

/* =========================
      BUTTON TEXT EFFECT
========================= */

const buttonTexts = [

"Open My Heart ❤️",

"For You 💌",

"Just One Click ✨",

"A Little Surprise 🌸"

];

let buttonIndex = 0;

setInterval(() => {

    buttonIndex++;

    if (buttonIndex >= buttonTexts.length) {

        buttonIndex = 0;

    }

    openButton.textContent = buttonTexts[buttonIndex];

}, 4000);

/* =========================
      FLOATING MESSAGE
========================= */

function floatingMessage(text) {

    const div = document.createElement("div");

    div.className = "heart";

    div.textContent = text;

    div.style.left = Math.random() * window.innerWidth + "px";

    div.style.bottom = "0px";

    document.body.appendChild(div);

    setTimeout(() => {

        div.remove();

    }, 4000);

}

setInterval(() => {

    const messages = [

        "❤️",

        "I Love You",

        "Forever",

        "Always",

        "My Love",

        "Shana ❤️"

    ];

    floatingMessage(

        messages[Math.floor(Math.random() * messages.length)]

    );

}, 3500);
/*=========================================
        PART 3A-3
   SCROLL EFFECTS • PARALLAX • INTERACTIONS
=========================================*/

/* ---------- PARALLAX HERO ---------- */

const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    const scroll = window.pageYOffset;

    hero.style.transform =
        `translateY(${scroll * 0.15}px)`;

});

/* ---------- ACTIVE SECTION ---------- */

const sections = document.querySelectorAll("section");

const sectionObserver = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.classList.add("show");

}

});

},

{

threshold:.25

}

);

sections.forEach(section=>{

sectionObserver.observe(section);

});

/* ---------- HERO TILT ---------- */

const glass = document.querySelector(".glass");

glass.addEventListener("mousemove",(e)=>{

const rect = glass.getBoundingClientRect();

const x = e.clientX - rect.left;

const y = e.clientY - rect.top;

const rotateY = (x - rect.width/2) / 30;

const rotateX = (rect.height/2 - y) / 30;

glass.style.transform =
`perspective(1000px)
 rotateX(${rotateX}deg)
 rotateY(${rotateY}deg)
 scale(1.02)`;

});

glass.addEventListener("mouseleave",()=>{

glass.style.transform =
"perspective(1000px) rotateX(0) rotateY(0) scale(1)";

});

/* ---------- CARD HOVER ---------- */

document.querySelectorAll(".card").forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform =
"translateY(-12px) scale(1.03)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform =
"translateY(0) scale(1)";

});

});

/* ---------- RANDOM QUOTES ---------- */

const intro = document.querySelector(".intro");

const quotes = [

"Every click hides another little piece of my heart. ❤️",

"Some distances are measured in miles. Ours is measured in love. 🌍",

"I built this just to see you smile. 🌸",

"Every line of code carries a piece of my love. 💖"

];

let quoteIndex = 0;

setInterval(()=>{

quoteIndex++;

if(quoteIndex >= quotes.length){

quoteIndex = 0;

}

intro.style.opacity = 0;

setTimeout(()=>{

intro.textContent = quotes[quoteIndex];

intro.style.opacity = 1;

},500);

},8000);

/* ---------- HEART CLICK ---------- */

document.addEventListener("click",(e)=>{

const heart = document.createElement("div");

heart.className = "heart";

heart.innerHTML = "❤️";

heart.style.left = e.clientX + "px";

heart.style.top = e.clientY + "px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},3500);

});

/* ---------- HERO GLOW ---------- */

setInterval(()=>{

hero.classList.toggle("pulse");

},5000);

/* ---------- CLOCK ---------- */

function updateGreeting(){

const hour = new Date().getHours();

const small = document.querySelector(".small");

if(hour < 12){

small.textContent = "Good Morning, My Love ☀️";

}else if(hour < 18){

small.textContent = "Good Afternoon, Beautiful 🌸";

}else{

small.textContent = "Good Evening, My Princess 🌙";

}

}

updateGreeting();

/* ---------- END MESSAGE ---------- */

console.log(
"%cMade with ❤️ for Shana",
"font-size:20px;color:pink;font-weight:bold;"
);
/*=========================================
        PART 3B-1
      FALLING PETAL ENGINE
=========================================*/

const petalContainer = document.getElementById("petals");

/* Create one petal */
function createPetal() {

    const petal = document.createElement("div");

    petal.classList.add("petal");

    /* Random Size */

    const sizes = ["small","medium","large"];

    petal.classList.add(
        sizes[Math.floor(Math.random()*sizes.length)]
    );

    /* Random Position */

    petal.style.left = Math.random()*100 + "%";

    /* Random Duration */

    const duration = 8 + Math.random()*8;

    petal.style.animationDuration = duration + "s";

    /* Random Delay */

    petal.style.animationDelay =
        Math.random()*2 + "s";

    /* Random Rotation */

    petal.style.transform =
        `rotate(${Math.random()*360}deg)`;

    /* Random Opacity */

    petal.style.opacity =
        (0.5 + Math.random()*0.5).toFixed(2);

    petalContainer.appendChild(petal);

    /* Remove after animation */

    setTimeout(()=>{

        petal.remove();

    }, duration * 1000);

}

/* Create petals continuously */

setInterval(()=>{

    createPetal();

},350);

/* Initial petals */

for(let i=0;i<20;i++){

    setTimeout(createPetal,i*150);

}

/* Extra petals while scrolling */

window.addEventListener("scroll",()=>{

    for(let i=0;i<3;i++){

        createPetal();

    }

});

/* Extra petals when clicking */

document.addEventListener("click",(e)=>{

    for(let i=0;i<8;i++){

        const petal = document.createElement("div");

        petal.className="petal medium";

        petal.style.left=e.clientX+"px";

        petal.style.top=e.clientY+"px";

        petal.style.position="fixed";

        petal.style.animationDuration=
            (3+Math.random()*2)+"s";

        petal.style.transform=
            `rotate(${Math.random()*360}deg)`;

        document.body.appendChild(petal);

        setTimeout(()=>{

            petal.remove();

        },5000);

    }

});

/* Slow down petals on mobile */

if(window.innerWidth<768){

    clearInterval();

}
/*=========================================
        PART 3B-2
 HEART CURSOR • SPARKLES • CURSOR GLOW
=========================================*/

/* ---------- CURSOR GLOW ---------- */

const cursor = document.createElement("div");
cursor.className = "cursor-glow";
document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

});

/* ---------- HEART TRAIL ---------- */

let lastHeart = 0;

document.addEventListener("mousemove", (e) => {

    const now = Date.now();

    if (now - lastHeart < 70) return;

    lastHeart = now;

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤";

    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";

    heart.style.fontSize =
        (12 + Math.random() * 16) + "px";

    heart.style.color =
        Math.random() > .5 ? "#ff69b4" : "#ffc0e8";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 3500);

});

/* ---------- MAGIC SPARKLES ---------- */

function createSparkle(x, y) {

    const sparkle = document.createElement("div");

    sparkle.className = "spark";

    sparkle.style.left = x + "px";
    sparkle.style.top = y + "px";

    sparkle.style.position = "fixed";

    document.body.appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 2500);

}

document.addEventListener("mousemove", (e) => {

    if (Math.random() < .35) {

        createSparkle(

            e.clientX + (Math.random() * 20 - 10),

            e.clientY + (Math.random() * 20 - 10)

        );

    }

});

/* ---------- HEART BURST ---------- */

function heartBurst(x, y) {

    for (let i = 0; i < 12; i++) {

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = "💖";

        heart.style.left = x + "px";
        heart.style.top = y + "px";

        heart.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        document.body.appendChild(heart);

        const angle = Math.random() * Math.PI * 2;
        const distance = 40 + Math.random() * 80;

        heart.animate([

            {
                transform: "translate(0,0) scale(.5)",
                opacity: 1
            },

            {
                transform:
                    `translate(
                    ${Math.cos(angle) * distance}px,
                    ${Math.sin(angle) * distance}px)
                    scale(1.4)`,

                opacity: 0
            }

        ], {

            duration: 1400,
            easing: "ease-out"

        });

        setTimeout(() => {

            heart.remove();

        }, 1500);

    }

}

/* ---------- DOUBLE CLICK ---------- */

document.addEventListener("dblclick", (e) => {

    heartBurst(e.clientX, e.clientY);

});

/* ---------- CURSOR SIZE ---------- */

document.querySelectorAll("button,.card").forEach(item => {

    item.addEventListener("mouseenter", () => {

        cursor.style.width = "55px";
        cursor.style.height = "55px";

    });

    item.addEventListener("mouseleave", () => {

        cursor.style.width = "28px";
        cursor.style.height = "28px";

    });

});

/* ---------- IDLE EFFECT ---------- */

let idleTimer;

document.addEventListener("mousemove", () => {

    cursor.style.opacity = "1";

    clearTimeout(idleTimer);

    idleTimer = setTimeout(() => {

        cursor.style.opacity = ".3";

    }, 1800);

});
