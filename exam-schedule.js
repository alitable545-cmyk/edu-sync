
let currentTab = "schedule";

// بيانات تجريبية للعرض
const examData = [
    {
        subject: "Data Structures",
        grade: "1",
        semester: "first",
        date: "2027-01-10",
        time: "09:00 AM",
        room: "101"
    },
    {
        subject: "Operating Systems",
        grade: "2",
        semester: "first",
        date: "2027-01-12",
        time: "11:00 AM",
        room: "202"
    },
    {
        subject: "Database Systems",
        grade: "3",
        semester: "first",
        date: "2027-01-14",
        time: "01:00 PM",
        room: "103"
    },
    {
        subject: "Computer Networks",
        grade: "4",
        semester: "first",
        date: "2027-01-16",
        time: "10:00 AM",
        room: "204"
    },
    {
        subject: "Programming",
        grade: "1",
        semester: "second",
        date: "2027-06-05",
        time: "09:00 AM",
        room: "101"
    }
];

// نتائج تجريبية
const resultData = [
    {
        studentId: "12345",
        grade: "1",
        semester: "first",
        subject: "Data Structures",
        mark: "85",
        status: "ناجح"
    },
    {
        studentId: "12345",
        grade: "1",
        semester: "first",
        subject: "Programming",
        mark: "92",
        status: "ناجح"
    },
    {
        studentId: "12345",
        grade: "1",
        semester: "first",
        subject: "Mathematics",
        mark: "78",
        status: "ناجح"
    }
];

// تغيير نوع الخدمة
function changeTab(tab) {

    currentTab = tab;

    document.getElementById("scheduleTab")
        .classList.toggle("active", tab === "schedule");

    document.getElementById("resultsTab")
        .classList.toggle("active", tab === "results");

    document.getElementById("studentGroup").hidden =
        tab !== "results";

    document.getElementById("resultArea").innerHTML = `
        <i class="fas fa-calendar-check"></i>
        <h3>اختر البيانات أعلاه</h3>
        <p>اضغط على البحث لعرض التفاصيل</p>
    `;
}

// البحث
function searchData() {

    const semester = document.getElementById("semester").value;
    const grade = document.getElementById("grade").value;
    const studentId = document.getElementById("studentId").value.trim();

    const area = document.getElementById("resultArea");

    if (!semester || !grade) {
        area.innerHTML = `
            <h3>من فضلك اختر الفصل الدراسي والفرقة أولاً</h3>
        `;
        return;
    }

    if (currentTab === "schedule") {

        const filtered = examData.filter(item =>
            item.semester === semester &&
            item.grade === grade
        );

        if (filtered.length === 0) {
            area.innerHTML = "<h3>لا توجد مواعيد امتحانات مسجلة لهذه الاختيارات.</h3>";
            return;
        }

        let html = `
            <h3>جدول الامتحانات</h3>
            <div style="overflow-x:auto">
            <table class="exam-table">
                <thead>
                    <tr>
                        <th>المادة</th>
                        <th>التاريخ</th>
                        <th>الوقت</th>
                        <th>القاعة</th>
                    </tr>
                </thead>
                <tbody>
        `;

        filtered.forEach(item => {
            html += `
                <tr>
                    <td>${item.subject}</td>
                    <td>${item.date}</td>
                    <td>${item.time}</td>
                    <td>${item.room}</td>
                </tr>
            `;
        });

        html += "</tbody></table></div>";
        area.innerHTML = html;

    } else {

        if (!studentId) {
            area.innerHTML = "<h3>من فضلك أدخل الرقم الجامعي.</h3>";
            return;
        }

        const filtered = resultData.filter(item =>
            item.semester === semester &&
            item.grade === grade &&
            item.studentId === studentId
        );

        if (filtered.length === 0) {
            area.innerHTML = "<h3>لا توجد نتائج مطابقة للبيانات المدخلة.</h3>";
            return;
        }

        let html = `
            <h3>نتائج الامتحانات</h3>
            <div style="overflow-x:auto">
            <table class="exam-table">
                <thead>
                    <tr>
                        <th>المادة</th>
                        <th>الدرجة</th>
                        <th>الحالة</th>
                    </tr>
                </thead>
                <tbody>
        `;

        filtered.forEach(item => {
            html += `
                <tr>
                    <td>${item.subject}</td>
                    <td class="grade-result">${item.mark}</td>
                    <td><span class="status">${item.status}</span></td>
                </tr>
            `;
        });

        html += "</tbody></table></div>";
        area.innerHTML = html;
    }
}

// تغيير اللغة
function setLanguage(lang) {

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-ar]").forEach(element => {
        element.textContent =
            element.dataset[lang];
    });
}
