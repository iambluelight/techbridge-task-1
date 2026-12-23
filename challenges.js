/* ===== TechBridge Challenge Hub (Task 5) ===== */

/* ----- 1. The challenge data ----- */
const challenges = [
    {
        id: 1,
        name: "Monthly Sales Analysis",
        track: "data",
        difficulty: "Beginner",
        description: "Clean and explore a small monthly sales dataset to find the best-selling products and the strongest months.",
        outcome: "A short summary table and a chart showing which products and months performed best.",
        objective: "Analyse a small sales dataset and identify the products and months that bring in the most revenue.",
        skills: ["Data cleaning", "Sorting and filtering", "Basic charts"],
        tools: ["Excel or Google Sheets"],
        produce: "A cleaned spreadsheet, a summary table, one chart and three written insights.",
        time: "3 to 4 hours"
    },
    {
        id: 2,
        name: "Personal Expense Analysis",
        track: "data",
        difficulty: "Beginner",
        description: "Organise a month of spending records into categories and find out where the money goes.",
        outcome: "A simple expense report showing spending by category and the biggest cost areas.",
        objective: "Group expenses into categories and work out totals and percentages for each one.",
        skills: ["Data entry and formatting", "Formulas (SUM, percentages)", "Pivot tables"],
        tools: ["Excel or Google Sheets"],
        produce: "A categorised expense sheet, a pivot table and a short written summary.",
        time: "2 to 3 hours"
    },
    {
        id: 3,
        name: "Customer Churn Analysis",
        track: "data",
        difficulty: "Intermediate",
        description: "Study customer records to find out which kinds of customers are most likely to stop using a service.",
        outcome: "A short report that explains the main reasons customers leave, supported by charts.",
        objective: "Compare customers who stayed with those who left and identify patterns behind churn.",
        skills: ["Data cleaning", "Grouping and comparing data", "Data visualisation", "Writing insights"],
        tools: ["Excel or Python (pandas)"],
        produce: "A cleaned dataset, at least three charts and a one-page findings summary.",
        time: "5 to 6 hours"
    },
    {
        id: 4,
        name: "Business Performance Dashboard",
        track: "data",
        difficulty: "Advanced",
        description: "Combine sales, cost and customer data into one dashboard that a manager could use to make decisions.",
        outcome: "An interactive dashboard that presents the company's monthly performance at a glance.",
        objective: "Design a dashboard that answers key business questions about revenue, costs and customers.",
        skills: ["Data modelling", "KPIs and metrics", "Dashboard design", "Storytelling with data"],
        tools: ["Power BI, Tableau or Excel"],
        produce: "A finished dashboard with filters, key metrics and a short explanation of what it shows.",
        time: "8 to 10 hours"
    },
    {
        id: 5,
        name: "Responsive Landing Page",
        track: "web",
        difficulty: "Beginner",
        description: "Build a clean one-page website for a small business that looks good on both phones and laptops.",
        outcome: "A responsive landing page with a header, a few sections and a clear call-to-action button.",
        objective: "Practise structuring a page with HTML and making it responsive with CSS.",
        skills: ["Semantic HTML", "CSS layout (Flexbox)", "Media queries"],
        tools: ["HTML, CSS and a code editor"],
        produce: "A finished landing page, published on GitHub Pages and tested on phone and desktop.",
        time: "3 to 4 hours"
    },
    {
        id: 6,
        name: "Personal Profile Page",
        track: "web",
        difficulty: "Beginner",
        description: "Create a simple page that introduces you: who you are, your skills and how to contact you.",
        outcome: "A neat profile page with your photo, a short bio, a skills list and contact links.",
        objective: "Learn to structure content, style text and images, and keep a consistent colour scheme.",
        skills: ["HTML structure", "Typography and colours", "Links and images"],
        tools: ["HTML, CSS and a code editor"],
        produce: "A finished profile page with at least three sections, working links and a responsive layout.",
        time: "2 to 3 hours"
    },
    {
        id: 7,
        name: "Contact Form with Validation",
        track: "web",
        difficulty: "Intermediate",
        description: "Build a contact form that checks what the visitor types and shows helpful messages before sending.",
        outcome: "A working form that stops empty or incorrect entries and shows a success message.",
        objective: "Use JavaScript to respond to what the user does in a form.",
        skills: ["HTML forms", "JavaScript events", "Conditional logic", "DOM manipulation"],
        tools: ["HTML, CSS and JavaScript"],
        produce: "A styled form with name, email and message fields, error messages and a success message.",
        time: "4 to 5 hours"
    },
    {
        id: 8,
        name: "Interactive Product Page",
        track: "web",
        difficulty: "Advanced",
        description: "Build a product page where visitors can pick options, change quantity and see the price update.",
        outcome: "A product page that updates the price and a cart count without refreshing the page.",
        objective: "Combine layout, data and JavaScript to build a page that feels like a real shop.",
        skills: ["JavaScript arrays and objects", "DOM manipulation", "Responsive design", "Code organisation"],
        tools: ["HTML, CSS and JavaScript"],
        produce: "A complete product page with options, a quantity selector, a live price and a cart counter.",
        time: "8 to 10 hours"
    }
];

