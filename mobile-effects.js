
(function () {

    "use strict";

    /* UNIVERSAL MOBILE ATMOSPHERE OPTIMISATION */

    const style = document.createElement("style");

    style.id = "mobile-atmosphere-styles";

    style.textContent = `

        @keyframes mobileButterflyLeft {

            0%, 100% {
                transform: translate(0, 0) rotate(-8deg);
            }

            50% {
                transform: translate(6px, -45px) rotate(8deg);
            }

        }

        @keyframes mobileButterflyRight {

            0%, 100% {
                transform: translate(0, 0) rotate(8deg);
            }

            50% {
                transform: translate(-6px, 45px) rotate(-8deg);
            }

        }

        @keyframes mobileGentlePetal {

            0% {
                transform: translateY(-30px) rotate(0deg);
            }

            100% {
                transform: translateY(110vh) rotate(160deg);
            }

        }


        /* MOBILE SCREENS ONLY */

        @media (max-width: 768px) {

            #butterflies,
            #petals,
            #particles,
            #goldParticles,
            #floatingLeaves {

                pointer-events: none !important;

                transition: opacity .6s ease;

            }


            /* ONLY TWO BUTTERFLIES */

            #butterflies > :nth-child(n+3) {

                display: none !important;

            }

            #butterflies > :nth-child(1),
            #butterflies > :nth-child(2) {

                position: absolute !important;

                width: 18px !important;

                height: 18px !important;

                font-size: 18px !important;

                opacity: .32 !important;

                bottom: auto !important;

                pointer-events: none !important;

            }


            /* LEFT EDGE */

            #butterflies > :nth-child(1) {

                left: 3px !important;

                right: auto !important;

                top: 28% !important;

                animation: mobileButterflyLeft
                    12s ease-in-out infinite !important;

            }


            /* RIGHT EDGE */

            #butterflies > :nth-child(2) {

                right: 3px !important;

                left: auto !important;

                top: 65% !important;

                animation: mobileButterflyRight
                    15s ease-in-out infinite !important;

            }


            /* FEWER PETALS AND LEAVES */

            #petals > :nth-child(n+5),
            #floatingLeaves > :nth-child(n+5),
            #particles > .petal:nth-of-type(n+5) {

                display: none !important;

            }

            #petals > *,
            #floatingLeaves > * {

                opacity: .22 !important;

            }

            #petals > :nth-child(odd),
            #floatingLeaves > :nth-child(odd) {

                left: 2% !important;

            }

            #petals > :nth-child(even),
            #floatingLeaves > :nth-child(even) {

                left: 95% !important;

            }

            #petals > *,
            #floatingLeaves > * {

                animation: mobileGentlePetal
                    20s linear infinite !important;

            }

            #petals > :nth-child(2),
            #floatingLeaves > :nth-child(2) {

                animation-delay: -5s !important;

            }

            #petals > :nth-child(3),
            #floatingLeaves > :nth-child(3) {

                animation-delay: -10s !important;

            }

            #petals > :nth-child(4),
            #floatingLeaves > :nth-child(4) {

                animation-delay: -15s !important;

            }


            /* SOFTER BACKGROUND PARTICLES */

            #particles,
            #goldParticles {

                opacity: .4 !important;

            }

            #particles > :nth-child(n+16),
            #goldParticles > :nth-child(n+16) {

                display: none !important;

            }


            /* PEACEFUL READING EXPERIENCE */

            body.mobile-reading #butterflies {

                opacity: .5 !important;

            }

            body.mobile-reading #petals,
            body.mobile-reading #floatingLeaves {

                opacity: .45 !important;

            }

            body.mobile-reading #particles,
            body.mobile-reading #goldParticles {

                opacity: .15 !important;

            }


            /* LESS DISTRACTION DURING GAMES */

            body.mobile-playing #butterflies,
            body.mobile-playing #petals,
            body.mobile-playing #floatingLeaves {

                opacity: .4 !important;

            }

            body.mobile-playing #particles,
            body.mobile-playing #goldParticles {

                opacity: .15 !important;

            }

        }


        /* ACCESSIBILITY */

        @media (max-width: 768px)
        and (prefers-reduced-motion: reduce) {

            #butterflies *,
            #petals *,
            #floatingLeaves *,
            #particles *,
            #goldParticles * {

                animation: none !important;

            }

        }

    `;

    document.head.appendChild(style);


    /* DETECT CURRENT CHAPTER */

    function updateAtmosphere() {

        const activePage =
            document.querySelector(".page.active");

        if (!activePage) return;

        const pageId = activePage.id.toLowerCase();

        const readingPages = [

            "letterpage",

            "friendshippage",

            "appreciationpage",

            "statisticspage",

            "chapterone",

            "chaptertwo",

            "chapterthree",

            "grandfinale",

            "ludovictory",

            "gamevictory",

            "dramavictory",

            "nextsurprise"

        ];

        const gamePages = [

            "ludopage",

            "gamepage",

            "dramagamepage"

        ];

        document.body.classList.toggle(

            "mobile-reading",

            readingPages.includes(pageId)

        );

        document.body.classList.toggle(

            "mobile-playing",

            gamePages.includes(pageId)

        );

    }


    /* AUTOMATIC CHAPTER DETECTION */

    const observer = new MutationObserver(records => {

        const pageChanged = records.some(record =>

            record.target.classList.contains("page")

        );

        if (pageChanged) {

            updateAtmosphere();

        }

    });

    observer.observe(document.body, {

        subtree: true,

        attributes: true,

        attributeFilter: ["class"]

    });


    /* INITIALISE */

    updateAtmosphere();

})();
