/* ==========================================
   CAMPUS CONNECT - KIET Student Hub
   Main JavaScript
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       Mobile Navigation
    ========================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");

            menuToggle.textContent =
                navLinks.classList.contains("active") ? "✕" : "☰";
        });

        // Close mobile menu after clicking a link
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuToggle.textContent = "☰";
            });
        });
    }


    /* ==========================================
       1. Notes Search
    ========================================== */

    const searchNotes = document.getElementById("searchNotes");
    const noteCards = document.querySelectorAll(".note-card");
    const noNotes = document.getElementById("noNotes");

    if (searchNotes) {
        searchNotes.addEventListener("input", () => {
            const searchTerm = searchNotes.value
                .trim()
                .toLowerCase();

            let visibleCards = 0;

            noteCards.forEach(card => {
                const title = card
                    .dataset.title
                    .toLowerCase();

                const content = card
                    .textContent
                    .toLowerCase();

                const matches =
                    title.includes(searchTerm) ||
                    content.includes(searchTerm);

                if (matches) {
                    card.style.display = "";
                    visibleCards++;
                } else {
                    card.style.display = "none";
                }
            });

            noNotes.style.display =
                visibleCards === 0 ? "block" : "none";
        });
    }


    /* ==========================================
       Notes Download Buttons
    ========================================== */

    const downloadButtons =
        document.querySelectorAll(".download-btn");

    downloadButtons.forEach(button => {
        button.addEventListener("click", () => {

            const noteName = button.dataset.note;

            const noteContent = `
CAMPUS CONNECT - KIET Student Hub
=================================

Study Resource: ${noteName}

This is a placeholder downloadable resource
for the CAMPUS CONNECT college project.

You can replace this generated file with
actual PDF/notes files later.

Made with ❤️ by Aditya | BCA Student
`;

            const blob = new Blob(
                [noteContent],
                { type: "text/plain" }
            );

            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;
            link.download =
                `${noteName.replace(/\s+/g, "_")}_Notes.txt`;

            document.body.appendChild(link);
            link.click();
            link.remove();

            URL.revokeObjectURL(url);
        });
    });


    /* ==========================================
       2. Lost & Found
    ========================================== */

    const lfForm = document.getElementById("lfForm");
    const lostList = document.getElementById("lostList");
    const foundList = document.getElementById("foundList");

    const lostCount = document.getElementById("lostCount");
    const foundCount = document.getElementById("foundCount");

    const STORAGE_KEY = "campusConnectLostFound";

    function getItems() {
        try {
            return JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            ) || [];
        } catch (error) {
            console.error(
                "Could not read Lost & Found data:",
                error
            );

            return [];
        }
    }

    function saveItems(items) {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(items)
        );
    }

    function escapeHTML(value) {
        const div = document.createElement("div");
        div.textContent = value;
        return div.innerHTML;
    }

    function renderLostFound() {

        const items = getItems();

        lostList.innerHTML = "";
        foundList.innerHTML = "";

        const lostItems =
            items.filter(item => item.type === "Lost");

        const foundItems =
            items.filter(item => item.type === "Found");

        lostCount.textContent = lostItems.length;
        foundCount.textContent = foundItems.length;

        if (lostItems.length === 0) {
            lostList.innerHTML = `
                <div class="empty-state">
                    No lost items reported yet.
                </div>
            `;
        }

        if (foundItems.length === 0) {
            foundList.innerHTML = `
                <div class="empty-state">
                    No found items reported yet.
                </div>
            `;
        }

        lostItems.forEach(item => {
            lostList.appendChild(createItemCard(item));
        });

        foundItems.forEach(item => {
            foundList.appendChild(createItemCard(item));
        });
    }

    function createItemCard(item) {

        const card = document.createElement("div");

        card.className = "item-card";

        card.innerHTML = `
            <h4>${escapeHTML(item.name)}</h4>

            <p>
                📍 <strong>Location:</strong>
                ${escapeHTML(item.location)}
            </p>

            <p>
                📞 <strong>Contact:</strong>
                ${escapeHTML(item.contact)}
            </p>

            <span class="item-type ${item.type.toLowerCase()}">
                ${escapeHTML(item.type)}
            </span>
        `;

        return card;
    }

    if (lfForm) {
        lfForm.addEventListener("submit", event => {

            event.preventDefault();

            const itemName =
                document.getElementById("itemName").value.trim();

            const itemLocation =
                document.getElementById("itemLocation").value.trim();

            const itemContact =
                document.getElementById("itemContact").value.trim();

            const itemType =
                document.getElementById("itemType").value;

            if (
                !itemName ||
                !itemLocation ||
                !itemContact
            ) {
                alert("Please fill in all fields.");
                return;
            }

            const items = getItems();

            const newItem = {
                id: Date.now(),
                name: itemName,
                location: itemLocation,
                contact: itemContact,
                type: itemType,
                createdAt: new Date().toISOString()
            };

            items.push(newItem);

            saveItems(items);

            renderLostFound();

            lfForm.reset();

            alert(
                `${itemType} item reported successfully!`
            );
        });
    }

    // Load saved Lost & Found data
    renderLostFound();


    /* ==========================================
       3. Bunk Calculator
    ========================================== */

    const calcBtn = document.getElementById("calcBtn");
    const result = document.getElementById("result");

    if (calcBtn) {
        calcBtn.addEventListener("click", () => {

            const totalClasses =
                Number(
                    document.getElementById("totalClasses").value
                );

            const attendedClasses =
                Number(
                    document.getElementById("attendedClasses").value
                );

            if (
                !Number.isFinite(totalClasses) ||
                !Number.isFinite(attendedClasses) ||
                totalClasses <= 0
            ) {
                result.innerHTML = `
                    <span class="result-icon">⚠️</span>
                    <p>
                        Please enter a valid number of total classes.
                    </p>
                `;

                return;
            }

            if (
                attendedClasses < 0 ||
                attendedClasses > totalClasses
            ) {
                result.innerHTML = `
                    <span class="result-icon">⚠️</span>
                    <p>
                        Attended classes must be between
                        0 and total classes.
                    </p>
                `;

                return;
            }

            const attendance =
                (attendedClasses / totalClasses) * 100;

            let message = "";

            if (attendance < 75) {

                /*
                    Formula:
                    Classes needed =
                    (0.75 * totalClasses - attendedClasses) / 0.25
                */

                const classesNeeded =
                    Math.ceil(
                        (
                            0.75 * totalClasses -
                            attendedClasses
                        ) / 0.25
                    );

                message = `
                    <span class="result-icon">📈</span>
                    <p>
                        Your attendance is
                        <strong>${attendance.toFixed(2)}%</strong>.
                        You need to attend approximately
                        <strong>${classesNeeded}</strong>
                        more consecutive classes to reach 75%.
                    </p>
                `;

            } else {

                /*
                    Formula:
                    Classes can bunk =
                    (attendedClasses - 0.75 * totalClasses) / 0.75
                */

                const classesCanBunk =
                    Math.floor(
                        (
                            attendedClasses -
                            0.75 * totalClasses
                        ) / 0.75
                    );

                message = `
                    <span class="result-icon">🎉</span>
                    <p>
                        Your attendance is
                        <strong>${attendance.toFixed(2)}%</strong>.
                        You can safely bunk approximately
                        <strong>${Math.max(0, classesCanBunk)}</strong>
                        class${classesCanBunk === 1 ? "" : "es"}
                        while maintaining 75% attendance.
                    </p>
                `;
            }

            result.innerHTML = message;
        });
    }


    /* ==========================================
       4. Event Countdown
    ========================================== */

    function updateEventCountdowns() {

        const today = new Date();

        today.setHours(0, 0, 0, 0);

        const eventCards =
            document.querySelectorAll(".event-card");

        eventCards.forEach(card => {

            const dateString =
                card.dataset.date;

            const eventDate =
                new Date(`${dateString}T00:00:00`);

            const daysElement =
                card.querySelector(".days-left");

            const countdownElement =
                card.querySelector(".countdown");

            if (!daysElement || !countdownElement) {
                return;
            }

            const difference =
                eventDate.getTime() -
                today.getTime();

            const daysLeft =
                Math.ceil(
                    difference /
                    (1000 * 60 * 60 * 24)
                );

            if (daysLeft > 1) {

                daysElement.textContent =
                    daysLeft;

                countdownElement.innerHTML =
                    `<span class="days-left">${daysLeft}</span> days left`;

            } else if (daysLeft === 1) {

                countdownElement.innerHTML =
                    `<span class="days-left">1</span> day left`;

            } else if (daysLeft === 0) {

                countdownElement.innerHTML =
                    `<span class="days-left">Today!</span>`;

            } else {

                const daysAgo =
                    Math.abs(daysLeft);

                countdownElement.innerHTML =
                    `<span class="days-left">Event passed</span>`;
            }
        });
    }

    updateEventCountdowns();

    // Refresh countdown at midnight / periodically
    setInterval(updateEventCountdowns, 60 * 60 * 1000);

});
