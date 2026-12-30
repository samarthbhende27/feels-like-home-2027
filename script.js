
/* CEO MADAM — CORE WEBSITE */

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* AMBIENT ANIMATIONS */

if (!reducedMotion) {

    const particles =
        document.getElementById("goldParticles");

    const leaves =
        document.getElementById("floatingLeaves");

    for (let i = 0; i < 45; i++) {

        const particle = document.createElement("div");

        particle.className = "gold-particle";

        const size = Math.random() * 3 + 2;

        particle.style.width = size + "px";
        particle.style.height = size + "px";
        particle.style.left = Math.random() * 100 + "%";

        particle.style.animationDuration =
            Math.random() * 15 + 10 + "s";

        particle.style.animationDelay =
            -Math.random() * 25 + "s";

        particles.appendChild(particle);
    }

    const leafTypes = ["🌿", "🍃", "🍂"];

    for (let i = 0; i < 14; i++) {

        const leaf = document.createElement("div");

        leaf.className = "floating-leaf";

        leaf.textContent =
            leafTypes[Math.floor(Math.random() * 3)];

        leaf.style.left = Math.random() * 100 + "%";

        leaf.style.fontSize =
            Math.random() * 15 + 15 + "px";

        leaf.style.animationDuration =
            Math.random() * 15 + 14 + "s";

        leaf.style.animationDelay =
            -Math.random() * 29 + "s";

        leaves.appendChild(leaf);
    }
}


/* PAGE NAVIGATION */

let transitioning = false;

function changePage(id) {

    if (transitioning) return;

    const target = document.getElementById(id);

    if (!target) {
        console.error("Page not found:", id);
        return;
    }

    transitioning = true;

    const transition =
        document.getElementById("transition");

    transition.classList.add("visible");

    setTimeout(() => {

        document.querySelectorAll(".page")
            .forEach(page => {
                page.classList.remove("active");
            });

        target.classList.add("active");

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant"
        });

        transition.classList.remove("visible");

        transitioning = false;

    }, reducedMotion ? 0 : 500);
}


/* FRIENDSHIP MEMORIES */

const memories = [

    `Annii, there is something beautiful about
    knowing someone since childhood.
    We've grown and changed in so many ways,
    yet our friendship still carries
    that familiar warmth. 🌱`,

    `Annii and Shmya.
    Two supposedly mature individuals who
    somehow manage to fight like monkeys.
    Even our ridiculous arguments have become
    part of our funny little story. 🐒`,

    `From random gossip to serious conversations
    about life, there is something comforting
    about being able to talk without having
    to rehearse every word.
    Thank you for those conversations, Annii. ☕`,

    `We've grown into people with our own dreams,
    worries and ambitions. I hope we continue
    encouraging each other and celebrating
    the little milestones along the way. 🌻`

];


/* APPRECIATION MESSAGES */

const appreciation = [

    `Annii, thank you for being supportive.
    Having a friend who listens and encourages
    you can make difficult days feel a little lighter.
    I genuinely appreciate that about you. 🤝`,

    `Not every thought is easy to explain.
    Sometimes, simply having someone willing
    to understand makes all the difference.
    Thank you for being that kind of friend. 🌷`,

    `One of my favourite things about our friendship
    is that we can be serious one moment
    and completely ridiculous the next.
    There's something wonderful about
    that kind of comfort. 🦋`,

    `Whether we're discussing our future plans
    or figuring out life one day at a time,
    I appreciate the way we encourage each other
    to keep growing and believing in ourselves. 🌈`,

    `The gossip, the teasing, the unnecessary drama
    and those completely pointless arguments.
    Annii and Shmya could probably write an entire
    comedy series about their conversations. 😂`,

    `Of all the things life has changed over the years,
    I'm grateful that our paths crossed in childhood.
    Annii, thank you for being a wonderful part
    of my story.
    Your friendship truly means a lot to me. 💚`

];


/* REUSABLE DISCOVERY CARDS */

function setupCards(config) {

    const discovered = new Set();

    const message =
        document.getElementById(config.message);

    const progress =
        document.getElementById(config.progress);

    const count =
        document.getElementById(config.count);

    const next =
        document.getElementById(config.next);

    document.querySelectorAll(config.selector)
        .forEach(card => {

            card.addEventListener("click", () => {

                const index =
                    Number(card.dataset[config.data]);

                discovered.add(index);

                card.classList.add("discovered");

                card.querySelector("small").textContent =
                    "Discovered ✓";

                message.classList.remove(
                    "message-animation"
                );

                message.textContent =
                    config.messages[index];

                void message.offsetWidth;

                message.classList.add(
                    "message-animation"
                );

                progress.style.width =
                    discovered.size /
                    config.messages.length * 100 + "%";

                count.textContent =
                    discovered.size + " of " +
                    config.messages.length + " " +
                    config.label + " discovered";

                next.disabled =
                    discovered.size !== config.messages.length;

            });

        });
}

setupCards({
    selector: ".memory-card",
    data: "memory",
    messages: memories,
    message: "memoryMessage",
    progress: "memoryProgress",
    count: "memoryCount",
    next: "friendshipNext",
    label: "memories"
});

setupCards({
    selector: ".appreciation-card",
    data: "card",
    messages: appreciation,
    message: "appreciationMessage",
    progress: "appreciationProgress",
    count: "appreciationCount",
    next: "appreciationNext",
    label: "little things"
});


/* NAVIGATION BUTTONS */

const navigation = {

    enterBtn: "friendshipPage",

    friendshipNext: "appreciationPage",

    friendshipBack: "welcome",

    appreciationNext: "gameEntrance",

    appreciationBack: "friendshipPage",

    gameBack: "appreciationPage",

    victoryNext: "letterPage",

    letterBack: "gameVictory"

};

Object.entries(navigation)
    .forEach(([buttonId, pageId]) => {

        document.getElementById(buttonId)
            .addEventListener("click", () => {

                changePage(pageId);

            });

    });
