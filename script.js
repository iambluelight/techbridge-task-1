const internshipTracks = {
    data: {
        title: "Data Analytics Internship",
        description: "Develop data analysis skills through eight hands-on projects.",
        tasks: [
            {
                number: 1,
                title: "Data Cleaning Basics",
                day: "Day 1",
                description: "Clean a messy dataset using Google Sheets or Excel. Identify and fix duplicate rows, blank cells, inconsistent formatting, and incorrect data types.",
                difficulty: "Beginner"
            },
            {
                number: 2,
                title: "Formulas & Pivot Tables",
                day: "Day 4",
                description: "Use spreadsheet formulas and Pivot Tables to answer questions and extract useful insights from a dataset.",
                difficulty: "Beginner"
            },
            {
                number: 3,
                title: "Data Visualization",
                day: "Day 8",
                description: "Create charts and a simple dashboard that communicate useful insights from a dataset.",
                difficulty: "Beginner → Intermediate"
            },
            {
                number: 4,
                title: "Introduction to SQL",
                day: "Day 11",
                description: "Practice basic SQL queries and use them to answer real-world questions about data.",
                difficulty: "Beginner → Intermediate"
            },
            {
                number: 5,
                title: "SQL Joins & Aggregations",
                day: "Day 15",
                description: "Use JOIN, GROUP BY and aggregate functions such as COUNT, SUM and AVG to analyze information across multiple tables.",
                difficulty: "Intermediate"
            },
            {
                number: 6,
                title: "Lookup Functions & Data Wrangling",
                day: "Day 19",
                description: "Use VLOOKUP or XLOOKUP to combine related datasets and handle data mismatches.",
                difficulty: "Intermediate"
            },
            {
                number: 7,
                title: "Mini Analysis Project",
                day: "Day 22",
                description: "Complete a small end-to-end analysis involving data cleaning, formulas, Pivot Tables, charts and recommendations.",
                difficulty: "Intermediate"
            },
            {
                number: 8,
                title: "Capstone Project",
                day: "Day 26",
                description: "Complete a larger project combining spreadsheet analysis and SQL using at least two related tables.",
                difficulty: "Intermediate"
            }
        ]
    },
    web: {
        title: "Web Development Internship",
        description: "Build web development skills through eight hands-on projects.",
        tasks: [
            {
                number: 1,
                title: "Build the TechBridge Homepage",
                day: "Day 1",
                description: "Create the first version of the TechBridge website using HTML and CSS.",
                difficulty: "Beginner"
            },
            {
                number: 2,
                title: "Build the TechBridge Programs Experience",
                day: "Day 4",
                description: "Create a Programs experience presenting TechBridge's available learning programs.",
                difficulty: "Beginner"
            },
            {
                number: 3,
                title: "Build the Internship Tasks Experience",
                day: "Day 8",
                description: "Create an interface that presents the TechBridge internship tasks and helps users understand the internship journey.",
                difficulty: "Beginner → Intermediate"
            },
            {
                number: 4,
                title: "Build an Interactive Internship Roadmap",
                day: "Day 11",
                description: "Use JavaScript to allow visitors to switch between the Data Analytics and Web Development internship tracks.",
                difficulty: "Beginner → Intermediate"
            },
            {
                number: 5,
                title: "Build the Intern Registration Experience",
                day: "Day 15",
                description: "Create a professional registration and onboarding interface for TechBridge interns.",
                difficulty: "Intermediate"
            },
            {
                number: 6,
                title:  "Build the Task Submission System",
                day: "Day 19",
                description: "Create an interface through which interns can prepare and submit their task work.",
                difficulty: "Intermediate"
            },
            {
                number: 7,
                title: "Build the Intern Dashboard",
                day: "Day 22",
                description: "Create a dashboard where an intern can view their profile, progress, tasks and submissions.",
                difficulty: "Intermediate"
            },
            {
                number: 8,
                title: "Build the Complete TechBridge Internship Platform",
                day: "Day 26",
                description: "Combine the different components created during the internship into a complete TechBridge platform.",
                difficulty: "Intermediate"
            }
        ]
    },
};

// ----- Variables -----
let currentTrack = "data";                         // the track being viewed
const trackButtons = document.querySelectorAll(".track-btn");

// ----- Function: show one track on the page -----
function displayTrack(track) {
    let selectedTrack;
    let trackName;

    // Conditional logic: decide which track to show
    if (track === "data") {
        selectedTrack = internshipTracks.data;
        trackName = "Data Analytics";
    } else {
        selectedTrack = internshipTracks.web;
        trackName = "Web Development";
    }

    currentTrack = track;

    // Update the text on the page
    document.getElementById("current-track").textContent = trackName;
    document.getElementById("track-title").textContent = selectedTrack.title;
    document.getElementById("track-description").textContent = selectedTrack.description;

    // Highlight the selected button
    trackButtons.forEach(function (button) {
        if (button.dataset.track === track) {
            button.classList.add("active");
        } else {
            button.classList.remove("active");
        }
    });

    // Day-by-day progression strip
    const journey = document.getElementById("journey");
    journey.innerHTML = "";
    selectedTrack.tasks.forEach(function (task) {
        journey.innerHTML += `
            <li>
                <small>Task ${task.number}</small>
                <strong>${task.day}</strong>
            </li>
        `;
    });

    // Find the task container and clear it
    const taskGrid = document.getElementById("task-grid");
    taskGrid.innerHTML = "";

    // Generate and display the task cards
    selectedTrack.tasks.forEach(function (task) {
        taskGrid.innerHTML += `
            <div class="task-card">
                <span class="task-number">Task ${task.number}</span>
                <h4>${task.title}</h4>
                <p class="task-day">${task.day}</p>
                <p>${task.description}</p>
                <p class="task-difficulty">${task.difficulty}</p>
            </div>
        `;
    });
}

// ----- Event listeners: react when a button is clicked -----
trackButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        displayTrack(button.dataset.track);
    });
});

// Show the first track when the page opens
displayTrack(currentTrack);
