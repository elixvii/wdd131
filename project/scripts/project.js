const currentYear = new Date().getFullYear();
document.getElementById("currentYear").textContent = currentYear;

document.getElementById("lastModified").textContent =
    "Last Modified: " + document.lastModified;

const menuButton = document.querySelector("#menu");
const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", () => {

    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";

    navigation.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", `${!isExpanded}`);

    menuButton.setAttribute(
        "aria-label",
        isExpanded ? "Open navigation menu" : "Close navigation menu"
    );

    menuButton.textContent = isExpanded ? "☰" : "✕";

});

const checklistItems = [
    { id: "passport", label: "Check that my passport is valid" },
    { id: "money", label: "Prepare Japanese yen or a payment card" },
    { id: "internet", label: "Arrange mobile internet or an eSIM" },
    { id: "transport", label: "Research public transportation" },
    { id: "accommodation", label: "Book accommodation" }
];

function displayChecklist() {
    const checklist = document.querySelector("#checklist");

    if (checklist) {
        const savedItems = JSON.parse(localStorage.getItem("japanChecklist")) || [];

        checklist.innerHTML = checklistItems.map((item) => `
            <li>
                <label>
                    <input
                        type="checkbox"
                        value="${item.id}"
                        ${savedItems.includes(item.id) ? "checked" : ""}
                    >
                    ${item.label}
                </label>
            </li>
        `).join("");

        checklist.addEventListener("change", saveChecklist);
    }
}

function saveChecklist() {
    const checkedItems = [...document.querySelectorAll("#checklist input:checked")]
        .map((checkbox) => checkbox.value);

    localStorage.setItem("japanChecklist", JSON.stringify(checkedItems));
}

function setupTripForm() {
    const tripForm = document.querySelector("#trip-form");
    const tripMessage = document.querySelector("#trip-message");

    if (tripForm && tripMessage) {
        tripForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const travelerName = document.querySelector("#traveler-name").value.trim();
            const destination = document.querySelector("#destination").value;
            const travelMonth = document.querySelector("#travel-month").value;

            if (travelerName === "" || destination === "" || travelMonth === "") {
                tripMessage.textContent = `Please complete all the fields.`;
            } else {
                const tripDetails = {
                    name: travelerName,
                    destination: destination,
                    month: travelMonth
                };

                localStorage.setItem("japanTrip", JSON.stringify(tripDetails));

                tripMessage.textContent = `Thank you, ${travelerName}! Your trip to ${destination} in ${travelMonth} has been saved.`;

                tripForm.reset();
            }
        });
    }
}

function setupJapanFact() {
    const factButton = document.querySelector("#fact-button");
    const factDisplay = document.querySelector("#fact-display");

    const japanFacts = [
        `The number four is extremely unlucky in Japan because it is pronounced the same as the word for "death."`,
        `Christmas Eve often means KFC for dinner in Japan.`,
        `Tipping isn't customary.`,
        `Japan is famous for its high-speed Shinkansen trains.`
    ];

    if (factButton && factDisplay) {
        factButton.addEventListener("click", () => {
            const randomIndex = Math.floor(Math.random() * japanFacts.length);
            factDisplay.textContent = `${japanFacts[randomIndex]}`;
        });
    }
}

displayChecklist();
setupTripForm();
setupJapanFact();