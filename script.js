
/* =========================================
   LEARN EASY MATHS TRICKS
   Main JavaScript File
========================================= */


document.addEventListener("DOMContentLoaded", function () {

    // -------------------------------------
    // 1. MOBILE NAVIGATION
    // -------------------------------------

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });


        // Close mobile menu after selecting a navigation link

        const navigationItems = navLinks.querySelectorAll("a");

        navigationItems.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.textContent = "☰";

            });

        });


        // Close mobile menu when clicking outside it

        document.addEventListener("click", function (event) {

            const clickedInsideMenu = navLinks.contains(event.target);

            const clickedMenuButton = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedMenuButton) {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.textContent = "☰";

            }

        });

    }


    // -------------------------------------
    // 2. AUTOMATIC FOOTER YEAR
    // -------------------------------------

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    // -------------------------------------
    // 3. FORM STATUS MESSAGE
    // -------------------------------------

    function showStatus(element, message, type) {

        if (!element) return;

        element.textContent = message;

        element.className = "form-status " + type;

    }


    // -------------------------------------
    // 4. ENQUIRY FORM
    // -------------------------------------

    const enquiryForm = document.getElementById("enquiryForm");

    const enquiryStatus = document.getElementById("enquiryStatus");


 if (enquiryForm) {

    enquiryForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (!enquiryForm.checkValidity()) {
            enquiryForm.reportValidity();
            return;
        }

        const studentName =
            document.getElementById("studentName").value.trim();

        const studentPhone =
            document.getElementById("studentPhone").value.trim();

        const studentEmail =
            document.getElementById("studentEmail").value.trim();

        const studentLevel =
            document.getElementById("studentLevel").value.trim();

        const studentPurpose =
            document.getElementById("studentPurpose").value;

        const phoneDigits = studentPhone.replace(/\D/g, "");

        if (phoneDigits.length < 10 || phoneDigits.length > 15) {

            showStatus(
                enquiryStatus,
                "Please enter a valid contact number.",
                "error"
            );

            return;
        }

        if (studentName.length < 2) {

            showStatus(
                enquiryStatus,
                "Please enter your full name.",
                "error"
            );

            return;
        }

        if (!studentEmail || !studentLevel || !studentPurpose) {

            showStatus(
                enquiryStatus,
                "Please complete all required fields.",
                "error"
            );

            return;
        }

        const submitButton = enquiryForm.querySelector(
            'button[type="submit"]'
        );

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
        }

        try {

            const response = await fetch(
                "https://formspree.io/f/maejdvza",
                {
                    method: "POST",
                    body: new FormData(enquiryForm),
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );

            if (response.ok) {

                enquiryForm.reset();

                showStatus(
                    enquiryStatus,
                    "Thank you for your enquiry! Dr. Astuti will contact you shortly.",
                    "success"
                );

            } else {

                showStatus(
                    enquiryStatus,
                    "Sorry, your enquiry could not be sent. Please try again.",
                    "error"
                );

            }

        } catch (error) {

            showStatus(
                enquiryStatus,
                "Network error. Please check your internet connection and try again.",
                "error"
            );

        } finally {

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "Submit Enquiry";
            }

        }

    });

}


    // -------------------------------------
    // 5. FEEDBACK FORM
    // -------------------------------------

    const feedbackForm = document.getElementById("feedbackForm");

    const feedbackStatus = document.getElementById("feedbackStatus");


    if (feedbackForm) {

    feedbackForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (!feedbackForm.checkValidity()) {
            feedbackForm.reportValidity();
            return;
        }

        const feedbackMessage =
            document.getElementById("feedbackMessage").value.trim();

        const selectedRating =
            feedbackForm.querySelector('input[name="rating"]:checked');

        if (!selectedRating) {

            showStatus(
                feedbackStatus,
                "Please select a rating before submitting.",
                "error"
            );

            return;
        }

        if (feedbackMessage.length < 5) {

            showStatus(
                feedbackStatus,
                "Please provide a little more detail in your feedback.",
                "error"
            );

            return;
        }

        const submitButton = feedbackForm.querySelector(
            'button[type="submit"]'
        );

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
        }

        try {

            const response = await fetch(
                "https://formspree.io/f/xnpvbwkb",
                {
                    method: "POST",
                    body: new FormData(feedbackForm),
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );

            if (response.ok) {

                feedbackForm.reset();

                showStatus(
                    feedbackStatus,
                    "Thank you for sharing your feedback!",
                    "success"
                );

            } else {

                showStatus(
                    feedbackStatus,
                    "Your feedback could not be sent. Please try again.",
                    "error"
                );

            }

        } catch (error) {

            showStatus(
                feedbackStatus,
                "Network error. Please check your internet connection.",
                "error"
            );

        } finally {

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "Submit Feedback";
            }

        }

    });

}


    // -------------------------------------
    // 6. WHATSAPP CONTACT LINK
    // -------------------------------------

    const whatsappLink = document.getElementById("whatsappLink");


    /*
       IMPORTANT:
       Replace the empty number below with
       Dr. Astuti's approved WhatsApp number.

       International format:
       India: 91XXXXXXXXXX

       Do not include +, spaces or dashes.
    */

    const whatsappNumber = "917055391363";


    if (whatsappLink) {

        if (/^91\d{10}$/.test(whatsappNumber)) {

            const message =
                "Hello Dr. Astuti, I would like to enquire about your Vedic Mathematics course.";

            whatsappLink.href =
                "https://wa.me/" +
                whatsappNumber +
                "?text=" +
                encodeURIComponent(message);

            whatsappLink.target = "_blank";

            whatsappLink.rel = "noopener noreferrer";

        } else {

            whatsappLink.href = "#enquiry";

            whatsappLink.addEventListener("click", function (event) {

                event.preventDefault();

                const enquirySection =
                    document.getElementById("enquiry");

                if (enquirySection) {

                    enquirySection.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            });

        }

    }


    // -------------------------------------
    // 7. PREVENT EMPTY PLACEHOLDER LINKS
    // -------------------------------------

    const placeholderLinks =
        document.querySelectorAll('a[href="#"]');

    placeholderLinks.forEach(function (link) {

        if (link !== whatsappLink) {

            link.addEventListener("click", function (event) {

                event.preventDefault();

            });

        }

    });


    console.log("Learn Easy Maths Tricks website loaded successfully.");

});
