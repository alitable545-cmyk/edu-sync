
const modal = document.getElementById("lectureModal");
const addButton = document.getElementById("addLecture");
const closeButton = document.getElementById("closeModal");
const form = document.getElementById("lectureForm");
const table = document.getElementById("lectureTable");

let editingRow = null;

addButton.addEventListener("click", () => {
    editingRow = null;
    form.reset();
    modal.style.display = "flex";
});

closeButton.addEventListener("click", () => {
    modal.style.display = "none";
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const subject = document.getElementById("subject").value;
    const day = document.getElementById("day").value;
    const division = document.getElementById("division").value;
    const time = document.getElementById("time").value;
    const room = document.getElementById("room").value;

    const formattedTime = new Date(
        `2000-01-01T${time}`
    ).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit"
    });

    if (editingRow) {
        editingRow.cells[0].textContent = day;
        editingRow.cells[1].textContent = subject;
        editingRow.cells[2].textContent = division;
        editingRow.cells[3].textContent = formattedTime;
        editingRow.cells[4].textContent = room;

    } else {
        const row = table.insertRow();

        row.innerHTML = `
            <td>${day}</td>
            <td>${subject}</td>
            <td>${division}</td>
            <td>${formattedTime}</td>
            <td>${room}</td>
            <td><span class="status available">منظورة</span></td>
            <td class="actions">
                <button class="edit-btn"><i class="fa-solid fa-pen"></i></button>
                <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
            </td>
        `;
    }

    modal.style.display = "none";
    form.reset();
    editingRow = null;
});

table.addEventListener("click", (e) => {

    const deleteButton = e.target.closest(".delete-btn");
    const editButton = e.target.closest(".edit-btn");

    if (deleteButton) {
        if (confirm("هل تريد حذف هذه المحاضرة؟")) {
            deleteButton.closest("tr").remove();
        }
    }

    if (editButton) {
        editingRow = editButton.closest("tr");

        document.getElementById("day").value =
            editingRow.cells[0].textContent;

        document.getElementById("subject").value =
            editingRow.cells[1].textContent;

        document.getElementById("division").value =
            editingRow.cells[2].textContent;

        document.getElementById("time").value = "09:00";

        document.getElementById("room").value =
            editingRow.cells[4].textContent;

        modal.style.display = "flex";
    }

});

// Week navigation

let weekNumber = 0;

function updateWeek() {
    const weekName = document.getElementById("weekName");

    if (weekNumber === 0) {
        weekName.textContent = "الأسبوع الحالي";
    } else {
        weekName.textContent =
            weekNumber > 0
            ? `الأسبوع القادم +${weekNumber}`
            : `الأسبوع السابق ${weekNumber}`;
    }
}

document.getElementById("nextWeek").addEventListener("click", () => {
    weekNumber++;
    updateWeek();
});

document.getElementById("prevWeek").addEventListener("click", () => {
    weekNumber--;
    updateWeek();
});
