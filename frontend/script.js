
// ==========================================
// STUDENTHUB - COMPLETE JAVASCRIPT
// ==========================================


// ==========================================
// 1. NAVIGATION AND HOMEPAGE
// ==========================================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        const target = link.getAttribute("href");

        if (target === "#") {
            event.preventDefault();

            if (link.textContent.trim() === "Home") {
                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            } else {
                alert("About StudentHub - Your student productivity platform!");
            }
        }

    });

});


// Get Started Button

document.querySelector(".get-started-btn")
    .addEventListener("click", function() {

        document.querySelector(".features").scrollIntoView({
            behavior: "smooth"
        });

    });


// Login Button

document.querySelector(".login-btn")
    .addEventListener("click", function() {

        alert("Login functionality is coming soon!");

    });


// ==========================================
// 2. ASSIGNMENT MANAGER
// ==========================================

const assignmentInput = document.getElementById("assignmentInput");
const assignmentDate = document.getElementById("assignmentDate");
const addAssignmentBtn = document.getElementById("addAssignmentBtn");
const assignmentList = document.getElementById("assignmentList");

let assignments = [];

try {
    assignments = JSON.parse(
        localStorage.getItem("studentHubAssignments")
    ) || [];
} catch (error) {
    assignments = [];
}


// Save assignments

function saveAssignments() {
    localStorage.setItem(
        "studentHubAssignments",
        JSON.stringify(assignments)
    );
}


// Display assignments

function displayAssignments() {

    assignmentList.innerHTML = "";

    if (assignments.length === 0) {
        assignmentList.innerHTML =
            '<p class="empty-message">No assignments added yet.</p>';
    }

    assignments.forEach(function(assignment) {

        const item = document.createElement("div");
        item.className = "assignment-item";

        if (assignment.completed) {
            item.classList.add("completed");
        }

        const info = document.createElement("div");
        info.className = "assignment-info";

        const title = document.createElement("strong");
        title.textContent = assignment.name;

        const date = document.createElement("small");

        if (assignment.date) {
            const parts = assignment.date.split("-");

            const formattedDate = new Date(
                Number(parts[0]),
                Number(parts[1]) - 1,
                Number(parts[2])
            );

            date.textContent = "Deadline: " +
                formattedDate.toLocaleDateString("en-IN");
        } else {
            date.textContent = "No deadline";
        }

        info.appendChild(title);
        info.appendChild(date);

        const actions = document.createElement("div");
        actions.className = "assignment-actions";

        const completeBtn = document.createElement("button");
        completeBtn.className = "complete-btn";
        completeBtn.textContent = assignment.completed
            ? "Completed"
            : "Complete";

        completeBtn.addEventListener("click", function() {

            assignment.completed = !assignment.completed;

            saveAssignments();
            displayAssignments();

        });

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {

            assignments = assignments.filter(function(a) {
                return a.id !== assignment.id;
            });

            saveAssignments();
            displayAssignments();

        });

        actions.appendChild(completeBtn);
        actions.appendChild(deleteBtn);

        item.appendChild(info);
        item.appendChild(actions);

        assignmentList.appendChild(item);

    });

    updateDashboard();
}


// Add assignment

addAssignmentBtn.addEventListener("click", function() {

    const name = assignmentInput.value.trim();
    const date = assignmentDate.value;

    if (name === "") {
        alert("Please enter an assignment name!");
        return;
    }

    if (date) {
        const selectedDate = new Date(date + "T00:00:00");
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            alert("Please select today or a future deadline!");
            return;
        }
    }

    assignments.push({
        id: Date.now(),
        name: name,
        date: date,
        completed: false
    });

    saveAssignments();
    displayAssignments();

    assignmentInput.value = "";
    assignmentDate.value = "";

});


// ==========================================
// 3. ATTENDANCE TRACKER
// ==========================================

const subjectInput = document.getElementById("subjectInput");
const addSubjectBtn = document.getElementById("addSubjectBtn");
const subjectList = document.getElementById("subjectList");

let subjects = [];

