
/* =====================================================
   BANDARBAN GYM & SPORTS ZONE — home.js
   Home section only:
   Hero and image wipe animations.
===================================================== */

document.addEventListener("sections:loaded", () => {

    // ================================================
    // 1. IMAGE WIPE REVEAL
    // ================================================

    const wipes = document.querySelectorAll(".wipe");

    if (!wipes.length) return;


    // Prevent duplicate initialization
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, obs) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target
                            .querySelectorAll(".wipe")
                            .forEach(element => {
                                element.classList.add("in");
                            });

                        obs.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.2
            }
        );


        // Observe the parent of each wipe element
        const parents = new Set();

        wipes.forEach(element => {

            if (element.parentElement) {
                parents.add(element.parentElement);
            }

        });


        parents.forEach(parent => {
            observer.observe(parent);
        });

    } else {

        wipes.forEach(element => {
            element.classList.add("in");
        });

    }


    console.log("Home animations initialized.");

});
