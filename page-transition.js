
const openPortfolioButton = document.getElementById("open-portfolio");

openPortfolioButton.addEventListener("click", event => {
    event.preventDefault();

    // Prevent the visitor from clicking repeatedly.
    if (document.querySelector(".page-turn-overlay")) return;

    const destination = openPortfolioButton.href;
    const originalPage = document.getElementById("page-shell");

    // Create the transition layer.
    const overlay = document.createElement("div");
    overlay.className = "page-turn-overlay";

    // Load the cards page underneath the turning page.
    const nextPage = document.createElement("iframe");
    nextPage.className = "page-turn-underlay";
    nextPage.src = destination;
    nextPage.title = "My portfolio cards";

    // Create the page that will physically turn.
    const sheet = document.createElement("div");
    sheet.className = "page-turn-sheet";

    // Front of the turning page.
    const front = document.createElement("div");
    front.className = "page-turn-front";

    const pageCopy = originalPage.cloneNode(true);
    pageCopy.removeAttribute("id");

    front.appendChild(pageCopy);

    // Reverse side of the page.
    const back = document.createElement("div");
    back.className = "page-turn-back";

    sheet.appendChild(front);
    sheet.appendChild(back);

    overlay.appendChild(nextPage);
    overlay.appendChild(sheet);

    document.body.appendChild(overlay);

    // Navigate after the animation completes.
    sheet.addEventListener("animationend", () => {
        window.location.href = destination;
    }, { once: true });
});
