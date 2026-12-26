

const cards = [
    {
        number: "01",
        category: "THE PERSON BEHIND THE SCREEN",
        title: "A little about me",
        description: "The person, the journey and everything in between.",
        symbol: "♡",
        body: [
            "Hi, I'm Qhamkile Mkhize, a Computer Science and Statistics student at the University of the Western Cape.",
            "I'm curious about how technology can solve real problems. I enjoy learning, exploring new ideas and turning some of those ideas into actual projects.",
            "Outside the classroom, I'm interested in leadership, community building and creating opportunities for other students."
        ]
    },
    {
        number: "02",
        category: "WHAT I'M INTO",
        title: "My interests",
        description: "Technology, data, creativity and a little bit of everything.",
        symbol: "✳",
        body: [
            "I'm particularly interested in artificial intelligence, machine learning, data science and software development.",
            "I enjoy exploring how technology and data can be used to build useful solutions, especially in areas that affect people's everyday lives."
        ]
    },
    {
        number: "03",
        category: "THINGS I'VE BUILT",
        title: "My projects",
        description: "Ideas that made it out of my head and into the real world.",
        symbol: "✧",
        body: [
            "TECH BUDDIES CONNECT",
            "A student-focused platform designed to help university students discover technology events and connect with other students attending them.",
            "It grew from noticing how difficult it can be to find scattered event information and how intimidating it can feel to attend events alone.",
            "More projects and experiments on my GitHub: github.com/Khyu21"
        ]
    },
    {
        number: "04",
        category: "BEYOND THE CLASSROOM",
        title: "Experience",
        description: "Leadership, volunteering and showing up.",
        symbol: "☆",
        body: [
            "AWS CLOUD CLUB - HEAD OF PARTNERSHIPS",
            "Working towards stronger connections between students and the technology industry.",
            "BABESGOTBYTES",
            "Participated in a technology camp and contributed to the development team.",
            "ONE YOUNG WORLD",
            "Volunteered at the summit and gained experience in an international environment."
        ]
    },
    {
        number: "05",
        category: "MILESTONES",
        title: "Achievements",
        description: "Little reminders that the hard work is adding up.",
        symbol: "✿",
        body: [
            "MASTERCARD FOUNDATION SCHOLAR",
            "A scholarship opportunity supporting my university journey.",
            "VOLUNTEER CERTIFICATE",
            "Recognized for my contributions to the One Young World Summit and GDG Cape Town. DEVFEST.",
            "ACADEMIC GROWTH",
            "Continuously working towards improving my academic performance while exploring opportunities beyond university."
        ]
    },
    {
        number: "06",
        category: "LET'S CONNECT",
        title: "Say hello!",
        description: "Have an opportunity, an idea or just want to connect?",
        symbol: "♡",
        body: [
            "I'd love to connect with people working in technology, data, innovation and community development.",
            "Whether it's a collaboration, an interesting opportunity or simply a conversation, feel free to reach out.",
            "EMAIL: mkhizeqhamkile726@gmail.com",
            "LINKEDIN: linkedin.com/in/qhamkile-mkhize",
            "GITHUB: github.com/Khyu21"
        ]
    }
];

const stack = document.getElementById("card-stack");
const skipButton = document.getElementById("skip-btn");
const viewButton = document.getElementById("view-btn");
const count = document.getElementById("deck-count");

const modal = document.getElementById("card-modal");
const modalTitle = document.getElementById("modal-title");
const modalCategory = document.getElementById("modal-category");
const modalBody = document.getElementById("modal-body");
const modalNext = document.getElementById("modal-next");
const readingCount = document.getElementById("reading-count");

let deck = [...cards];
let currentCard = 0;
let isAnimating = false;

// CREATE THE CARDS

function renderCards() {
    stack.innerHTML = "";

    deck.forEach((card, index) => {
        const element = document.createElement("article");

        element.className = "portfolio-card";

        element.innerHTML = `
            <div>
                <span class="card-number">${card.number} / 06</span>
                <span class="card-symbol">${card.symbol}</span>
            </div>

            <div>
                <h3>${card.title}</h3>
                <p>${card.description}</p>
            </div>

            <div class="card-bottom">
                <span>${card.category}</span>
                <span>QM. ♡</span>
            </div>
        `;

        element.style.zIndex = deck.length - index;

        if (index > 0) {
            element.style.transform =
                `translate(${index * 8}px, ${index * 8}px) rotate(${index % 2 === 0 ? 2 : -2}deg)`;
        }

        // Only the top card can be dragged.
        if (index === 0) {
            addSwipeEvents(element);
        }

        stack.appendChild(element);
    });

    count.textContent =
        `${String(currentCard + 1).padStart(2, "0")} / 06`;
}

// MOVE A CARD TO THE BACK OF THE DECK

