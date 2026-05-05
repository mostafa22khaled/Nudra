const rarityRange = document.getElementById("rarityRange");
const rarityValue = document.getElementById("rarityValue");
const yearFrom = document.getElementById("yearFrom");
const yearTo = document.getElementById("yearTo");
const sortBy = document.getElementById("sortBy");

function getActiveItems() {
    const activeTab = document.querySelector(".tab-pane.show.active");
    if (!activeTab) return [];
    return activeTab.querySelectorAll(".item-wrapper");
}

function filterItems() {
    const minRarity = Number(rarityRange.value);
    const fromYear = Number(yearFrom.value) || 0;
    const toYear = Number(yearTo.value) || 9999;

    const items = getActiveItems();

    items.forEach(item => {
        const itemYear = Number(item.dataset.year);
        const itemRarity = Number(item.dataset.rarity);

        const match =
            itemRarity >= minRarity &&
            itemYear >= fromYear &&
            itemYear <= toYear;

        item.classList.toggle("d-none", !match);
    });

    sortItems();
}

function sortItems() {
    const activeRow = document.querySelector(".tab-pane.show.active .row");
    if (!activeRow) return;

    const items = [...activeRow.querySelectorAll(".item-wrapper")]
        .filter(item => !item.classList.contains("d-none"));

    items
        .sort((a, b) => {
            if (sortBy.value === "year") return b.dataset.year - a.dataset.year;
            if (sortBy.value === "rarity") return b.dataset.rarity - a.dataset.rarity;
            return 0;
        })
        .forEach(item => activeRow.appendChild(item));
}

rarityRange.addEventListener("input", () => {
    rarityValue.textContent = rarityRange.value;
    filterItems();
});

yearFrom.addEventListener("input", filterItems);
yearTo.addEventListener("input", filterItems);
sortBy.addEventListener("change", filterItems);

document.querySelectorAll('button[data-bs-toggle="tab"]').forEach(tab => {
    tab.addEventListener("shown.bs.tab", filterItems);
});


document.querySelectorAll(".item-wrapper").forEach(item => {
    const rarity = item.dataset.rarity;
    const progressBar = item.querySelector(".progress-bar");
    if (progressBar) {
        progressBar.style.width = rarity + "%";
    }
});
