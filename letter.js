
(function () {

    "use strict";

    const letterPage =
        document.getElementById("letterPage");

    if (!letterPage) return;


    /* BUILD LETTER EXPERIENCE */

    letterPage.innerHTML = `

        <div class="letter-experience">

            <div class="letter-top-label">
                ✧ A FEW WORDS FROM MY HEART ✧
            </div>

            <h1 class="letter-heading">
                To My Dearest Annii, 💚
            </h1>

            <div class="letter-golden-line"></div>

            <div class="letter-controls">

                <button id="pauseLetter">
                    ⏸ Pause
                </button>

                <button id="skipLetter">
                    Read full letter
                </button>

            </div>

            <div id="typedLetter"></div>

            <div id="letterEnding" hidden>

                <div class="letter-closing-line"></div>

                <button id="revealPS"
                        class="primary-button">

                    Wait... There's a P.S. 🤭

                </button>

                <p id="letterPS" hidden>

                    P.S. Our future business plans deserve
                    serious discussions, but our gossip
                    sessions deserve equal priority.

                    Also, Samya officially demands
                    a banana championship rematch.
                    🐒🍌😂

                </p>

                <button id="letterNext"
                        class="primary-button" hidden>

                    One last surprise ✨

                </button>

            </div>

            <button id="letterBack"
                    class="quiet-button">

                ← Previous chapter

            </button>

        </div>

    `;


    /* TEMPORARY FINALE PAGE */

    if (!document.getElementById("grandFinale")) {

        const finale = document.createElement("section");

        finale.id = "grandFinale";
        finale.className = "page";

        finale.innerHTML = `

            <div class="chapter-container">

                <div class="eyebrow">
                    ✧ ONE MORE BEAUTIFUL CHAPTER ✧
                </div>

                <div class="welcome-symbol">✨</div>

                <h1>
                    Happy New Year,
                    <span>Annii!</span>
                </h1>

                <div class="gold-line"></div>

                <p class="chapter-intro">
                    Another year, more memories.
                </p>

                <button id="finaleBack"
                        class="quiet-button">

                    ← Previous chapter

                </button>

            </div>

        `;

        document.getElementById("transition")
            .before(finale);
    }


    /* COMPLETE APPROVED LETTER */

    const letter = [

        {
            text: `There is something truly beautiful about having a childhood friend who has known different versions of you, watched you grow and still allows you to be completely yourself.`
        },

        {
            text: `And I'm grateful to have a friend like you.`
        },

        {
            text: `Somewhere between our childhood, endless gossip, ridiculous arguments and serious conversations about life, we've created a friendship that I genuinely cherish. 🌿`
        },

        {
            text: `Sometimes, I wonder how we manage to discuss our future business plans so seriously and then, within minutes, start fighting like two completely immature monkeys. 🐒😂`
        },

        {
            text: `But perhaps that's one of my favourite things about us.`
        },

        {
            text: `We don't always have to be serious. We don't always have to agree. We can have different opinions, tease each other endlessly and still appreciate the friendship we share.`
        },

        {
            text: `Beyond all those funny moments, there's something I don't say often enough.`
        },

        {
            text: `Thank you for being supportive, Annii.`,
            className: "letter-highlight"
        },

        {
            text: `Thank you for listening to my thoughts, understanding my perspective and encouraging me when I'm figuring things out.`
        },

        {
            text: `Having someone with whom you can share your worries, happiness, ambitions and even the most random thoughts is something worth appreciating.`
        },

        {
            text: `And I hope you know that your dreams and happiness matter to me too. I'll always be happy to see you grow, achieve your goals and become the person you aspire to be. 🌻`
        },

        {
            text: `I genuinely enjoy our conversations about future business plans, sharing different ideas, exploring possibilities and imagining what our lives might look like someday.`
        },

        {
            text: `I hope that years from now, we'll look back at these conversations and be proud of how far we've come. Whatever paths we choose, I hope we continue encouraging each other and celebrating each other's achievements.`
        },

        {
            text: `And Annii, I genuinely hope to see you become a successful CEO Madam someday. 💚`,
            className: "letter-highlight"
        },

        {
            text: `From discussing business ideas to gossiping about absolutely unnecessary things, every conversation has its own little charm.`
        },

        {
            text: `And yes, our gossip department deserves an award for its extraordinary dedication. 😂`
        },

        {
            text: `As 2026 comes to an end, I find myself grateful for the people who made this year meaningful.`
        },

        {
            text: `You're certainly one of them.`,
            className: "letter-highlight"
        },

        {
            text: `As we enter 2027, I hope this year brings you countless reasons to smile, opportunities to grow and the courage to pursue everything you've been dreaming about.`
        },

        {
            text: `May your hard work turn into achievements, your worries become lighter and your happiness find its way into even the most ordinary days. 🍀`
        },

        {
            text: `May your ideas find opportunities, your ambitions find direction and your efforts bring you closer to the future you imagine for yourself.`
        },

        {
            text: `I hope you never underestimate your abilities or forget to appreciate how far you've come.`
        },

        {
            text: `And on the days when things don't go according to plan, remember that one difficult chapter doesn't define your entire story.`
        },

        {
            text: `Take your time. Keep growing. Keep believing in yourself.`,
            className: "letter-highlight"
        },

        {
            text: `And most importantly, never lose that wonderfully ridiculous side of yours. Otherwise, who am I supposed to fight with? 🤭`
        },

        {
            text: `Here's to another year of endless conversations, unnecessary arguments, exciting business ideas, mutual encouragement and memories that we'll someday look back on with laughter.`
        },

        {
            text: `Happy New Year, Annii! 💚✨`,
            className: "letter-new-year"
        },

        {
            text: `Thank you for being such a wonderful part of my journey from childhood to now.`
        },

        {
            text: `May 2027 be a beautiful chapter in your story, filled with happiness, peace, success and everything you've been working towards.`
        },

        {
            text: `With gratitude, warm wishes and unlimited monkey-level friendship,`
        },

        {
            text: `Your childhood partner in chaos,`,
            className: "letter-highlight"
        },

        {
            text: `Samya 💌`,
            className: "letter-signature"
        }

    ];


    /* TYPING SETTINGS */

    const typingSpeed = 80;

    const commaPause = 160;

    const sentencePause = 380;

    const paragraphPause = 850;

    const initialPause = 1200;


    /* ELEMENTS */

    const typedLetter =
        document.getElementById("typedLetter");

    const pauseButton =
        document.getElementById("pauseLetter");

    const skipButton =
        document.getElementById("skipLetter");

    const ending =
        document.getElementById("letterEnding");

    const revealPS =
        document.getElementById("revealPS");

    const ps =
        document.getElementById("letterPS");

    const nextButton =
        document.getElementById("letterNext");

    const controls =
        letterPage.querySelector(".letter-controls");


    /* STATE */

    let paragraphIndex = 0;

    let characterIndex = 0;

    let currentParagraph = null;

    let timer = null;

    let started = false;

    let paused = false;

    let finished = false;

    let active = false;


    /* SAFE EMOJI AND CHARACTER HANDLING */

    const segmenter =
        typeof Intl.Segmenter === "function"

        ? new Intl.Segmenter("en", {
            granularity: "grapheme"
        })

        : null;


    function splitCharacters(text) {

        if (segmenter) {

            return Array.from(
                segmenter.segment(text),
                item => item.segment
            );
        }

        return Array.from(text);
    }


    const paragraphs = letter.map(item => ({

        ...item,

        characters: splitCharacters(item.text)

    }));


    /* TIMER MANAGEMENT */

    function clearTypingTimer() {

        if (timer !== null) {

            clearTimeout(timer);

            timer = null;
        }
    }


    function scheduleTyping(delay) {

        clearTypingTimer();

        if (!active || paused || finished) return;

        timer = setTimeout(() => {

            timer = null;

            typeCharacter();

        }, delay);
    }


    /* AUTOMATIC SCROLLING */

    function followLetter() {

        if (!currentParagraph || !active) return;

        const rect =
            currentParagraph.getBoundingClientRect();

        const visibleLimit =
            window.innerHeight * .82;

        if (rect.bottom > visibleLimit) {

            window.scrollBy({

                top: rect.bottom - visibleLimit + 25,

                behavior: "instant"

            });
        }
    }


    /* CREATE PARAGRAPH */

    function createParagraph(item) {

        const paragraph =
            document.createElement("p");

        if (item.className) {

            paragraph.classList.add(item.className);
        }

        paragraph.classList.add("typing-active");

        typedLetter.appendChild(paragraph);

        return paragraph;
    }


    /* TYPEWRITER ENGINE */

    function typeCharacter() {

        if (!active || paused || finished) return;

        if (paragraphIndex >= paragraphs.length) {

            completeLetter();

            return;
        }

        const item = paragraphs[paragraphIndex];

        if (!currentParagraph) {

            currentParagraph = createParagraph(item);
        }

        if (characterIndex < item.characters.length) {

            const character =
                item.characters[characterIndex];

            currentParagraph.textContent += character;

            characterIndex++;

            followLetter();

            let delay = typingSpeed;

            if (character === ",") {

                delay = commaPause;

            } else if (
                character === "." ||
                character === "!" ||
                character === "?"
            ) {

                delay = sentencePause;
            }

            scheduleTyping(delay);

        } else {

            currentParagraph.classList.remove(
                "typing-active"
            );

            paragraphIndex++;

            characterIndex = 0;

            currentParagraph = null;

            scheduleTyping(paragraphPause);
        }
    }


    /* FINISH LETTER */

    function completeLetter() {

        clearTypingTimer();

        finished = true;

        paused = false;

        typedLetter.querySelectorAll(".typing-active")
            .forEach(paragraph => {

                paragraph.classList.remove(
                    "typing-active"
                );

            });

        controls.hidden = true;

        ending.hidden = false;

        if (active) {

            ending.scrollIntoView({

                behavior: reducedMotion
                    ? "instant"
                    : "smooth",

                block: "nearest"

            });
        }
    }


    /* READ FULL LETTER */

    function showFullLetter() {

        clearTypingTimer();

        typedLetter.replaceChildren();

        letter.forEach(item => {

            const paragraph =
                document.createElement("p");

            paragraph.textContent = item.text;

            if (item.className) {

                paragraph.className = item.className;
            }

            typedLetter.appendChild(paragraph);

        });

        paragraphIndex = paragraphs.length;

        characterIndex = 0;

        currentParagraph = null;

        completeLetter();

        window.scrollTo({

            top: 0,

            behavior: "instant"

        });
    }


    /* PAUSE AND RESUME */

    pauseButton.addEventListener("click", () => {

        if (finished) return;

        paused = !paused;

        if (paused) {

            clearTypingTimer();

            pauseButton.textContent = "▶ Resume";

            if (currentParagraph) {

                currentParagraph.classList.remove(
                    "typing-active"
                );
            }

        } else {

            pauseButton.textContent = "⏸ Pause";

            if (currentParagraph) {

                currentParagraph.classList.add(
                    "typing-active"
                );
            }

            scheduleTyping(typingSpeed);
        }
    });


    skipButton.addEventListener(
        "click",
        showFullLetter
    );


    /* REVEAL SECRET P.S. */

    revealPS.addEventListener("click", () => {

        revealPS.hidden = true;

        ps.hidden = false;

        nextButton.hidden = false;

        ps.scrollIntoView({

            behavior: reducedMotion
                ? "instant"
                : "smooth",

            block: "center"

        });
    });


    /* LETTER NAVIGATION */

    document.getElementById("letterBack")
        .addEventListener("click", () => {

            clearTypingTimer();

            changePage("gameVictory");

        });


    nextButton.addEventListener("click", () => {

        changePage("grandFinale");

    });


    document.getElementById("finaleBack")
        .addEventListener("click", () => {

            changePage("letterPage");

        });


    /* START LETTER WHEN PAGE OPENS */

    function handlePageVisibility() {

        const isActive =
            letterPage.classList.contains("active");

        if (isActive === active) return;

        active = isActive;

        if (active) {

            if (finished) return;

            if (!started) {

                started = true;

                if (reducedMotion) {

                    showFullLetter();

                } else {

                    scheduleTyping(initialPause);
                }

            } else if (!paused) {

                scheduleTyping(typingSpeed);
            }

        } else {

            clearTypingTimer();
        }
    }


    const observer = new MutationObserver(
        handlePageVisibility
    );

    observer.observe(letterPage, {

        attributes: true,

        attributeFilter: ["class"]

    });


    handlePageVisibility();

})();
