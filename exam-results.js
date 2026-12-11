// بيانات الطلاب التجريبية
const students = {
    "30503013400969": {
        name: "أحمد محمد علي محمود",
        class: "الفرقة الثالثة",
        department: "علمي",
        subjects: [
            { name: "اللغة العربية", grade: 95, max: 100 },
            { name: "اللغة الإنجليزية", grade: 93, max: 100 },
            { name: "الرياضيات", grade: 87, max: 100 },
            { name: "الفيزياء", grade: 92, max: 100 },
            { name: "الكيمياء", grade: 85, max: 100 },
            { name: "الأحياء", grade: 94, max: 100 }
        ]
    },

    "123456": {
        name: "محمد أحمد",
        class: "الفرقة الأولى",
        department: "حاسبات ومعلومات",
        subjects: [
            { name: "برمجة", grade: 90, max: 100 },
            { name: "رياضيات", grade: 85, max: 100 },
            { name: "قواعد بيانات", grade: 95, max: 100 }
        ]
    }
};

// قراءة الرقم الجامعي من الرابط
const params = new URLSearchParams(window.location.search);
const studentId = params.get("studentId");

// البحث عن الطالب
const student = students[studentId];

// عرض بيانات الطالب
if (student) {

    document.getElementById("studentName").textContent = student.name;
    document.getElementById("studentClass").textContent = student.class;
    document.getElementById("studentDepartment").textContent = student.department;

    const table = document.getElementById("resultsBody");

    let total = 0;
    let maximum = 0;

    table.innerHTML = "";

    student.subjects.forEach((subject, index) => {

        total += subject.grade;
        maximum += subject.max;

        table.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${subject.name}</td>
                <td>${subject.grade}</td>
                <td>${subject.grade >= 50 ? "ناجح" : "راسب"}</td>
                <td>${subject.grade}</td>
            </tr>
        `;
    });

    const percentage = ((total / maximum) * 100).toFixed(2);

    document.getElementById("totalScore").textContent =
        `${total} / ${maximum}`;

    document.getElementById("percentage").textContent =
        percentage + " %";

    document.getElementById("finalResult").textContent =
        percentage >= 50 ? "ناجح" : "راسب";

} else {

    document.body.innerHTML = `
        <h2 style="text-align:center; margin-top:100px; color:#173d80;">
            لا توجد نتائج لهذا الرقم الجامعي
        </h2>
        <p style="text-align:center;">
            برجاء التأكد من الرقم الجامعي والمحاولة مرة أخرى.
        </p>
        <div style="text-align:center;">
            <a href="exam-schedule.html">العودة لصفحة البحث</a>
        </div>
    `;
}
