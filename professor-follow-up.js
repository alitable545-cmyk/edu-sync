
const form = document.getElementById("professorForm");
const historyBody = document.getElementById("historyBody");

let inquiries = JSON.parse(
    localStorage.getItem("professorInquiries") || "[]"
);

function displayHistory() {
    historyBody.innerHTML = "";

    if (inquiries.length === 0) {
        historyBody.innerHTML = `
            <tr>
                <td colspan="4">لا توجد استفسارات حتى الآن</td>
            </tr>
        `;
        return;
    }

    inquiries.forEach(item => {
        const row = document.createElement("tr");

        [item.date, item.professor, item.type, "قيد الانتظار"].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        historyBody.appendChild(row);
    });
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const type = document.getElementById("inquiryType").value;
    const professor = document.getElementById("professor").value;
    const message = document.getElementById("message").value;

    if (!type || !professor || !message.trim()) {
        alert("من فضلك أدخل جميع البيانات");
        return;
    }

    const inquiry = {
        type: type,
        professor: professor,
        message: message,
        date: new Date().toLocaleDateString("en-GB")
    };

    inquiries.unshift(inquiry);

    localStorage.setItem(
        "professorInquiries",
        JSON.stringify(inquiries)
    );

    displayHistory();

    alert("تم تسجيل الاستفسار بنجاح");

    form.reset();
});

displayHistory();
