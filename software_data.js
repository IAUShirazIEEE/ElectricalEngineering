const softwareList = [
   {
    id: 1,
    name: "Windows 11",
    description: "Windows 11",
    icon: "https://cdn.soft98.ir/windows%2011.png",
    officialLink: "https://www.microsoft.com/en-ca/software-download/windows11",
    internalLink: "https://soft98.ir/os/windows-11/",
    tags: [
        "Windows",
        "11",
        "ویندوز",
        "11",
        "سیستم",
        "عامل"
    ]
},
   {
    id: 2,
    name: "Windows 10",
    description: "Winsows 10",
    icon: "https://cdn.soft98.ir/windows%2010.jpg",
    officialLink: "https://www.microsoft.com/en-us/software-download/windows10iso",
    internalLink: "https://soft98.ir/os/windows/",
    tags: [
        "Windows",
        "10",
        "ویندوز",
        "10",
        "سیستم",
        "عامل"
    ]
},
{
    id: 3,
    name: "Windows 8.1",
    description: "Windows 8.1",
    icon: "https://cdn.soft98.ir/windowsblue.jpg",
    officialLink: "https://www.microsoft.com/en-ca/download/details.aspx?id=42335",
    internalLink: "https://soft98.ir/os/windows-8/",
    tags: [
      "Windows",
        "8.1",
        "ویندوز",
        "8.1",
        "سیستم",
        "عامل"
    ]
},
{
    id: 4,
    name: "Windows 7",
    description: "Windows 7",
    icon: "https://cdn.soft98.ir/win7box.jpg",
    officialLink: "https://www.microsoft.com/en-ca/software-download",
    internalLink: "https://soft98.ir/os/windows-7/",
    tags: [
       "Windows",
        "7",
        "ویندوز",
        "7",
        "سیستم",
        "عامل"
    ]
},
{
    id: 5,
    name: "Ubuntu",
    description: "یک توزیع لینوکس است که به عنوان یک سیستم‌عامل کامل برای رایانه‌های شخصی و لپ‌تاپ‌ها عمل می‌کند که محیطی برای کارهای روزمره، از مرور اینترنت و ویرایش اسناد گرفته تا اجرای بازی و برنامه‌نویسی، فراهم می‌کند.",
    icon: "https://cdn.soft98.ir/ubuntu.jpg",
    officialLink: "https://ubuntu.com/",
    internalLink: "https://soft98.ir/os/linux/1241-ubuntu-dl.html",
    tags: [
        "ubuntu",
        "linux",
        "ابونتو",
        "لینوکس",
        "سیستم",
        "عامل"
    ]
},
{
    id: 6,
    name: "Debian",
    description: "توزیع محبوب لینوکس برای میزبانی سرورها، رایانه‌های شخصی است. توزیع لینوکس Debian با تکیه بر مخزن عظیم نرم‌افزاری خود، بستری پایدار و امن برای اجرای برنامه‌های گوناگون فراهم می‌کند.",
    icon: "https://cdn.soft98.ir/Debian.jpg",
    officialLink: "https://www.debian.org/",
    internalLink: "https://soft98.ir/os/linux/14214-debian.html",
    tags: [
        "Debian",
        "linux",
        "دبیان",
        "لینوکس",
        "سیستم",
        "عامل"
    ]
},
{
    id: 7,
    name: "Fedora",
    description: "یک توزیع لینوکس رایگان است که برای کاربران عادی، توسعه‌دهندگان و سرورها طراحی شده است. این توزیع با ارائه تعادلی بین به‌روز بودن نرم‌افزارها و پایداری، به کاربران امکان می‌دهد تا از جدیدترین فناوری‌های دنیای متن‌باز استفاده کنند.",
    icon: "https://cdn.soft98.ir/Fedora.jpg",
    officialLink: "https://fedoraproject.org/",
    internalLink: "https://soft98.ir/os/linux/1238-fedora-linux.html",
    tags: [
        "Fedora",
        "linux",
        "فدورا",
        "لینوکس",
        "سیستم",
        "عامل"
    ]
},
{
    id: 8,
    name: "Opensuse",
    description: "یک توزیع لینوکس پایدار و همه‌کاره برای رایانه شخصی، سرور و محیط‌های کاری حرفه‌ای است که از بسته‌های نرم‌افزاری RPM و مدیر بسته zypper استفاده می‌کند.",
    icon: "https://cdn.soft98.ir/openSUSE.jpg",
    officialLink: "https://www.opensuse.org/",
    internalLink: "https://soft98.ir/os/linux/14377-opensuse.html",
    tags: [
        "Opensuse",
        "linux",
        "لینوکس",
        "سوس",
        "اوپن",
        "سیستم",
        "عامل"
    ]
},
{
    id: 9,
    name: "Kali-linux",
    description: "یک توزیع لینوکس برای انجام تست‌های امنیت و هک می‌باشد. Kali شامل یک مجموعه بزرگی از ابزار و امکانات هک (حملات رمز عبور، اسنیفینگ و اسپوفینگ، مهندسی معکوس، ...) است. امکان هک شبکه های WiFi/WLAN خارجی (حملات بی‌سیم) و بسیاری دیگر.",
    icon: "https://cdn.soft98.ir/Kali%20Linux.jpg",
    officialLink: "https://www.kali.org/",
    internalLink: "https://soft98.ir/os/linux/1960-kali-linux.html",
    tags: [
        "Kali-linux",
        "linux",
        "کایلی",
        "لینوکس",
        "سیستم",
        "عامل"
    ]
},
{
    id: 10,
    name: "BlackArch Linux",
    description: "سیستم عامل سبک و بسیار قدرتمند جهت تست امنیت و نفوذ است که بر پایهٔ لینوکس آرچ Arch Linux توسعه یافته است.",
    icon: "https://cdn.soft98.ir/BlackArch%20Linux.jpg",
    officialLink: "https://www.blackarch.org/",
    internalLink: "https://soft98.ir/os/linux/1685-blackarch.html",
    tags: [
        "BlackArch",
        "linux",
        "بلک",
        "ارچ",
        "سیستم",
        "عامل",
        "لینوکس"
    ]
},
{
    id: 11,
    name: "Wine",
    description: "نرم‌افزار کاربردی که امکان اجرای برنامه‌های ویندوز را روی سیستم‌عامل‌های شبه‌یونیکس مانند Linux، macOS، FreeBSD و Solaris فراهم می‌کند. برخلاف ماشین مجازی یا شبیه‌ساز (Emulator)، Wine منطق داخلی ویندوز را شبیه‌سازی نمی‌کند، بلکه فراخوانی‌های Windows API را به‌صورت زنده به فراخوانی‌های POSIX ترجمه می‌کند.",
    icon: "https://cdn.soft98.ir/Wine.jpg",
    officialLink: "https://www.winehq.org/",
    internalLink: "https://soft98.ir/os/linux/16374-wine.html",
    tags: [
        "Wine",
        "linux",
        "لینوکس",
        "برنامه",
        "رایگان"
    ]
},
{
    id: 12,
    name: "Rufus",
    description: "نرم‌افزاری برای ساخت USB فلش قابل بوت است.",
    icon: "https://cdn.soft98.ir/Rufus.png",
    officialLink: "https://rufus.ie/en/",
    internalLink: "https://soft98.ir/software/14690-rufus-usb.html",
    tags: [
        "Rufus",
        "روفوس",
        "ویندوز",
        "سیستم",
        "عامل",
        "بوت",
        "boot",
        "usb",
        "برنامه",
        "رایگان"
    ]
},
{
    id: 13,
    name: "Microsoft Office",
    description: "شامل برنامه‌های Word، Excel، PowerPoint، Outlook و Access می‌شود.",
    icon: "https://cdn.soft98.ir/Microsoft%20Office%202024.jpg",
    officialLink: "https://www.microsoft.com/",
    internalLink: "https://soft98.ir/software/office/14445-%D8%AF%D8%A7%D9%86%D9%84%D9%88%D8%AF-%D8%A2%D9%81%DB%8C%D8%B3-2024-%DB%8C%DA%A9.html",
    tags: [
        "MicrosoftOffice",
        "Microsoft",
        "Office",
        "آفیس",
        "ماکروسافت",
        "Word",
        "PowerPoint",
        "Access",
        "Excel",
        "ورد",
        "اکسل",
        "پاورپوینت",
        "اکسس"
    ]
},
{
    id: 14,
    name: "Libreoffice",
    description: "نرم‌افزاری رایگان جهت جایگزین کردن آن با Microsoft Office می باشد. نرم‌افزار LibreOffice با ارائه مجموعه‌ای کامل از برنامه‌های واژه‌پرداز، صفحه‌گسترده، ارائه‌دهنده و ابزارهای ترسیمی، نیازهای متنوع کاربران را از نگارش نامه تا طراحی گزارش‌های پیچیده پوشش می‌دهد. این نرم‌افزار از قالب استاندارد OpenDocument (ODF) پشتیبانی می‌کند و امکان باز کردن و ذخیره فایل‌های Microsoft Word، Excel و PowerPoint را نیز فراهم می‌سازد.",
    icon: "https://cdn.soft98.ir/libreoffice-rc-1.jpg",
    officialLink: "https://www.libreoffice.org/",
    internalLink: "https://soft98.ir/software/office/17336-libreoffice.html",
    tags: [
        "Libreoffice",
        "office",
        "Libre",
        "افیس",
        "لایبری",
        "رایگان",
        "Word",
        "PowerPoint",
        "Access",
        "Excel",
        "ورد",
        "اکسل",
        "پاورپوینت",
        "اکسس",
        "windows",
        "linux",
        "mac",
        "ویندوز",
        "لینوکس",
        "مک"
    ]
},
{
    id: 15,
    name: "VLC",
    description: "نرم افزار پخش‌کننده مالتی مدیا است که فایل‌های صوتی و تصویری را با فرمت‌های گسترده‌ای مانند MPEG-2، MPEG-4، H.265، MKV، WebM، WMV و MP3 بدون نیاز به نصب کدک جانبی پخش می‌کند.",
    icon: "https://cdn.soft98.ir/VLC%20Media%20Player.jpg",
    officialLink: "https://www.videolan.org/vlc/",
    internalLink: "https://soft98.ir/multi-media/video-player/496-vlc-media-player.htmlhttps://www.videolan.org/vlc/",
    tags: [
        "VLC",
        "وی‌ال‌سی",
        "برنامه",
        "رایگان",
        "صوتی",
        "تصویری",
        "پخش‌کننده",
        "مالتی",
        "مدیا",
        "فرمت",
        "زیرنویس",
        "windows",
        "linux",
        "mac",
        "ویندوز",
        "لینوکس",
        "مک"

    ]
},
{
    id: 16,
    name: "MX Player",
    description: "یک پخش‌کننده ویدیو و موسیقی برای اندروید است که با تمرکز بر پخش گسترده فرمت‌ها و پشتیبانی پیشرفته از زیرنویس طراحی شده است.",
    icon: "https://cdn.soft98.ir/MX%20Video%20Player.jpg",
    internalLink: "https://soft98.ir/android/player-android/3921-mx-video-player.html",
    tags: [
        "MX",
        "Player",
        "پخش",
        "زیرنویس",
        "فرمت‌",
        "اندروید",
        "android",
        "ویدیو",
        "پخش‌کننده"
    ]
},
{
    id: 17,
    name: "7Zip",
    description: "نرم‌افزاری رایگان برای فشرده‌سازی و استخراج فایل است.",
    icon: "https://cdn.soft98.ir/7Zip.jpg",
    officialLink: "https://www.7-zip.org/",
    internalLink: "https://soft98.ir/software/compress/22-7zip-2-dl.html",
    tags: [
        "7Zip",
        "فشرده‌سازی",
        "استخراج",
        "فایل ",
        "رایگان",
        "windows",
        "برنامه",
        "رایگان",
        "ویندوز"
    ]
},
{
    id: 18,
    name: "WinRAR",
    description: "نرم‌افزاری برای فشرده‌سازی فایل است.",
    icon: "https://cdn.soft98.ir/winrar.jpg",
    officialLink: "https://www.win-rar.com/start.html?&L=0",
    internalLink: "https://soft98.ir/software/compress/21-winrar-c.html",
    tags: [
        "Win",
        "RAR",
        "وین",
        "فشرده‌سازی",
        "استخراج",
        "فایل ",
        "windows",
        "برنامه",
        "رایگان",
        "ویندوز",
        "linux",
        "mac",
        "رایگان",
        "جاوا",
        "لینوکس",
        "مک"
    ]
},
{
    id: 19,
    name: "PDF-XChange",
    description: "یک مجموعه نرم‌افزاری یکپارچه برای ویرایش، تبدیل و پردازش دسته‌ای فایل‌های PDF است.",
    icon: "https://cdn.soft98.ir/pdfxchange.jpg",
    officialLink: "https://www.pdf-xchange.com/",
    internalLink: "https://soft98.ir/software/pdf/1939-pdf-xchange-pro.html",
    tags: [
        "PDF-XChange",
        "PDF",
        "XChange",
        "پی‌دی‌اف",
        "windows",
        "برنامه",
        "رایگان",
        "ویندوز"
    ]
},
{
    id: 20,
    name: "Adobe Acrobat Reader",
    description: "نرم افزاری جهت مشاهده فایل های پی دی اف می باشد که می توانید تمامی انواع اسناد پی دی اف را باز و اجرا نموده و با آنها تعامل داشته باشد.",
    icon: "https://cdn.soft98.ir/2/Adobe%20Acrobat%20Reader%20DC.png",
    officialLink: "https://get.adobe.com/reader/",
    internalLink: "https://soft98.ir/software/pdf/338-adobe-reader-dc-download.html",
    tags: [
        "Adobe Acrobat Reader",
        "Adobe",
        "Acroba",
        "Reader",
        "پی‌دی‌اف",
        "PDF",
        "windows",
        "برنامه",
        "رایگان",
        "ویندوز"
    ]
},
{
    id: 21,
    name: "Sumatra PDF",
    description: "نرم ‌افزاری که با کمک آن می‌توانید فایل‌های PDF را مشاهده کنید.",
    icon: "https://cdn.soft98.ir/Sumatra%20PDF.jpg",
    officialLink: "https://www.sumatrapdfreader.org/",
    internalLink: "https://soft98.ir/software/pdf/153-sumatra-pdf.html",
    tags: [
        "Sumatra",
        "PDF",
        "پی‌دی‌اف",
        "windows",
        "برنامه",
        "رایگان",
        "ویندوز"
    ]
},
{
    id: 22,
    name: "Foxit PDF Editor",
    description: "نرم‌افزاری حرفه‌ای برای ویرایش، ساخت، تبدیل و مدیریت فایل PDF است که با مجموعه‌ای از ابزارهای پیشرفته، فرایند کار با اسناد را برای کاربران عادی و حرفه‌ای تسهیل می‌کند. این برنامه به کاربران امکان می‌دهد تا متن، تصویر و اشکال را مستقیماً در فایل‌های PDF ویرایش کنند،",
    icon: "https://cdn.soft98.ir/Foxit%20PhantomPDF%20Business.png",
    officialLink: "https://www.foxit.com/pdf-editor/",
    internalLink: "https://soft98.ir/software/pdf/2832-foxit-phantompdf-business.html",
    tags: [
        "Foxit PDF Editor",
        "Foxit",
        "PDF",
        "Editor",
        "پی‌دی‌اف",
        "windows",
        "برنامه",
        "رایگان",
        "ویندوز"
    ]
},
{
    id: 23,
    name: "Notepad++",
    description: "نرم‌افزار رایگان ویرایش متن برای ویندوز است که برای ویرایش کد، فایل‌های متنی و انواع فایل‌های برنامه‌نویسی استفاده می‌شود و با پشتیبانی از زبان‌های مختلف، امکاناتی مانند رنگ‌آمیزی نحوی، تکمیل خودکار کد، تب‌بندی و مدیریت همزمان چند فایل را ارائه می‌دهد.",
    icon: "https://cdn.soft98.ir/Notepad.jpg",
    officialLink: "https://notepad-plus-plus.org/",
    internalLink: "https://soft98.ir/software/office/365-notepad-plus.html",
    tags: [
        "Notepad++",
        "Notepad",
        "++",
       "windows",
        "برنامه",
        "رایگان",
        "ویندوز"
    ]
},
{
    id: 24,
    name: "Visual Studio Code",
    description: "نرم‌افزاری برای ویرایش کد و توسعه نرم‌افزار است.",
    icon: "https://cdn.soft98.ir/2/Visual%20Studio%20Code.jpg",
    officialLink: "https://code.visualstudio.com/",
    internalLink: "https://soft98.ir/software/programming/53-visual-studio-code-a.html",
    tags: [
        "Visual Studio Code",
        "windows",
        "linux",
        "mac",
        "زبان‌برنامه‌تویسی",
        "رایگان",
        "استودیو‌کد",
        "ویندوز",
        "لینوکس",
        "مک",
        "برنامه نویسی"
    ]
},
{
    id: 25,
    name: "Python",
    description: "یک زبان برنامه‌نویسی سطح‌بالا و همه‌منظوره برای توسعه نرم‌افزار است.",
    icon: "https://cdn.soft98.ir/Python.png",
    officialLink: "https://www.python.org/",
    internalLink: "https://soft98.ir/software/programming/16260-python.html",
    tags: [
        "python",
        "windows",
        "linux",
        "mac",
        "زبان برنامه تویسی",
        "رایگان",
        "پایتون",
        "ویندوز",
        "لینوکس",
        "مک",
        "برنامه نویسی"
    ]
},
{
    id: 26,
    name: "Java",
    description: " محیط اجرای برنامه‌های نوشته‌شده با زبان Java است و امکان اجرای نرم‌افزارهای مبتنی بر Java Virtual Machine را در سیستم‌عامل فراهم می‌کند.",
    icon: "https://cdn.soft98.ir/Java%20SE.jpg",
    officialLink: "https://www.java.com/",
    internalLink: "https://soft98.ir/software/692-sun-java-se-runtime-environment.html",
    tags: [
        "java",
        "windows",
        "linux",
        "mac",
        "زبان‌ برنامه‌ تویسی",
        "رایگان",
        "جاوا",
        "ویندوز",
        "لینوکس",
        "مک",
        "برنامه نویسی"
    ]
},
];