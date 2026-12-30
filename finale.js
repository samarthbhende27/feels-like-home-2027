
(function () {

    "use strict";

    const finalePage =
        document.getElementById("grandFinale");

    if (!finalePage) return;


    /* BUILD GRAND FINALE */

    finalePage.innerHTML = `

        <canvas id="finaleFireworks"
                aria-hidden="true"></canvas>

        <div class="finale-container">

            <div class="finale-label">
                ✧ A BEAUTIFUL NEW BEGINNING ✧
            </div>

            <div id="finaleYear">2026</div>

            <div id="finaleCelebration" hidden>

                <h1 class="finale-heading">
                    Happy New Year,
                    <span>Annii!</span>
                </h1>

                <div class="finale-gold-line"></div>

                <p class="finale-subtitle">
                    From childhood memories
                    to future dreams.
                </p>

                <div class="finale-wishes">

                    <div class="finale-wish">
                        <span>🌻</span>
                        <strong>Happiness</strong>
                    </div>

                    <div class="finale-wish">
                        <span>🍀</span>
                        <strong>Good Health</strong>
                    </div>

                    <div class="finale-wish">
                        <span>🕊️</span>
                        <strong>Peace</strong>
                    </div>

                    <div class="finale-wish">
                        <span>🌱</span>
                        <strong>Growth</strong>
                    </div>

                    <div class="finale-wish">
                        <span>🏆</span>
                        <strong>Success</strong>
                    </div>

                    <div class="finale-wish">
                        <span>🐒</span>
                        <strong>Endless Laughter</strong>
                    </div>

                </div>


                <!-- WISHING STAR -->

                <div id="wishSection">

                    <h2>
                        Make a little wish for 2027
                    </h2>

                    <button id="wishStar"
                            aria-label="Reveal your New Year wish">

                        🌟

                    </button>

                    <p id="wishHint">
                        Close your eyes, make a wish
                        and tap the star.
                    </p>

                </div>


                <!-- FINAL MESSAGE -->

                <div id="finalMessage" hidden>

                    <p class="final-opening">
                        To another beautiful chapter,
                        Annii. 💚
                    </p>

                    <p>
                        May 2027 bring you happiness
                        that feels effortless, success
                        that makes you proud and
                        opportunities that bring you
                        closer to your dreams.
                    </p>

                    <p>
                        May our friendship continue
                        to be filled with laughter,
                        support, ridiculous arguments,
                        endless gossip and exciting
                        discussions about our future
                        business plans.
                    </p>

                    <p>
                        From childhood friends to
                        individuals chasing our own
                        dreams, there's so much more
                        to discover, achieve and celebrate.
                    </p>

                    <p>
                        I hope someday we look back
                        at these conversations and
                        proudly say,
                        "Look how far we've come."
                    </p>

                    <p>
                        Keep dreaming, keep growing
                        and keep being your wonderfully
                        chaotic self.
                    </p>

                    <p class="final-greeting">
                        Happy New Year,
                        my dear Annii! ✨
                    </p>

                    <p>
                        Wishing you a beautiful year
                        ahead, CEO Madam.
                    </p>

                    <p>
                        With warm wishes,
                    </p>

                    <p class="final-signature">
                        Samya 💙
                    </p>

                    <div class="finale-gold-line"></div>

                    <div class="finale-actions">

                        <button id="celebrateAgain"
                                class="primary-button">

                            Celebrate again 🎆

                        </button>

                        <button id="reliveJourney"
                                class="primary-button">

                            Relive our little journey ↻

                        </button>

                    </div>

                    <div class="finale-footer">

                        FROM CHILDHOOD · TO NEW BEGINNINGS

                    </div>

                </div>

            </div>

            <button id="finaleBack"
                    class="quiet-button">

                ← Previous chapter

            </button>

        </div>

    `;


    /* ELEMENTS */

    const $ = id => document.getElementById(id);

    const year = $("finaleYear");

    const celebration = $("finaleCelebration");

    const star = $("wishStar");

    const hint = $("wishHint");

    const message = $("finalMessage");

    const canvas = $("finaleFireworks");

    const ctx = canvas.getContext("2d");


    /* STATE */

    let active = false;

    let yearRevealed = false;

    let wishSent = false;

    let wishInProgress = false;

    let particles = [];

    let frameId = null;

    let fireworksInterval = null;

    let fireworksStopTimer = null;

    let lastFrame = 0;

    let width = 0;

    let height = 0;

    const timers = new Set();


    /* SAFE TIMER MANAGEMENT */

    function later(callback, delay) {

        const timer = setTimeout(() => {

            timers.delete(timer);

            if (active) callback();

        }, delay);

        timers.add(timer);

        return timer;
    }


    function clearTimers() {

        timers.forEach(timer => {

            clearTimeout(timer);

        });

        timers.clear();
    }


    /* FIREWORK COLOURS */

    const colours = [

        "#b99b62",

        "#e8c96e",

        "#f4dfa4",

        "#52765d",

        "#8ba58a",

        "#a7c6a4",

        "#d8e7c8",

        "#fff5d5"

    ];


    /* RESPONSIVE CANVAS */

    function resizeCanvas() {

        if (!active) return;

        const rect =
            finalePage.getBoundingClientRect();

        width = rect.width;

        height = rect.height;

        if (!width || !height) return;

        const ratio = Math.min(

            window.devicePixelRatio || 1,

            1.5

        );

        const targetWidth =
            Math.round(width * ratio);

        const targetHeight =
            Math.round(height * ratio);

        if (
            canvas.width !== targetWidth ||
            canvas.height !== targetHeight
        ) {

            canvas.width = targetWidth;

            canvas.height = targetHeight;

            ctx.setTransform(

                ratio, 0,

                0, ratio,

                0, 0

            );
        }
    }


    /* CREATE FIREWORK BURST */

    function burst(x, y, amount = 55) {

        if (!active || reducedMotion) return;

        const colour = colours[

            Math.floor(
                Math.random() * colours.length
            )

        ];

        for (let i = 0; i < amount; i++) {

            const angle =
                Math.random() * Math.PI * 2;

            const speed =
                1.2 + Math.random() * 4.5;

            particles.push({

                x,

                y,

                vx: Math.cos(angle) * speed,

                vy: Math.sin(angle) * speed,

                life: 1,

                decay: .009 + Math.random() * .009,

                size: 1.2 + Math.random() * 2.3,

                colour

            });
        }

        if (particles.length > 900) {

            particles.splice(
                0,
                particles.length - 900
            );
        }

        if (frameId === null) {

            lastFrame = 0;

            frameId =
                requestAnimationFrame(drawFireworks);
        }
    }


    /* ANIMATED FIREWORK PARTICLES */

    function drawFireworks(timestamp) {

        frameId = null;

        if (!active) return;

        const dt = lastFrame

            ? Math.min(
                (timestamp - lastFrame) / 16.67,
                2
            )

            : 1;

        lastFrame = timestamp;

        ctx.clearRect(0, 0, width, height);

        for (
            let i = particles.length - 1;
            i >= 0;
            i--
        ) {

            const p = particles[i];

            p.x += p.vx * dt;

            p.y += p.vy * dt;

            p.vx *= Math.pow(.985, dt);

            p.vy += .035 * dt;

            p.life -= p.decay * dt;

            if (p.life <= 0) {

                particles.splice(i, 1);

                continue;
            }

            ctx.globalAlpha = Math.max(0, p.life);

            ctx.fillStyle = p.colour;

            ctx.beginPath();

            ctx.arc(

                p.x,

                p.y,

                p.size,

                0,

                Math.PI * 2

            );

            ctx.fill();
        }

        ctx.globalAlpha = 1;

        if (particles.length) {

            frameId =
                requestAnimationFrame(drawFireworks);
        }
    }


    /* FIREWORK POSITION */

    function visibleArea() {

        const rect =
            finalePage.getBoundingClientRect();

        const top = Math.max(0, -rect.top);

        const bottom = Math.min(

            height,

            window.innerHeight - rect.top

        );

        return {

            top,

            height: Math.max(0, bottom - top)

        };
    }


    function randomFirework() {

        if (!active || reducedMotion) return;

        resizeCanvas();

        const area = visibleArea();

        if (!width || !area.height) return;

        const x =
            width * (.1 + Math.random() * .8);

        const y =
            area.top +
            area.height * (.1 + Math.random() * .65);

        burst(x, y);
    }


    /* FIREWORK CELEBRATION */

    function stopFireworks() {

        clearInterval(fireworksInterval);

        clearTimeout(fireworksStopTimer);

        fireworksInterval = null;

        fireworksStopTimer = null;
    }


    function celebrate(duration = 12000) {

        if (!active || reducedMotion) return;

        stopFireworks();

        resizeCanvas();

        randomFirework();

        later(randomFirework, 250);

        later(randomFirework, 550);

        fireworksInterval = setInterval(

            randomFirework,

            1200

        );

        fireworksStopTimer = setTimeout(

            stopFireworks,

            duration

        );
    }


    /* YEAR TRANSITION */

    function revealYear() {

        year.textContent = "2027";

        year.classList.remove("year-changing");

        year.classList.add("year-arrived");

        yearRevealed = true;

        celebration.hidden = false;

        resizeCanvas();

        celebrate(15000);
    }


    function beginFinale() {

        resizeCanvas();

        if (yearRevealed || reducedMotion) {

            revealYear();

            return;
        }

        year.textContent = "2026";

        year.classList.remove(

            "year-changing",

            "year-arrived"

        );

        celebration.hidden = true;

        later(() => {

            year.classList.add("year-changing");

            later(revealYear, 850);

        }, 1800);
    }


    /* WISHING STAR */

    function revealWish() {

        wishSent = true;

        wishInProgress = false;

        star.hidden = true;

        hint.textContent =
            "May your little wish find its way into 2027. ✨";

        message.hidden = false;

        resizeCanvas();

        celebrate(10000);

        message.scrollIntoView({

            behavior: reducedMotion

                ? "instant"

                : "smooth",

            block: "start"

        });
    }


    star.addEventListener("click", () => {

        if (
            !active ||
            wishSent ||
            wishInProgress
        ) return;

        wishInProgress = true;

        star.disabled = true;

        star.classList.add("star-sent");

        hint.textContent =
            "Sending a little New Year wish... ✨";

        if (reducedMotion) {

            revealWish();

            return;
        }

        resizeCanvas();

        const rect =
            star.getBoundingClientRect();

        const pageRect =
            finalePage.getBoundingClientRect();

        burst(

            rect.left - pageRect.left + rect.width / 2,

            rect.top - pageRect.top + rect.height / 2,

            100

        );

        later(revealWish, 1800);
    });


    /* CELEBRATE AGAIN */

    $("celebrateAgain").addEventListener(
        "click",
        () => {

            celebrate(12000);

            if (reducedMotion) {

                hint.textContent =
                    "Happy New Year, Annii! ✨";
            }
        }
    );


    /* RESTART COMPLETE JOURNEY */

    $("reliveJourney").addEventListener(
        "click",
        () => {

            window.location.reload();

        }
    );


    /* PREVIOUS CHAPTER */

    $("finaleBack").addEventListener(
        "click",
        () => {

            changePage("letterPage");

        }
    );


    /* PAGE VISIBILITY */

    function handleVisibility() {

        const isActive =
            finalePage.classList.contains("active");

        if (isActive === active) return;

        active = isActive;

        if (active) {

            beginFinale();

            if (wishSent) {

                star.hidden = true;

                message.hidden = false;

                hint.textContent =
                    "May your little wish find its way into 2027. ✨";

            } else {

                wishInProgress = false;

                star.disabled = false;

                star.hidden = false;

                star.classList.remove("star-sent");

                hint.textContent =
                    "Close your eyes, make a wish and tap the star.";
            }

        } else {

            clearTimers();

            stopFireworks();

            if (frameId !== null) {

                cancelAnimationFrame(frameId);

                frameId = null;
            }

            particles = [];

            ctx.clearRect(0, 0, width, height);

            wishInProgress = false;
        }
    }


    /* RESPONSIVE RESIZING */

    window.addEventListener(
        "resize",
        resizeCanvas
    );

    if (typeof ResizeObserver !== "undefined") {

        const resizeObserver =
            new ResizeObserver(resizeCanvas);

        resizeObserver.observe(finalePage);
    }


    /* OBSERVE PAGE TRANSITIONS */

    const observer = new MutationObserver(

        handleVisibility

    );

    observer.observe(finalePage, {

        attributes: true,

        attributeFilter: ["class"]

    });

    handleVisibility();

})();