function finishSkip() {
    deck.push(deck.shift());

    currentCard = (currentCard + 1) % cards.length;

    isAnimating = false;
    renderCards();
}

function skipCard() {
    if (isAnimating || modal.classList.contains("active")) return;

    const topCard = stack.firstElementChild;

    if (!topCard) return;

    isAnimating = true;

    topCard.style.transform = "translateX(-130%) rotate(-18deg)";
    topCard.style.opacity = "0";

    setTimeout(finishSkip, 350);
}

// OPEN THE READING VIEW


function populateReadingView(card) {
    modalCategory.textContent = card.category;
    modalTitle.textContent = card.title;

    modalBody.innerHTML = "";

    card.body.forEach(paragraph => {
        const p = document.createElement("p");

        if (paragraph.startsWith("EMAIL:")) {
            const link = document.createElement("a");
            link.href = "mailto:mkhizeqhamkile726@gmail.com";
            link.textContent = "mkhizeqhamkile726@gmail.com";
            p.append("EMAIL: ", link);
        }

        else if (paragraph.startsWith("LINKEDIN:")) {
            const link = document.createElement("a");
            link.href = "https://www.linkedin.com/in/qhamkile-mkhize/";
            link.textContent = "linkedin.com/in/qhamkile-mkhize";
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            p.append("LINKEDIN: ", link);
        }

        else if (paragraph.startsWith("GITHUB:")) {
            const link = document.createElement("a");
            link.href = "https://github.com/Khyu21";
            link.textContent = "github.com/Khyu21";
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            p.append("GITHUB: ", link);
        }

        else {
            p.textContent = paragraph;

            if (
                paragraph === paragraph.toUpperCase() &&
                paragraph.length < 45
            ) {
                p.classList.add("reading-label");
            }
        }

        modalBody.appendChild(p);
    });

    readingCount.textContent = `${card.number} / 06`;
}

function viewCard() {
    if (isAnimating || modal.classList.contains("active")) return;

    const topCard = stack.firstElementChild;

    if (!topCard) return;

    isAnimating = true;

    topCard.style.transform = "translateX(130%) rotate(18deg)";
    topCard.style.opacity = "0";

    setTimeout(() => {
        populateReadingView(deck[0]);

        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");

        isAnimating = false;
    }, 300);
}

// CONTINUE TO THE NEXT CARD WHILE READING

function nextReadingCard() {
    if (isAnimating) return;

    deck.push(deck.shift());

    currentCard = (currentCard + 1) % cards.length;

    renderCards();

    // Show the next card without making the visitor
    // close the reading view first.
    modalContentTransition();
}

function modalContentTransition() {
    const content = document.querySelector(".modal-content");

    content.classList.add("changing");

    setTimeout(() => {
        populateReadingView(deck[0]);
        content.classList.remove("changing");
    }, 180);
}

// CLOSE THE READING VIEW

function closeModal() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
}

// SWIPE AND DRAG INTERACTION

function addSwipeEvents(card) {
    let startX = 0;
    let currentX = 0;
    let dragging = false;

    card.addEventListener("pointerdown", event => {
        if (isAnimating || modal.classList.contains("active")) return;

        startX = event.clientX;
        currentX = startX;
        dragging = true;

        card.classList.add("dragging");
        card.setPointerCapture(event.pointerId);
    });

    card.addEventListener("pointermove", event => {
        if (!dragging) return;

        currentX = event.clientX;

        const distance = currentX - startX;

        card.style.transform =
            `translateX(${distance}px) rotate(${distance * 0.04}deg)`;
    });

    card.addEventListener("pointerup", () => {
        if (!dragging) return;

        dragging = false;
        card.classList.remove("dragging");

        const distance = currentX - startX;

        if (distance < -80) {
            skipCard();
        } else if (distance > 80) {
            viewCard();
        } else {
            card.style.transform = "";
        }
    });

    card.addEventListener("pointercancel", () => {
        dragging = false;
        card.classList.remove("dragging");
        card.style.transform = "";
    });
}

// BUTTONS

skipButton.addEventListener("click", skipCard);
viewButton.addEventListener("click", viewCard);

document.getElementById("close-modal")
    .addEventListener("click", closeModal);

modalNext.addEventListener("click", nextReadingCard);

// CLICK OUTSIDE TO CLOSE

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeModal();
    }
});

// KEYBOARD NAVIGATION

document.addEventListener("keydown", event => {
    if (modal.classList.contains("active")) {
        if (event.key === "Escape") {
            closeModal();
        } else if (event.key === "ArrowRight") {
            nextReadingCard();
        }

        return;
    }

    if (event.key === "ArrowLeft") {
        skipCard();
    } else if (event.key === "ArrowRight") {
        viewCard();
    }
});

// INITIAL DISPLAY

renderCards();
