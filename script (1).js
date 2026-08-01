document.addEventListener("DOMContentLoaded", () => {
    // تفعيل تحديد خيارات التنبيه في صفحة الدخول
    const radioOptions = document.querySelectorAll(".radio-option");
    radioOptions.forEach(option => {
        option.addEventListener("click", () => {
            radioOptions.forEach(o => o.classList.remove("selected"));
            option.classList.add("selected");
            const input = option.querySelector("input");
            if (input) input.checked = true;
        });
    });

    // إضافة منع التنشيط التلقائي للنماذج للعرض فقط
    const forms = document.querySelectorAll("form");
    forms.forEach(form => {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("تم تنفيذ الإجراء بنجاح! (معاينة)");
        });
    });
});