const trackNames = {
    data: "Data Analytics",
    web: "Web Development"
};

/* ----- 2. Page elements and current filter choices ----- */
const challengeGrid = document.getElementById("challenge-grid");
const resultsCount = document.getElementById("results-count");
const noResults = document.getElementById("no-results");
const filterButtons = document.querySelectorAll(".filter-btn");
const resetButton = document.getElementById("reset-filters");
const modal = document.getElementById("challenge-modal");
const modalBody = document.getElementById("modal-body");
const modalClose = document.getElementById("modal-close");

let selectedTrack = "all";
let selectedDifficulty = "all";
let lastClickedButton = null;

/* ----- 3. Show the challenges that match the filters ----- */
function displayChallenges() {
    const visible = challenges.filter(function (challenge) {
        const trackMatch = selectedTrack === "all" || challenge.track === selectedTrack;
        const difficultyMatch = selectedDifficulty === "all" || challenge.difficulty === selectedDifficulty;
        return trackMatch && difficultyMatch;
    });

    challengeGrid.innerHTML = "";

    visible.forEach(function (challenge) {
        const card = document.createElement("article");
        card.className = "challenge-card " + challenge.track;
        card.innerHTML = `
            <div class="challenge-tags">
                <span class="tag tag-track">${trackNames[challenge.track]}</span>
                <span class="tag tag-${challenge.difficulty.toLowerCase()}">${challenge.difficulty}</span>
            </div>
            <h3>${challenge.name}</h3>
            <p>${challenge.description}</p>
            <p class="challenge-outcome"><strong>Expected outcome:</strong> ${challenge.outcome}</p>
            <button type="button" class="btn challenge-btn" data-id="${challenge.id}">View Challenge</button>
        `;
        challengeGrid.appendChild(card);
    });

    resultsCount.textContent = "Showing " + visible.length + " of " + challenges.length + " challenges";
    noResults.hidden = visible.length !== 0;
}

/* ----- 4. Highlight the active filter buttons ----- */
function updateFilterButtons() {
    filterButtons.forEach(function (button) {
        let chosenValue;

        if (button.dataset.type === "track") {
            chosenValue = selectedTrack;
        } else {
            chosenValue = selectedDifficulty;
        }

        if (button.dataset.value === chosenValue) {
            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");
        } else {
            button.classList.remove("active");
            button.setAttribute("aria-pressed", "false");
        }
    });
}

/* ----- 5. Filter buttons and reset button ----- */
filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        if (button.dataset.type === "track") {
            selectedTrack = button.dataset.value;
        } else {
            selectedDifficulty = button.dataset.value;
        }
        updateFilterButtons();
        displayChallenges();
    });
});

resetButton.addEventListener("click", function () {
    selectedTrack = "all";
    selectedDifficulty = "all";
    updateFilterButtons();
    displayChallenges();
});

/* ----- 6. The challenge details popup (modal) ----- */
function openModal(challengeId) {
    const challenge = challenges.find(function (item) {
        return item.id === challengeId;
    });

    const skillsList = challenge.skills.map(function (skill) {
        return "<li>" + skill + "</li>";
    }).join("");

    const toolsList = challenge.tools.map(function (tool) {
        return "<li>" + tool + "</li>";
    }).join("");

    modalBody.innerHTML = `
        <div class="challenge-tags">
            <span class="tag tag-track">${trackNames[challenge.track]}</span>
            <span class="tag tag-${challenge.difficulty.toLowerCase()}">${challenge.difficulty}</span>
        </div>
        <h3 id="modal-title">${challenge.name}</h3>

        <h4>Objective</h4>
        <p>${challenge.objective}</p>

        <div class="modal-columns">
            <div>
                <h4>Skills required</h4>
                <ul>${skillsList}</ul>
            </div>
            <div>
                <h4>Tools</h4>
                <ul>${toolsList}</ul>
            </div>
        </div>

        <h4>What you need to produce</h4>
        <p>${challenge.produce}</p>

        <h4>Expected result</h4>
        <p>${challenge.outcome}</p>

        <p class="modal-time"><strong>Estimated time:</strong> ${challenge.time}</p>

        <a href="https://forms.gle/8EbdSy5ttGfLZfjv5" class="btn" target="_blank" rel="noopener noreferrer">Apply to Join TechBridge</a>
    `;

    modal.hidden = false;
    document.body.classList.add("modal-open");
    modalClose.focus();
}

function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");

    if (lastClickedButton) {
        lastClickedButton.focus();
    }
}

challengeGrid.addEventListener("click", function (event) {
    const button = event.target.closest(".challenge-btn");

    if (button) {
        lastClickedButton = button;
        openModal(Number(button.dataset.id));
    }
});

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modal.hidden) {
        closeModal();
    }
});

/* ----- 7. Start: show all challenges ----- */
displayChallenges();