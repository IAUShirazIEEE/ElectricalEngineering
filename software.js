
const softwareContainer = document.getElementById("softwareContainer");
const softwarePagination = document.getElementById("softwarePagination");
const softwareSearch = document.getElementById("softwareSearch");

const itemsPerPage = 25;

let currentPage = 1;
let filteredSoftware = [...softwareList];

// یکسان‌سازی حروف و فاصله‌های فارسی و عربی
function normalizeText(text) {
    return String(text || "")
        .toLowerCase()
        .replace(/ي/g, "ی")
        .replace(/ك/g, "ک")
        .replace(/[\u200c\u200f\u200e]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

// نمایش کارت‌های نرم‌افزار
function displaySoftware() {

    softwareContainer.innerHTML = "";

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;

    const currentItems = filteredSoftware.slice(start, end);

    if (currentItems.length === 0) {
        softwareContainer.innerHTML =
            '<p class="software-empty">نرم‌افزاری پیدا نشد.</p>';

        softwarePagination.innerHTML = "";
        return;
    }

    currentItems.forEach(software => {

        const card = document.createElement("article");
        card.className = "software-card";

        card.innerHTML = `
            <div class="software-info">

                <img
                    src="${software.icon}"
                    alt="${software.name}"
                    class="software-icon"
                >

                <div class="software-details">
                    <h3>${software.name}</h3>
                    <p>${software.description}</p>
                </div>

            </div>

            <div class="software-buttons">

                <a
                    href="${software.officialLink}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="software-btn official-btn"
                >
                    سایت سازنده
                </a>

                <a
                    href="${software.internalLink || '#'}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="software-btn internal-btn"
                    ${software.internalLink ? "" : 'aria-disabled="true"'}
                >
                    دانلود داخلی
                </a>

            </div>
        `;

        softwareContainer.appendChild(card);

    });

    displayPagination();
}

// صفحه‌بندی
function displayPagination() {

    softwarePagination.innerHTML = "";

    const totalPages = Math.ceil(filteredSoftware.length / itemsPerPage);

    if (totalPages <= 1) return;

    const previousButton = document.createElement("button");
    previousButton.textContent = "قبلی";
    previousButton.disabled = currentPage === 1;

    previousButton.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            displaySoftware();
        }
    });

    softwarePagination.appendChild(previousButton);

    for (let page = 1; page <= totalPages; page++) {

        const pageButton = document.createElement("button");
        pageButton.textContent = page;

        if (page === currentPage) {
            pageButton.classList.add("active");
        }

        pageButton.addEventListener("click", () => {
            currentPage = page;
            displaySoftware();
        });

        softwarePagination.appendChild(pageButton);
    }

    const nextButton = document.createElement("button");
    nextButton.textContent = "بعدی";
    nextButton.disabled = currentPage === totalPages;

    nextButton.addEventListener("click", () => {
        if (currentPage < totalPages) {
            currentPage++;
            displaySoftware();
        }
    });

    softwarePagination.appendChild(nextButton);
}

// جستجو فقط در تگ‌ها
softwareSearch.addEventListener("input", () => {

    const searchText = normalizeText(softwareSearch.value);

    filteredSoftware = softwareList.filter(software => {

        const searchableText = normalizeText(
            (software.tags || []).join(" ")
        );

        return searchableText.includes(searchText);
    });

    currentPage = 1;
    displaySoftware();

});

// نمایش اولیه نرم‌افزارها
displaySoftware();