try {
    subjects = JSON.parse(
        localStorage.getItem("studentHubSubjects")
    ) || [];
} catch (error) {
    subjects = [];
}


// Save subjects

function saveSubjects() {
    localStorage.setItem(
        "studentHubSubjects",
        JSON.stringify(subjects)
    );
}


// Display subjects

function displaySubjects() {

    subjectList.innerHTML = "";

    if (subjects.length === 0) {
        subjectList.innerHTML =
            '<p class="empty-message">No subjects added yet.</p>';
    }

    subjects.forEach(function(subject) {

        const item = document.createElement("div");
        item.className = "subject-item";

        const info = document.createElement("div");
        info.className = "subject-info";

        const title = document.createElement("strong");
        title.textContent = subject.name;

        const percentage = subject.total === 0
            ? 0
            : Math.round(
                (subject.present / subject.total) * 100
            );

        const details = document.createElement("small");

        details.textContent =
            "Present: " + subject.present +
            " | Total Classes: " + subject.total +
            " | Attendance: " + percentage + "%";

        info.appendChild(title);
        info.appendChild(details);


        // Present button

        const presentBtn = document.createElement("button");
        presentBtn.className = "present-btn";
        presentBtn.textContent = "Present";

        presentBtn.addEventListener("click", function() {

            subject.total++;
            subject.present++;

            saveSubjects();
            displaySubjects();

        });


        // Absent button

        const absentBtn = document.createElement("button");
        absentBtn.className = "absent-btn";
        absentBtn.textContent = "Absent";

        absentBtn.addEventListener("click", function() {

            subject.total++;

            saveSubjects();
            displaySubjects();

        });


        // Remove subject button

        const removeBtn = document.createElement("button");
        removeBtn.className = "remove-subject-btn";
        removeBtn.textContent = "Remove";

        removeBtn.addEventListener("click", function() {

            subjects = subjects.filter(function(s) {
                return s.id !== subject.id;
            });

            saveSubjects();
            displaySubjects();

        });


        const actions = document.createElement("div");
        actions.className = "subject-actions";

        actions.appendChild(presentBtn);
        actions.appendChild(absentBtn);
        actions.appendChild(removeBtn);

        item.appendChild(info);
        item.appendChild(actions);

        subjectList.appendChild(item);

    });

    updateAttendanceSummary();
}


// Add subject

addSubjectBtn.addEventListener("click", function() {

    const name = subjectInput.value.trim();

    if (name === "") {
        alert("Please enter a subject name!");
        return;
    }

    subjects.push({
        id: Date.now(),
        name: name,
        total: 0,
        present: 0
    });

    saveSubjects();
    displaySubjects();

    subjectInput.value = "";

});


// Update attendance summary

function updateAttendanceSummary() {

    let totalClasses = 0;
    let classesAttended = 0;

    subjects.forEach(function(subject) {

        totalClasses += subject.total;
        classesAttended += subject.present;

    });

    const percentage = totalClasses === 0
        ? 0
        : Math.round(
            (classesAttended / totalClasses) * 100
        );

    document.getElementById("totalClasses").textContent =
        totalClasses;

    document.getElementById("classesAttended").textContent =
        classesAttended;

    document.getElementById("attendancePercentage").textContent =
        percentage + "%";

    document.querySelector(
        ".stat-card:nth-child(3) h3"
    ).textContent = percentage + "%";
}


// ==========================================
// 4. SUBJECT NOTES MANAGER
// ==========================================

const noteTitle = document.getElementById("noteTitle");
const noteSubject = document.getElementById("noteSubject");
const noteContent = document.getElementById("noteContent");

const saveNoteBtn = document.getElementById("saveNoteBtn");
const notesList = document.getElementById("notesList");

let notes = [];

try {
    notes = JSON.parse(
        localStorage.getItem("studentHubNotes")
    ) || [];
} catch (error) {
    notes = [];
}


// Save notes

function saveNotes() {

    localStorage.setItem(
        "studentHubNotes",
        JSON.stringify(notes)
    );

}


// Display notes

