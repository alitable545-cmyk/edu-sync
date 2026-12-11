
// إظهار وإخفاء كلمة المرور
function togglePassword() {
    const password = document.getElementById("password");

    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
}

// تغيير اللغة
function setLanguage(language) {
    document.documentElement.lang = language;
    document.documentElement.dir =
        language === "ar" ? "rtl" : "ltr";

    document.body.style.direction =
        language === "ar" ? "rtl" : "ltr";
}

// تجربة تسجيل الدخول
document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    alert("تم إدخال البيانات بنجاح، لكن يجب ربط تسجيل الدخول بقاعدة بيانات.");
});
