
const facilityList = document.getElementById("facilityList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");
const favouritesOnly = document.getElementById("favouritesOnly");
const facilityForm = document.getElementById("facilityForm");

let facilities = [];
let favourites = JSON.parse(localStorage.getItem("favourites")) || [];

let savedFacilities =
  JSON.parse(localStorage.getItem("newFacilities")) || [];

// Prevent HTML entered by users from being treated as code.
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

// Load the records from data.json.
async function loadFacilities() {
  try {
    const response = await fetch("data.json");

    if (!response.ok) {
      throw new Error("Could not load data.json");
    }

    const data = await response.json();

    facilities = [...data, ...savedFacilities];
    updateCategories();
    renderFacilities();
  } catch (error) {
    facilityList.textContent =
      "Unable to load the data. Please run the website using Live Server and check data.json.";
    console.error(error);
  }
}

// Fill the category dropdown using the available records.
function updateCategories() {
  const categories = [...new Set(
    facilities.map(facility => facility.category)
  )];

  categoryFilter.innerHTML = '<option value="all">All categories</option>';

  categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

// Get records matching the search, category and favourite settings.
function getFilteredFacilities() {
  const searchText = searchInput.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;

  let result = facilities.filter(facility => {
    const matchesSearch =
      facility.name.toLowerCase().includes(searchText) ||
      facility.location.toLowerCase().includes(searchText) ||
      facility.services.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "all" ||
      facility.category === selectedCategory;

    const matchesFavourite =
      !favouritesOnly.checked ||
      favourites.includes(String(facility.id));

    return matchesSearch && matchesCategory && matchesFavourite;
  });

  // Sort by daily opening hours.
  if (sortSelect.value === "low") {
    result.sort((a, b) => a.hours - b.hours);
  } else if (sortSelect.value === "high") {
    result.sort((a, b) => b.hours - a.hours);
  }

  return result;
}

// Update the summary using reduce().
function updateSummary(filteredFacilities) {
  const total = filteredFacilities.length;

  const totalHours = filteredFacilities.reduce(
    (sum, facility) => sum + Number(facility.hours),
    0
  );

  const average = total === 0
    ? 0
    : (totalHours / total).toFixed(1);

  const categoryTotal = new Set(
    filteredFacilities.map(facility => facility.category)
  ).size;

  document.getElementById("totalCount").textContent =
    `Facilities: ${total}`;

  document.getElementById("averageHours").textContent =
    `Average opening hours: ${average}`;

  document.getElementById("categoryCount").textContent =
    `Categories: ${categoryTotal}`;
}

// Display the facility cards.
function renderFacilities() {
  const filteredFacilities = getFilteredFacilities();

  updateSummary(filteredFacilities);

  if (filteredFacilities.length === 0) {
    facilityList.innerHTML =
      "<p>No facilities found. Add verified records or change your search.</p>";
    return;
  }

  facilityList.innerHTML = filteredFacilities.map(facility => {
    const isFavourite =
      favourites.includes(String(facility.id));

    return `
      <article class="facility-card">
        <h3>${escapeHTML(facility.name)}</h3>
        <p><strong>Location:</strong> ${escapeHTML(facility.location)}</p>
        <p><strong>Type:</strong> ${escapeHTML(facility.category)}</p>
        <p><strong>Opening:</strong> ${escapeHTML(facility.opening)}</p>
        <p><strong>Closing:</strong> ${escapeHTML(facility.closing)}</p>
        <p><strong>Hours per day:</strong> ${escapeHTML(facility.hours)}</p>
        <p><strong>Services:</strong> ${escapeHTML(facility.services)}</p>
        <p><strong>Information source:</strong> ${escapeHTML(facility.source)}</p>

        <div class="card-actions">
          <button type="button" data-action="favourite"
            data-id="${escapeHTML(facility.id)}">
            ${isFavourite ? "Remove favourite" : "Add favourite"}
          </button>
        </div>
      </article>
    `;
  }).join("");
}

// Search, filter and sorting events.
searchInput.addEventListener("input", renderFacilities);
categoryFilter.addEventListener("change", renderFacilities);
sortSelect.addEventListener("change", renderFacilities);
favouritesOnly.addEventListener("change", renderFacilities);

// Event delegation: one listener handles all favourite buttons.
facilityList.addEventListener("click", event => {
  const button = event.target.closest("button[data-action='favourite']");

  if (!button) return;

  const id = String(button.dataset.id);

  if (favourites.includes(id)) {
    favourites = favourites.filter(item => item !== id);
  } else {
    favourites.push(id);
  }

  localStorage.setItem("favourites", JSON.stringify(favourites));
  renderFacilities();
});

// Add a new facility using the form.
facilityForm.addEventListener("submit", event => {
  event.preventDefault();

  const formData = new FormData(facilityForm);

  const newFacility = {
    id: Date.now(),
    name: formData.get("name").trim(),
    location: formData.get("location").trim(),
    category: formData.get("category"),
    hours: Number(formData.get("hours")),
    opening: formData.get("opening").trim(),
    closing: formData.get("closing").trim(),
    services: formData.get("services").trim(),
    source: formData.get("source").trim()
  };

  if (
    !newFacility.name ||
    !newFacility.location ||
    !newFacility.category ||
    !newFacility.opening ||
    !newFacility.closing ||
    !newFacility.services ||
    !newFacility.source ||
    !Number.isFinite(newFacility.hours) ||
    newFacility.hours < 0 ||
    newFacility.hours > 24
  ) {
    document.getElementById("formMessage").textContent =
      "Please enter valid information in every field.";
    return;
  }

  savedFacilities.push(newFacility);
  localStorage.setItem(
    "newFacilities",
    JSON.stringify(savedFacilities)
  );

  facilities.push(newFacility);
  updateCategories();
  renderFacilities();

  facilityForm.reset();

  document.getElementById("formMessage").textContent =
    "Facility added successfully in this browser!";
});

// Start the website.
loadFacilities();