function displayNotes() {

    notesList.innerHTML = "";

    if (notes.length === 0) {

        notesList.innerHTML =
            '<p class="empty-message">No notes saved yet.</p>';

    }

    notes.forEach(function(note) {

        const card = document.createElement("div");
        card.className = "note-card";

        const title = document.createElement("h4");
        title.textContent = note.title;

        const subject = document.createElement("p");
        subject.className = "note-subject";
        subject.textContent = "Subject: " + note.subject;

        const content = document.createElement("p");
        content.className = "note-content";
        content.textContent = note.content;

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-note-btn";
        deleteBtn.textContent = "Delete Note";

        deleteBtn.addEventListener("click", function() {

            notes = notes.filter(function(n) {
                return n.id !== note.id;
            });

            saveNotes();
            displayNotes();

        });

        card.appendChild(title);
        card.appendChild(subject);
        card.appendChild(content);
        card.appendChild(deleteBtn);

        notesList.appendChild(card);

    });

}


// Save a new note

saveNoteBtn.addEventListener("click", function() {

    const title = noteTitle.value.trim();
    const subject = noteSubject.value.trim();
    const content = noteContent.value.trim();

    if (title === "" || subject === "" || content === "") {

        alert("Please fill in all three fields!");
        return;

    }

    notes.push({
        id: Date.now(),
        title: title,
        subject: subject,
        content: content
    });

    saveNotes();
    displayNotes();

    noteTitle.value = "";
    noteSubject.value = "";
    noteContent.value = "";

});


// ==========================================
// 5. DASHBOARD STATISTICS
// ==========================================

function updateDashboard() {

    const pending = assignments.filter(function(a) {
        return !a.completed;
    });

    document.querySelector(
        ".stat-card:nth-child(2) h3"
    ).textContent = pending.length;

    document.querySelector(
        ".stat-card:nth-child(4) h3"
    ).textContent = pending.filter(function(a) {
        return a.date !== "";
    }).length;

}


// ==========================================
// 6. LOAD SAVED DATA WHEN PAGE OPENS
// ==========================================

displayAssignments();
displaySubjects();
displayNotes();


// STUDY PLANNER

const studySubject = document.getElementById("studySubject");
const studyTopic = document.getElementById("studyTopic");
const studyDate = document.getElementById("studyDate");
const studyTime = document.getElementById("studyTime");
const addStudyBtn = document.getElementById("addStudyBtn");
const studyList = document.getElementById("studyList");

// Load saved study sessions
let studySessions = JSON.parse(localStorage.getItem("studentHubStudySessions")) || [];

// Display study sessions
function displayStudySessions() {
    studyList.innerHTML = "";

    studySessions.forEach((session, index) => {
        const studyItem = document.createElement("div");
        studyItem.className = "study-item";

        studyItem.innerHTML = `
            <h3>${session.subject}</h3>
            <p><strong>Topic:</strong> ${session.topic}</p>
            <p><strong>Date:</strong> ${session.date}</p>
            <p><strong>Time:</strong> ${session.time}</p>
            <button onclick="deleteStudySession(${index})">Delete</button>
        `;

        studyList.appendChild(studyItem);
    });
}

// Add a study session
addStudyBtn.addEventListener("click", function () {
    const subject = studySubject.value.trim();
    const topic = studyTopic.value.trim();
    const date = studyDate.value;
    const time = studyTime.value;

    if (!subject || !topic || !date || !time) {
        alert("Please fill in all study session details.");
        return;
    }

    studySessions.push({
        subject: subject,
        topic: topic,
        date: date,
        time: time
    });

    localStorage.setItem(
        "studentHubStudySessions",
        JSON.stringify(studySessions)
    );

    studySubject.value = "";
    studyTopic.value = "";
    studyDate.value = "";
    studyTime.value = "";

    displayStudySessions();

    alert("Study session added successfully!");
});

// Delete a study session
function deleteStudySession(index) {
    studySessions.splice(index, 1);

    localStorage.setItem(
        "studentHubStudySessions",
        JSON.stringify(studySessions)
    );

    displayStudySessions();
}

// Show saved sessions when page loads
displayStudySessions();
