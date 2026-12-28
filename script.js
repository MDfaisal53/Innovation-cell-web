/* =========================================
   MOBILE MENU
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("show");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("show")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }

});


/* Close mobile menu after clicking */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


/* =========================================
   JOIN FORM
========================================= */

const joinForm = document.getElementById("joinForm");

joinForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert(
        "Thank you for joining the APJ Abdul Kalam Innovation Cell! 🚀"
    );

    joinForm.reset();

});


/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements = document.querySelectorAll(
    ".program-card, .event-card, .project-card, .team-card, .feature"
);

const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },
    {
        threshold: 0.15
    }
);


revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(25px)";
    element.style.transition = "opacity 0.6s ease, transform 0.6s ease";

    observer.observe(element);

});
/* =========================================
   INNOVATION IMAGE SLIDER
========================================= */

const slides = document.querySelectorAll(".innovation-slider .slide");
const dots = document.querySelectorAll(".innovation-slider .dot");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentSlide = 0;
let slideInterval;


/* =========================================
   SHOW SLIDE
========================================= */

function showSlide(index) {

    if (index >= slides.length) {
        currentSlide = 0;
    } 
    else if (index < 0) {
        currentSlide = slides.length - 1;
    } 
    else {
        currentSlide = index;
    }

    /* Remove active class */

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });


    /* Add active class */

    slides[currentSlide].classList.add("active");

    dots[currentSlide].classList.add("active");
}


/* =========================================
   NEXT SLIDE
========================================= */

function nextSlide() {
    showSlide(currentSlide + 1);
}


/* =========================================
   PREVIOUS SLIDE
========================================= */

function previousSlide() {
    showSlide(currentSlide - 1);
}


/* =========================================
   BUTTON EVENTS
========================================= */

nextBtn.addEventListener("click", () => {

    nextSlide();

    restartSlider();

});


prevBtn.addEventListener("click", () => {

    previousSlide();

    restartSlider();

});


/* =========================================
   DOT NAVIGATION
========================================= */

dots.forEach(dot => {

    dot.addEventListener("click", () => {

        const slideNumber = parseInt(
            dot.getAttribute("data-slide")
        );

        showSlide(slideNumber);

        restartSlider();

    });

});


/* =========================================
   AUTOMATIC SLIDER
========================================= */

function startSlider() {

    slideInterval = setInterval(() => {

        nextSlide();

    }, 5000);

}


/* =========================================
   RESTART SLIDER
========================================= */

function restartSlider() {

    clearInterval(slideInterval);

    startSlider();

}


/* =========================================
   START SLIDER
========================================= */

showSlide(0);

startSlider();
/* =========================================
   ADD NEW PROJECT
========================================= */

const openProjectForm = document.getElementById("openProjectForm");
const closeProjectForm = document.getElementById("closeProjectForm");
const projectModal = document.getElementById("projectModal");
const projectForm = document.getElementById("projectForm");

const projectGrid = document.querySelector(".project-grid");


/* OPEN PROJECT FORM */

openProjectForm.addEventListener("click", () => {

    projectModal.classList.add("show");

    document.body.style.overflow = "hidden";

});


/* CLOSE PROJECT FORM */

closeProjectForm.addEventListener("click", () => {

    projectModal.classList.remove("show");

    document.body.style.overflow = "";

});


/* CLOSE WHEN CLICKING OUTSIDE */

projectModal.addEventListener("click", (event) => {

    if (event.target === projectModal) {

        projectModal.classList.remove("show");

        document.body.style.overflow = "";

    }

});


/* ESCAPE KEY */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        projectModal.classList.remove("show");

        document.body.style.overflow = "";

    }

});


/* SUBMIT PROJECT */

projectForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const projectName =
        document.getElementById("projectName").value;

    const projectTeam =
        document.getElementById("projectTeam").value;

    const projectDescription =
        document.getElementById("projectDescription").value;

    const projectImage =
        document.getElementById("projectImage").files[0];

    const projectLink =
        document.getElementById("projectLink").value;


    /* CHECK IMAGE */

    if (!projectImage) {

        alert("Please select a project image.");

        return;

    }


    /* CREATE IMAGE URL */

    const imageURL = URL.createObjectURL(projectImage);


    /* CREATE NEW PROJECT CARD */

    const newProject = document.createElement("div");

    newProject.className = "project-card new-project-card";


    newProject.innerHTML = `

        <div class="project-image">

            <img
                src="${imageURL}"
                alt="${projectName}"
            >

        </div>


        <div class="project-content">

            <h3>${projectName}</h3>

            <p>
                ${projectDescription}
            </p>


            <div class="project-footer">

                <span>

                    <i class="fa-solid fa-users"></i>

                    ${projectTeam}

                </span>


                ${
                    projectLink
                    ?
                    `<a href="${projectLink}"
                        target="_blank"
                        rel="noopener noreferrer">

                        <i class="fa-solid fa-arrow-up-right-from-square"></i>

                    </a>`
                    :
                    `<span>
                        <i class="fa-solid fa-lightbulb"></i>
                    </span>`
                }

            </div>

        </div>

    `;


    /* ADD CARD TO PROJECT GRID */

    projectGrid.appendChild(newProject);


    /* CLOSE MODAL */

    projectModal.classList.remove("show");

    document.body.style.overflow = "";


    /* RESET FORM */

    projectForm.reset();


    /* SUCCESS MESSAGE */

    alert(
        "Project added successfully! 🚀"
    );

});