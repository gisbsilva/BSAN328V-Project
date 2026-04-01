const searchInput = document.querySelector("#movie-search");
const searchButton = document.querySelector("#movie-search-button");
const tableRows = Array.from(document.querySelectorAll("#category-table tbody tr"));

function filterRows(query) {
  const normalized = query.trim().toLowerCase();
  tableRows.forEach(row => {
    const categoryText = row.cells[0].textContent.toLowerCase();
    const titleText = row.cells[1].textContent.toLowerCase();
    const matches = !normalized || categoryText.includes(normalized) || titleText.includes(normalized);
    row.style.display = matches ? "table-row" : "none";
  });
}

if (searchInput) {
  searchInput.addEventListener("input", event => {
    filterRows(event.target.value);
  });
}

if (searchButton && searchInput) {
  searchButton.addEventListener("click", () => {
    filterRows(searchInput.value);
    searchInput.focus();
  });
}
