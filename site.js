// منتظر می‌ماند تا ساختار HTML صفحه کامل لود شود و بعد کد اجرا شود
document.addEventListener('DOMContentLoaded', () => {
    // پیدا کردن ظرف کشوییِ دکمه‌های ناوبری
    const navScroll = document.querySelector('.nav-scroll');

    // اگر در این صفحه نوار ناوبری وجود نداشت، بدون خطا از اجرای ادامه کد خارج شو
    if (!navScroll) return;

    let isDown = false;          // مشخص می‌کند دکمه موس در حال حاضر پایین نگه‌داشته شده یا نه
    let startX = 0;            // مختصات افقیِ نقطه شروع کلیک موس داخل نوار
    let scrollLeftStart = 0;   // مقدار اسکرول افقیِ نوار در لحظه شروع کشیدن
    let hasDragged = false;      // مشخص می‌کند کاربر واقعاً نوار را کشیده یا فقط یک کلیک ساده کرده است

    // شروع کشیدن با فشردن دکمه موس
    navScroll.addEventListener('mousedown', (e) => {
        // فقط با کلیک چپ (دکمه شماره 0) کشیدن فعال شود
        if (e.button !== 0) return;

        isDown = true;
        hasDragged = false;

        // اضافه کردن کلاس برای تغییر شکل نشانگر موس به حالت گرفتن (grabbing) و اسکرول لحظه‌ای نرم‌تر
        navScroll.classList.add('is-dragging');

        // ثبت نقطه شروع حرکت موس و مقدار فعلی اسکرول نوار
        startX = e.pageX - navScroll.offsetLeft;
        scrollLeftStart = navScroll.scrollLeft;
    });

    // رها کردن دکمه موس در هر جای پنجره (حتی بیرون از نوار)
    window.addEventListener('mouseup', () => {
        if (!isDown) return;

        isDown = false;
        navScroll.classList.remove('is-dragging');

        // بعد از اینکه رویداد click همان لحظه بررسی شد، وضعیت کشیده‌شدن را ریست کن
        setTimeout(() => {
            hasDragged = false;
        }, 0);
    });

    // جابه‌جا کردن اسکرول نوار هنگام حرکت موس در حالت نگه‌داشته‌شده
    navScroll.addEventListener('mousemove', (e) => {
        if (!isDown) return;

        // جلوگیری از انتخاب شدن متن‌ها یا رفتار پیش‌فرض ناخواسته هنگام کشیدن
        e.preventDefault();

        // محاسبه میزان حرکت افقی موس با ضریب 1.4 برای حس روان‌تر
        const x = e.pageX - navScroll.offsetLeft;
        const walk = (x - startX) * 1.4;

        // اگر حرکت بیشتر از 5 پیکسل باشد، یعنی کاربر نوار را کشیده است
        if (Math.abs(walk) > 5) {
            hasDragged = true;
        }

        // به‌روزرسانی موقعیت اسکرول افقی نوار
        navScroll.scrollLeft = scrollLeftStart - walk;
    });

    // جلوگیری از باز شدن اشتباهی لینک بعد از کشیدن نوار با موس
    navScroll.addEventListener('click', (e) => {
        if (hasDragged) {
            e.preventDefault();
        }
    });
});