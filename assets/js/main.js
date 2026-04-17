const burger = document.getElementById("burger");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll("#navMenu a");
const faqItems = document.querySelectorAll(".faq-item");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const revealItems = document.querySelectorAll(".reveal");

initMobileNavigation();
initFaqAccordion();
initContactForm();
initRevealAnimations();

function initMobileNavigation() {
    if (!burger || !navMenu) {
        return;
    }

    burger.addEventListener("click", toggleMobileNavigation);

    navLinks.forEach((link) => {
        link.addEventListener("click", closeMobileNavigation);
    });
}

function toggleMobileNavigation() {
    const isOpen = navMenu.classList.toggle("mobile-active");
    burger.setAttribute("aria-expanded", String(isOpen));
}

function closeMobileNavigation() {
    navMenu.classList.remove("mobile-active");
    burger.setAttribute("aria-expanded", "false");
}

function initFaqAccordion() {
    faqItems.forEach((item) => {
        const button = item.querySelector(".faq-question");

        if (!button) {
            return;
        }

        button.addEventListener("click", () => toggleFaqItem(item, button));
    });
}

function toggleFaqItem(targetItem, targetButton) {
    const isOpen = targetItem.classList.contains("is-open");

    faqItems.forEach((item) => {
        const button = item.querySelector(".faq-question");

        item.classList.remove("is-open");

        if (button) {
            button.setAttribute("aria-expanded", "false");
        }
    });

    if (isOpen) {
        return;
    }

    targetItem.classList.add("is-open");
    targetButton.setAttribute("aria-expanded", "true");
}

function initContactForm() {
    if (!contactForm || !formStatus) {
        return;
    }

    let statusTimerId = null;

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        formStatus.textContent = "Запит отримано. Далі можна переходити в Telegram і добивати сетап до ідеалу.";
        formStatus.classList.add("is-visible");
        contactForm.reset();

        if (statusTimerId) {
            window.clearTimeout(statusTimerId);
        }

        statusTimerId = window.setTimeout(() => {
            formStatus.classList.remove("is-visible");
        }, 5000);
    });
}

function initRevealAnimations() {
    if (!revealItems.length) {
        return;
    }

    if (!("IntersectionObserver" in window)) {
        revealItems.forEach((item) => item.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver(handleRevealEntries, {
        threshold: 0.18
    });

    revealItems.forEach((item) => observer.observe(item));

    function handleRevealEntries(entries, observerInstance) {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            entry.target.classList.add("is-visible");
            observerInstance.unobserve(entry.target);
        });
    }
}
