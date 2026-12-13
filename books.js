
const booksContainer = document.getElementById("booksContainer");
const booksPagination = document.getElementById("booksPagination");
const booksSearch = document.getElementById("booksSearch");

const itemsPerPage = 25;
let currentPage = 1;

let filteredBooks = [...booksList];

// یکسان‌سازی حروف فارسی برای جستجو
function normalizeText(text) {
    return text
        .toLowerCase()
        .replace(/ي/g, "ی")
        .replace(/ك/g, "ک")
        .replace(/[\u200c\u200d\u200e\u200f]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

// نمایش کتاب‌ها
function displayBooks() {

    booksContainer.innerHTML = "";

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;

    const currentBooks = filteredBooks.slice(startIndex, endIndex);

    if (currentBooks.length === 0) {
        booksContainer.innerHTML =
            '<div class="books-empty">کتابی پیدا نشد.</div>';
        return;
    }

    currentBooks.forEach(book => {

        const card = document.createElement("div");
        card.className = "books-card";

        const title = document.createElement("h3");
        title.textContent = book.name;

        const buttons = document.createElement("div");
        buttons.className = "books-buttons";

        const telegramButton = document.createElement("a");
        telegramButton.className = "books-btn telegram-btn";
        telegramButton.textContent = "دانلود از گروه تلگرام";

        if (book.telegramLink) {
            telegramButton.href = book.telegramLink;
            telegramButton.target = "_blank";
            telegramButton.rel = "noopener noreferrer";
        } else {
            telegramButton.setAttribute("aria-disabled", "true");
        }

        const internalButton = document.createElement("a");
        internalButton.className = "books-btn internal-btn";
        internalButton.textContent = "دانلود از سایت‌های داخلی";

        if (book.internalLink) {
            internalButton.href = book.internalLink;
            internalButton.target = "_blank";
            internalButton.rel = "noopener noreferrer";
        } else {
            internalButton.setAttribute("aria-disabled", "true");
        }

        buttons.appendChild(telegramButton);
        buttons.appendChild(internalButton);

        card.appendChild(title);
        card.appendChild(buttons);

        booksContainer.appendChild(card);
    });
}

// ساخت صفحه‌بندی
function displayPagination() {

    booksPagination.innerHTML = "";

    const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);

    if (totalPages <= 1) return;

    const previousButton = document.createElement("button");
    previousButton.textContent = "قبلی";
    previousButton.disabled = currentPage === 1;

    previousButton.addEventListener("click", () => {
        currentPage--;
        renderBooks();
    });

    booksPagination.appendChild(previousButton);

    for (let i = 1; i <= totalPages; i++) {

        const pageButton = document.createElement("button");
        pageButton.textContent = i;

        if (i === currentPage) {
            pageButton.classList.add("active");
        }

        pageButton.addEventListener("click", () => {
            currentPage = i;
            renderBooks();
        });

        booksPagination.appendChild(pageButton);
    }

    const nextButton = document.createElement("button");
    nextButton.textContent = "بعدی";
    nextButton.disabled = currentPage === totalPages;

    nextButton.addEventListener("click", () => {
        currentPage++;
        renderBooks();
    });

    booksPagination.appendChild(nextButton);
}

// نمایش کتاب‌ها و صفحه‌بندی
function renderBooks() {
    displayBooks();
    displayPagination();
}

// جستجو فقط در تگ‌های کتاب
booksSearch.addEventListener("input", () => {

    const searchValue = normalizeText(booksSearch.value);

    if (searchValue === "") {
        filteredBooks = [...booksList];
    } else {
        filteredBooks = booksList.filter(book =>
            Array.isArray(book.tags) &&
            book.tags.some(tag =>
                normalizeText(String(tag)).includes(searchValue)
            )
        );
    }

    currentPage = 1;
    renderBooks();
});

// نمایش اولیه
renderBooks();
