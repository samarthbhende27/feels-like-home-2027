
(function () {

    "use strict";

    const $ = id => document.getElementById(id);

    const canvas = $("gameCanvas");
    const ctx = canvas.getContext("2d");

    const W = canvas.width;
    const H = canvas.height;

    const ground = H - 65;

    const player = {
        x: 180,
        score: 0
    };

    const opponent = {
        x: 620,
        score: 0
    };

    const rounds = [
        { duration: 30, spawn: .95, speed: 100, ai: 135 },
        { duration: 30, spawn: .75, speed: 135, ai: 165 },
        { duration: 35, spawn: .55, speed: 170, ai: 190 }
    ];

    let round = 0;

    let totalPlayer = 0;
    let totalOpponent = 0;

    let bananas = [];

    let remaining = 30;
    let spawnTimer = 0;
    let lastTime = 0;

    let running = false;
    let paused = false;

    let frameId = 0;
    let left = false;
    let right = false;

    let reactionTime = 0;
    let elapsed = 0;

    let aiTarget = 620;
    let aiThinkTimer = 0;

    const clamp = (value, min, max) =>
        Math.max(min, Math.min(max, value));


    /* SCOREBOARD */

    function updateScores() {

        $("playerScore").textContent = player.score;

        $("opponentScore").textContent = opponent.score;

        $("gameTimer").textContent =
            Math.max(0, Math.ceil(remaining));

        $("roundLabel").textContent =
            "Round " + (round + 1) + " of 3";
    }


    /* FUNNY REACTIONS */

    function react(message, force = false) {

        if (reactionTime > 0 && !force) return;

        $("gameReaction").textContent =
            "Shmya: " + message;

        reactionTime = 2.6;
    }


    /* BANANAS */

    function spawnBanana() {

        const golden = Math.random() < .18;

        bananas.push({

            x: 35 + Math.random() * (W - 70),

            y: -30,

            speed:
                rounds[round].speed +
                Math.random() * 45,

            golden,

            rotation: Math.random() * 2,

            spin: Math.random() - .5

        });
    }


    /* DRAW THE JUNGLE */

    function drawBackground() {

        const sky = ctx.createLinearGradient(0, 0, 0, H);

        sky.addColorStop(0, "#fff2c7");
        sky.addColorStop(.65, "#dcebc5");
        sky.addColorStop(1, "#a7c69a");

        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, H);

        /* SUN */

        ctx.fillStyle = "#ffe3a1";

        ctx.beginPath();
        ctx.arc(650, 80, 53, 0, Math.PI * 2);
        ctx.fill();

        /* DISTANT HILLS */

        ctx.fillStyle = "#a8c49a";

        ctx.beginPath();
        ctx.moveTo(0, 300);

        ctx.quadraticCurveTo(140, 190, 280, 290);
        ctx.quadraticCurveTo(440, 170, 580, 280);
        ctx.quadraticCurveTo(700, 220, 800, 270);

        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.closePath();
        ctx.fill();

        /* TREES */

        drawTree(45, 330, 1.1);
        drawTree(150, 310, .65);
        drawTree(740, 330, 1.15);
        drawTree(650, 300, .65);

        /* GROUND */

        ctx.fillStyle = "#739d69";
        ctx.fillRect(0, H - 52, W, 52);

        ctx.fillStyle = "#568254";
        ctx.fillRect(0, H - 16, W, 16);

        /* GRASS */

        for (let x = 10; x < W; x += 29) {

            ctx.strokeStyle = "#4f794e";
            ctx.lineWidth = 2;

            ctx.beginPath();
            ctx.moveTo(x, H - 48);
            ctx.lineTo(x - 5, H - 58);
            ctx.moveTo(x, H - 48);
            ctx.lineTo(x + 6, H - 61);
            ctx.stroke();
        }
    }


    function drawTree(x, y, scale) {

        ctx.save();

        ctx.translate(x, y);
        ctx.scale(scale, scale);

        ctx.strokeStyle = "#8e7850";
        ctx.lineWidth = 18;
        ctx.lineCap = "round";

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(20, -80, 0, -175);
        ctx.stroke();

        ctx.fillStyle = "#658d59";

        for (let i = 0; i < 6; i++) {

            ctx.save();

            ctx.translate(0, -175);
            ctx.rotate(i * Math.PI / 3);

            ctx.beginPath();
            ctx.ellipse(
                40, 0,
                55, 16,
                0, 0, Math.PI * 2
            );
            ctx.fill();

            ctx.restore();
        }

        ctx.restore();
    }


    /* DRAW ANIMATED MONKEYS */

    function drawMonkey(character, isPlayer) {

        const bounce =
            reducedMotion ? 0 :
            Math.sin(
                elapsed * 8 + (isPlayer ? 0 : 2)
            ) * 3;

        const x = character.x;
        const y = ground + bounce;

        ctx.save();

        ctx.translate(x, y);

        /* SHADOW */

        ctx.fillStyle = "rgba(35,60,30,.2)";

        ctx.beginPath();
        ctx.ellipse(0, 13, 36, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        /* TAIL */

        ctx.strokeStyle = "#865838";
        ctx.lineWidth = 9;
        ctx.lineCap = "round";

        ctx.beginPath();
        ctx.moveTo(17, -20);
        ctx.bezierCurveTo(65, -10, 66, -65, 42, -58);
        ctx.stroke();

        /* BODY */

        ctx.fillStyle = "#9a6946";

        ctx.beginPath();
        ctx.ellipse(0, -23, 25, 31, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#e9bc8b";

        ctx.beginPath();
        ctx.ellipse(0, -21, 16, 21, 0, 0, Math.PI * 2);
        ctx.fill();

        /* ARMS */

        ctx.strokeStyle = "#9a6946";
        ctx.lineWidth = 12;

        ctx.beginPath();
        ctx.moveTo(-18, -37);
        ctx.lineTo(-35, -52);
        ctx.moveTo(18, -37);
        ctx.lineTo(35, -52);
        ctx.stroke();

        /* FEET */

        ctx.fillStyle = "#765037";

        ctx.beginPath();
        ctx.ellipse(-13, 4, 13, 7, 0, 0, Math.PI * 2);
        ctx.ellipse(13, 4, 13, 7, 0, 0, Math.PI * 2);
        ctx.fill();

        /* EARS */

        ctx.fillStyle = "#9a6946";

        ctx.beginPath();
        ctx.arc(-30, -76, 13, 0, Math.PI * 2);
        ctx.arc(30, -76, 13, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#e9bc8b";

        ctx.beginPath();
        ctx.arc(-30, -76, 8, 0, Math.PI * 2);
        ctx.arc(30, -76, 8, 0, Math.PI * 2);
        ctx.fill();

        /* HEAD */

        ctx.fillStyle = "#8b5b3d";

        ctx.beginPath();
        ctx.arc(0, -78, 34, 0, Math.PI * 2);
        ctx.fill();

        /* FACE */

        ctx.fillStyle = "#f0c89e";

        ctx.beginPath();
        ctx.ellipse(0, -75, 25, 25, 0, 0, Math.PI * 2);
        ctx.fill();

        /* EYES */

        ctx.fillStyle = "#fff";

        ctx.beginPath();
        ctx.ellipse(-10, -83, 8, 10, 0, 0, Math.PI * 2);
        ctx.ellipse(10, -83, 8, 10, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#39291f";

        ctx.beginPath();
        ctx.arc(-9, -82, 4, 0, Math.PI * 2);
        ctx.arc(9, -82, 4, 0, Math.PI * 2);
        ctx.fill();

        /* NOSE AND SMILE */

        ctx.fillStyle = "#765037";

        ctx.beginPath();
        ctx.ellipse(0, -71, 5, 3, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#765037";
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.arc(0, -68, 10, 0, Math.PI);
        ctx.stroke();

        /* COLOURED HEADBAND */

        ctx.fillStyle =
            isPlayer ? "#3d9166" : "#c49b58";

        ctx.fillRect(-28, -101, 56, 8);

        /* PERSONALISED CHARACTER LABEL */

        ctx.fillStyle = "#fffaf0";
        ctx.font = "bold 15px Poppins, sans-serif";
        ctx.textAlign = "center";

        ctx.fillText(
            isPlayer ? "ANNII" : "SHMYA",
            0,
            34
        );

        ctx.restore();
    }


    /* DRAW BANANAS */

    function drawBanana(banana) {

        ctx.save();

        ctx.translate(banana.x, banana.y);
        ctx.rotate(banana.rotation);

        if (banana.golden) {

            ctx.shadowColor = "#ffd54f";
            ctx.shadowBlur = 20;

            ctx.fillStyle = "#fff1a2";

            ctx.beginPath();
            ctx.arc(0, 0, 24, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.font = "34px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText("🍌", 0, 0);

        if (banana.golden) {

            ctx.shadowBlur = 0;
            ctx.font = "15px Arial";
            ctx.fillText("✨", 17, -15);
        }

        ctx.restore();
    }


    function render() {

        drawBackground();

        bananas.forEach(drawBanana);

        drawMonkey(player, true);
        drawMonkey(opponent, false);

        if (paused) {

            ctx.fillStyle = "rgba(25,50,35,.55)";
            ctx.fillRect(0, 0, W, H);

            ctx.fillStyle = "#fffaf0";
            ctx.font = "bold 32px Poppins, sans-serif";
            ctx.textAlign = "center";

            ctx.fillText(
                "Banana break!",
                W / 2,
                H / 2
            );
        }
    }


    /* COMPUTER-CONTROLLED SHMYA */

    function updateOpponent(dt) {

        aiThinkTimer -= dt;

        if (aiThinkTimer <= 0) {

            aiThinkTimer = .35 + Math.random() * .25;

            const available = bananas.filter(
                b => b.y > 50 && b.y < ground - 70
            );

            if (available.length) {

                available.sort((a, b) => {

                    const scoreA =
                        a.y -
                        Math.abs(a.x - opponent.x) * .45;

                    const scoreB =
                        b.y -
                        Math.abs(b.x - opponent.x) * .45;

                    return scoreB - scoreA;
                });

                aiTarget = available[0].x +
                    (Math.random() - .5) * 65;

            } else {

                aiTarget = 550;
            }
        }

        const distance = aiTarget - opponent.x;

        const step = rounds[round].ai * dt;

        opponent.x += clamp(distance, -step, step);

        opponent.x = clamp(opponent.x, 40, W - 40);
    }


    /* COLLISIONS */

    function updateBananas(dt) {

        for (let i = bananas.length - 1; i >= 0; i--) {

            const banana = bananas[i];

            banana.y += banana.speed * dt;
            banana.rotation += banana.spin * dt;

            if (banana.y >= ground - 103) {

                const playerDistance =
                    Math.abs(banana.x - player.x);

                const opponentDistance =
                    Math.abs(banana.x - opponent.x);

                const playerCaught = playerDistance < 45;
                const opponentCaught = opponentDistance < 38;

                if (playerCaught || opponentCaught) {

                    const points = banana.golden ? 3 : 1;

                    if (
                        playerCaught &&
                        (!opponentCaught ||
                         playerDistance <= opponentDistance)
                    ) {

                        player.score += points;

                        if (banana.golden) {

                            react(
                                "Areee Annii! That golden banana was mine!",
                                true
                            );

                        } else if (
                            player.score > opponent.score + 3
                        ) {

                            react(
                                "Annii, friendship naam ki bhi koi cheez hoti hai! 😂"
                            );

                        } else {

                            react(
                                "Okay Annii, professional monkey!"
                            );
                        }

                    } else {

                        opponent.score += points;

                        react(
                            "Finally! Shmya has some talent. 😎"
                        );
                    }

                    bananas.splice(i, 1);
                    continue;
                }
            }

            if (banana.y > ground + 25) {

                bananas.splice(i, 1);

                if (Math.random() < .2) {

                    react(
                        "Annii, that banana had a bright future. 😂"
                    );
                }
            }
        }
    }


    /* MAIN GAME LOOP */

    function loop(timestamp) {

        if (!running) return;

        const dt = lastTime
            ? Math.min((timestamp - lastTime) / 1000, .05)
            : 0;

        lastTime = timestamp;

        if (!paused) {

            elapsed += dt;
            remaining -= dt;
            reactionTime -= dt;

            if (left) player.x -= 340 * dt;
            if (right) player.x += 340 * dt;

            player.x = clamp(player.x, 40, W - 40);

            spawnTimer -= dt;

            if (spawnTimer <= 0) {

                spawnBanana();

                spawnTimer =
                    rounds[round].spawn *
                    (.8 + Math.random() * .4);
            }

            updateOpponent(dt);
            updateBananas(dt);
            updateScores();

            if (remaining <= 0) {

                remaining = 0;

                updateScores();
                render();
                finishRound();

                return;
            }
        }

        render();

        frameId = requestAnimationFrame(loop);
    }


    /* ROUND MANAGEMENT */

    function stopGame() {

        running = false;

        cancelAnimationFrame(frameId);

        left = false;
        right = false;
    }


    function startRound() {

        stopGame();

        player.x = 180;
        opponent.x = 620;

        player.score = 0;
        opponent.score = 0;

        bananas = [];

        remaining = rounds[round].duration;

        spawnTimer = .2;
        lastTime = 0;
        elapsed = 0;

        aiThinkTimer = 0;
        aiTarget = 620;

        reactionTime = 0;

        paused = false;

        $("pauseGame").textContent = "Pause";
        $("roundOverlay").hidden = true;

        react(
            round === 0
                ? "Annii, please show some mercy! 😂"
                : "Annii, this time I am definitely winning!",
            true
        );

        updateScores();

        running = true;

        frameId = requestAnimationFrame(loop);
    }


    function finishRound() {

        stopGame();

        totalPlayer += player.score;
        totalOpponent += opponent.score;

        let message;

        if (player.score > opponent.score) {

            message =
                "Annii wins this round! " +
                "Shmya is reconsidering his entire monkey career. 😂";

        } else if (player.score === opponent.score) {

            message =
                "A tie! Annii and Shmya, " +
                "two equally ridiculous monkeys.";

        } else {

            message =
                "Shmya wins this round! " +
                "Annii, the comeback is yours to make.";
        }

        $("roundTitle").textContent =
            "Round " + (round + 1) + " Complete!";

        $("roundMessage").textContent =
            message + " Score: " +
            player.score + " – " + opponent.score;

        $("nextRound").textContent =
            round < 2
                ? "Next round →"
                : "Reveal the final result →";

        $("roundOverlay").hidden = false;
    }


    function newGame() {

        if (transitioning) return;

        stopGame();

        round = 0;

        totalPlayer = 0;
        totalOpponent = 0;

        changePage("gamePage");
    }


    $("nextRound").addEventListener("click", () => {

        if (running || transitioning) return;

        if (round < 2) {

            round++;

            startRound();

        } else {

            showVictory();
        }
    });


    /* FINAL CELEBRATION */

    function showVictory() {

        stopGame();

        $("finalPlayerScore").textContent =
            totalPlayer;

        $("finalOpponentScore").textContent =
            totalOpponent;

        if (totalPlayer > totalOpponent) {

            $("victoryAward").textContent =
                "Supreme Banana Queen Annii";

            $("victoryReaction").textContent =
                "Breaking news: Shmya defeated by Annii again! " +
                "After years of fighting like monkeys, " +
                "we finally know who's better at being one. 😂";

        } else if (totalPlayer === totalOpponent) {

            $("victoryAward").textContent =
                "Joint Banana Champions";

            $("victoryReaction").textContent =
                "Apparently, neither Annii nor Shmya " +
                "is willing to admit defeat. Typical us! 😂";

        } else {

            $("victoryAward").textContent =
                "Annii, Queen of Monkey Madness";

            $("victoryReaction").textContent =
                "Shmya won the bananas, but Annii " +
                "still wins the award for making this " +
                "friendship wonderfully entertaining. 💚";
        }

        changePage("gameVictory");
    }


    function confetti() {

        const container = $("gameConfetti");

        container.replaceChildren();

        if (reducedMotion) return;

        const colors = [
            "#b99b62",
            "#729479",
            "#f5d98a",
            "#dce9c9",
            "#52765d"
        ];

        for (let i = 0; i < 90; i++) {

            const piece = document.createElement("div");

            piece.className = "confetti-piece";

            piece.style.left =
                Math.random() * 100 + "%";

            piece.style.background =
                colors[Math.floor(Math.random() * colors.length)];

            piece.style.animationDuration =
                Math.random() * 3 + 3 + "s";

            piece.style.animationDelay =
                Math.random() * 2 + "s";

            piece.addEventListener(
                "animationend",
                () => piece.remove(),
                { once: true }
            );

            container.appendChild(piece);
        }
    }


    /* KEYBOARD CONTROLS */

    window.addEventListener("keydown", event => {

        if (!running || paused) return;

        if (
            event.key === "ArrowLeft" ||
            event.key.toLowerCase() === "a"
        ) {

            event.preventDefault();
            left = true;
        }

        if (
            event.key === "ArrowRight" ||
            event.key.toLowerCase() === "d"
        ) {

            event.preventDefault();
            right = true;
        }
    });


    window.addEventListener("keyup", event => {

        if (
            event.key === "ArrowLeft" ||
            event.key.toLowerCase() === "a"
        ) left = false;

        if (
            event.key === "ArrowRight" ||
            event.key.toLowerCase() === "d"
        ) right = false;
    });


    /* MOBILE TOUCH CONTROLS */

    function bindMovement(id, direction) {

        const button = $(id);

        button.addEventListener("pointerdown", event => {

            event.preventDefault();

            if (!running || paused) return;

            button.setPointerCapture(event.pointerId);

            if (direction === "left") left = true;
            else right = true;
        });

        function release() {

            if (direction === "left") left = false;
            else right = false;
        }

        button.addEventListener("pointerup", release);
        button.addEventListener("pointercancel", release);
        button.addEventListener("lostpointercapture", release);
    }

    bindMovement("moveLeft", "left");
    bindMovement("moveRight", "right");


    /* DIRECT DRAG CONTROL */

    function moveToPointer(event) {

        if (!running || paused) return;

        const rect = canvas.getBoundingClientRect();

        if (rect.width === 0) return;

        player.x = clamp(
            (event.clientX - rect.left) *
            W / rect.width,
            40,
            W - 40
        );
    }

    canvas.addEventListener("pointerdown", event => {

        if (!running || paused) return;

        canvas.setPointerCapture(event.pointerId);

        moveToPointer(event);
    });

    canvas.addEventListener("pointermove", event => {

        if (canvas.hasPointerCapture(event.pointerId)) {

            moveToPointer(event);
        }
    });


    /* PAUSE */

    function setPaused(value) {

        if (!running) return;

        paused = value;

        left = false;
        right = false;

        lastTime = 0;

        $("pauseGame").textContent =
            paused ? "Resume" : "Pause";
    }

    $("pauseGame").addEventListener("click", () => {

        setPaused(!paused);
    });

    window.addEventListener("blur", () => {

        setPaused(true);
    });

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) setPaused(true);
    });


    /* GAME NAVIGATION */

    $("startGame").addEventListener("click", newGame);

    $("replayGame").addEventListener("click", newGame);

    $("quitGame").addEventListener("click", () => {

        stopGame();

        changePage("gameEntrance");
    });


    /* START AND STOP WITH PAGE VISIBILITY */

    const gamePage = $("gamePage");

    let gameWasActive = false;

    const gameObserver = new MutationObserver(() => {

        const active =
            gamePage.classList.contains("active");

        if (active && !gameWasActive) {

            startRound();

        } else if (!active && gameWasActive) {

            stopGame();
        }

        gameWasActive = active;
    });

    gameObserver.observe(gamePage, {
        attributes: true,
        attributeFilter: ["class"]
    });


    const victoryPage = $("gameVictory");

    const victoryObserver = new MutationObserver(() => {

        if (victoryPage.classList.contains("active")) {

            confetti();

        } else {

            $("gameConfetti").replaceChildren();
        }
    });

    victoryObserver.observe(victoryPage, {
        attributes: true,
        attributeFilter: ["class"]
    });

    render();

})();
