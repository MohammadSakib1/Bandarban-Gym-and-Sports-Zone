/* =====================================================
   BANDARBAN GYM & SPORTS ZONE
   MAIN.JS — Shared Website Controller
   Architecture: Fetch-based One Page Website
===================================================== */

document.addEventListener("DOMContentLoaded", async () => {

    // ================================================
    // 1. SECTION CONFIGURATION
    // ================================================

    const sections = [
        { name: "home", file: "sections/home.html" },
        { name: "about", file: "sections/about.html" },
        { name: "workout-plan", file: "sections/workout-plan.html" },
        { name: "diet-chart", file: "sections/diet-chart.html" },
        { name: "contact", file: "sections/contact.html" }
    ];


    // ================================================
    // 2. FETCH HTML SECTIONS
    // ================================================

    async function loadSection(section) {

        const container = document.querySelector(
            `[data-section="${section.name}"]`
        );

        if (!container) {
            throw new Error(
                `Section container missing: ${section.name}`
            );
        }

        const response = await fetch(section.file);

        if (!response.ok) {
            throw new Error(
                `Failed to load ${section.file}: HTTP ${response.status}`
            );
        }

        const html = await response.text();

        container.innerHTML = html;

        console.log(`Loaded: ${section.name}`);
    }


    // ================================================
    // 3. SHARED HELPERS
    // ================================================

    const header = document.getElementById("header");

    function getHeaderOffset() {
        return (header?.offsetHeight || 84) + 14;
    }

    function getNavLinks() {
        return Array.from(
            document.querySelectorAll(`#navLinks a[href^="#"]`)
        );
    }

    function getSectionElements() {
        return sections
            .map(section => document.getElementById(section.name))
            .filter(Boolean);
    }

    function setActiveNavLink(hash) {

        const navLinks = getNavLinks();

        navLinks.forEach(link => {

            const isActive = link.getAttribute("href") === hash;

            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }

        });

    }

    function scrollToSection(target, behavior = "smooth") {

        if (!target) return;

        const top =
            target.getBoundingClientRect().top
            + window.pageYOffset
            - getHeaderOffset();

        window.scrollTo({
            top: Math.max(0, top),
            behavior
        });

    }


    // ================================================
    // 4. INITIALIZE STICKY HEADER
    // ================================================

    function initHeader() {

        if (!header) return;

        const updateHeader = () => {

            header.classList.toggle(
                "scrolled",
                window.scrollY > 30
            );

        };

        updateHeader();

        window.addEventListener(
            "scroll",
            updateHeader,
            { passive: true }
        );

    }


    // ================================================
    // 5. INITIALIZE MOBILE NAVIGATION
    // ================================================

    function initNavigation() {

        const toggle = document.getElementById("menuToggle");
        const nav = document.getElementById("navLinks");

        if (!toggle || !nav) {
            return {
                closeMenu: () => {}
            };
        }

        const setMenu = (open) => {

            nav.classList.toggle("open", open);

            toggle.setAttribute(
                "aria-expanded",
                String(open)
            );

            toggle.setAttribute(
                "aria-label",
                open ? "Close menu" : "Open menu"
            );

            toggle.textContent = open ? "×" : "☰";

        };


        toggle.addEventListener("click", () => {

            const isOpen = nav.classList.contains("open");

            setMenu(!isOpen);

        });


        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                setMenu(false);
            }

        });

        return {
            closeMenu: () => setMenu(false)
        };

    }


    // ================================================
    // 6. INITIALIZE HASH LINK NAVIGATION
    //    Fixes wrong active red underline on click
    // ================================================

    function initHashLinkNavigation(closeMenu) {

        const hashLinks = document.querySelectorAll(`a[href^="#"]`);

        hashLinks.forEach(link => {

            link.addEventListener("click", event => {

                const href = link.getAttribute("href");

                if (!href || href === "#") return;

                let target;

                try {
                    target = document.querySelector(href);
                } catch (error) {
                    console.warn("Invalid hash selector:", href, error);
                    return;
                }

                if (!target) return;

                event.preventDefault();

                closeMenu();

                setActiveNavLink(href);

                if (history.pushState) {
                    history.pushState(null, "", href);
                } else {
                    window.location.hash = href;
                }

                scrollToSection(target, "smooth");

            });

        });

    }


    // ================================================
    // 7. INITIALIZE ACTIVE SECTION SPY
    //    Keeps navbar underline in sync while scrolling
    // ================================================

    function initActiveSectionSpy() {

        const sectionElements = getSectionElements();

        if (!sectionElements.length) return;

        const updateActiveSection = () => {

            const marker =
                window.scrollY
                + getHeaderOffset()
                + 120;

            let activeId = sectionElements[0].id;

            sectionElements.forEach(section => {

                if (marker >= section.offsetTop) {
                    activeId = section.id;
                }

            });

            // If user is near the bottom, keep the last section active
            const nearBottom =
                window.innerHeight + window.scrollY
                >= document.documentElement.scrollHeight - 10;

            if (nearBottom) {
                activeId = sectionElements[sectionElements.length - 1].id;
            }

            setActiveNavLink(`#${activeId}`);

        };

        let ticking = false;

        const requestUpdate = () => {

            if (ticking) return;

            ticking = true;

            requestAnimationFrame(() => {
                updateActiveSection();
                ticking = false;
            });

        };

        window.addEventListener("scroll", requestUpdate, {
            passive: true
        });

        window.addEventListener("resize", requestUpdate);

        window.addEventListener("load", requestUpdate);

        window.addEventListener("hashchange", () => {

            if (!window.location.hash) {
                requestUpdate();
                return;
            }

            let target;

            try {
                target = document.querySelector(window.location.hash);
            } catch (error) {
                console.warn("Invalid hash on hashchange:", error);
                return;
            }

            if (target) {
                setActiveNavLink(window.location.hash);
                scrollToSection(target, "auto");
            } else {
                requestUpdate();
            }

        });

        updateActiveSection();

    }


    // ================================================
    // 8. INITIALIZE SCROLL REVEAL
    // ================================================

    function initReveal() {

        const revealElements =
            document.querySelectorAll(".reveal");

        if (!("IntersectionObserver" in window)) {

            revealElements.forEach(element => {
                element.classList.add("visible");
            });

            return;
        }


        const observer = new IntersectionObserver(
            (entries, obs) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        obs.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


        revealElements.forEach(element => {
            observer.observe(element);
        });

    }


    // ================================================
    // 9. INITIALIZE FOOTER YEAR
    // ================================================

    function initFooterYear() {

        const year = document.getElementById("year");

        if (year) {
            year.textContent = new Date().getFullYear();
        }

    }


    // ================================================
    // 10. RESTORE HASH NAVIGATION ON FIRST LOAD
    // ================================================

    function restoreHashNavigation() {

        const hash = window.location.hash || "#home";

        let target;

        try {
            target = document.querySelector(hash);
        } catch (error) {
            console.warn("Invalid navigation hash:", error);
            return;
        }

        if (!target) {
            setActiveNavLink("#home");
            return;
        }

        setActiveNavLink(hash);

        requestAnimationFrame(() => {
            scrollToSection(target, "auto");
        });

    }


    // ================================================
    // 11. LOAD AND INITIALIZE WEBSITE
    // ================================================

    try {

        console.log("Loading website sections...");

        await Promise.all(
            sections.map(section => loadSection(section))
        );

        console.log("All five sections loaded successfully.");

        initHeader();

        const navigation = initNavigation();

        initHashLinkNavigation(navigation.closeMenu);

        initReveal();

        initFooterYear();

        initActiveSectionSpy();

        document.dispatchEvent(
            new CustomEvent("sections:loaded", {
                detail: {
                    sections: sections.map(section => section.name)
                }
            })
        );

        restoreHashNavigation();

        console.log(
            "BANDARBAN GYM website initialized successfully."
        );

    } catch (error) {

        console.error(
            "Website initialization failed:",
            error
        );

        const main = document.getElementById("mainContent")
            || document.querySelector("main");

        if (main) {

            const errorBox = document.createElement("div");

            errorBox.className = "container";

            errorBox.style.padding = "150px 0";

            const heading = document.createElement("h2");

            heading.textContent =
                "Unable to load website content.";

            const message = document.createElement("p");

            message.textContent =
                "Please refresh the page or check your server and file paths.";

            errorBox.append(heading, message);

            main.replaceChildren(errorBox);

        }

    }

});