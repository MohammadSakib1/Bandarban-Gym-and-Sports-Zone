
/* =====================================================
   BANDARBAN GYM & SPORTS ZONE — diet.js
   Diet Chart Form functionality.
===================================================== */

document.addEventListener("sections:loaded", () => {

    // ================================================
    // 1. SELECT FORM ELEMENTS
    // ================================================

    const dietForm = document.getElementById("dietForm");
    const dietResult = document.getElementById("dietResult");

    if (!dietForm || !dietResult) {
        console.warn("Diet form elements not found.");
        return;
    }

    // Prevent duplicate event listeners
    if (dietForm.dataset.initialized === "true") return;
    dietForm.dataset.initialized = "true";


    // ================================================
    // 2. FORM SUBMISSION
    // ================================================

    dietForm.addEventListener("submit", (event) => {

        event.preventDefault();

        if (!dietForm.reportValidity()) return;

        const formData = new FormData(dietForm);

        const name = formData.get("name");
        const age = formData.get("age");
        const weight = formData.get("weight");
        const height = formData.get("height");
        const gender = formData.get("gender");
        const goal = formData.get("goal");
        const activity = formData.get("activity");
        const food = formData.get("food");
        const notes = formData.get("notes");


        // ============================================
        // 3. DISPLAY PROFILE SUMMARY
        // ============================================

        const summary = document.createElement("div");

        const heading = document.createElement("h4");
        heading.textContent = "Your Fitness Profile";

        const message = document.createElement("p");
        message.textContent =
            `Thank you, ${name}! Your profile has been prepared for trainer review.`;

        const details = document.createElement("p");

        details.textContent =
            `Age: ${age} | Weight: ${weight} kg | Height: ${height} cm`;

        const goalText = document.createElement("p");
        goalText.textContent = `Fitness Goal: ${goal}`;

        const activityText = document.createElement("p");
        activityText.textContent = `Activity Level: ${activity}`;

        const foodText = document.createElement("p");
        foodText.textContent = `Food Preference: ${food}`;

        const disclaimer = document.createElement("p");
        disclaimer.textContent =
            "This is a profile preview only. No diet chart has been generated or submitted. Please contact the gym for trainer-assisted guidance.";

        summary.append(
            heading,
            message,
            details,
            goalText,
            activityText,
            foodText,
            disclaimer
        );

        if (notes) {
            const notesText = document.createElement("p");
            notesText.textContent = `Additional Information: ${notes}`;
            summary.appendChild(notesText);
        }

        dietResult.replaceChildren(summary);
        dietResult.classList.add("show");

        dietResult.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

        console.log("Diet profile preview generated.");

    });


    console.log("Diet form initialized successfully.");

});
