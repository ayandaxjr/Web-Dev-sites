// Pexels API Configuration
// Get your free API key at: https://www.pexels.com/api/
const API_KEY = "4kubtMlwxCKHF1CM3IGvbAf9XDjFFrxHReMtr9r5OlRvT20nZ0uddu7Y"; // ADD YOUR PEXELS API KEY HERE

// DOM Elements
const gallery = document.querySelector(".gallery");
const searchInput = document.querySelector(".search-input");
const form = document.querySelector(".search-form");
const moreBtn = document.querySelector(".more");

// State
let searchValue = "";
let page = 1;
let currentSearch = "";

// Event Listeners
searchInput.addEventListener("input", updateInput);
form.addEventListener("submit", handleSearch);
moreBtn.addEventListener("click", loadMore);

/**
 * Updates the search value as user types
 */
function updateInput(e) {
  searchValue = e.target.value;
}

/**
 * Handles form submission for searching photos
 */
function handleSearch(e) {
  e.preventDefault();
  if (!searchValue.trim()) return;
  
  currentSearch = searchValue;
  page = 1;
  searchPhotos(searchValue);
}

/**
 * Fetches data from Pexels API
 * @param {string} url - The API endpoint
 * @returns {Promise<Object>} - The JSON response
 */
async function fetchApi(url) {
  if (!API_KEY) {
    showError("Please add your Pexels API key to app.js");
    return null;
  }
  
  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: API_KEY,
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    showError("Failed to fetch photos. Please check your API key.");
    console.error("Fetch error:", error);
    return null;
  }
}

/**
 * Generates gallery items from photo data
 * @param {Object} data - The API response containing photos
 */
function generatePictures(data) {
  if (!data || !data.photos || data.photos.length === 0) {
    if (page === 1) {
      gallery.innerHTML = '<p class="loading">No photos found. Try a different search term.</p>';
    }
    return;
  }
  
  data.photos.forEach((photo) => {
    const galleryImg = document.createElement("div");
    galleryImg.classList.add("gallery-img");
    galleryImg.innerHTML = `
      <img src="${photo.src.large}" alt="${photo.alt || 'Photo by ' + photo.photographer}" loading="lazy" />
      <div class="gallery-info">
        <p>${photo.photographer}</p>
        <a href="${photo.src.original}" target="_blank" rel="noopener">Download</a>
      </div>
    `;
    gallery.appendChild(galleryImg);
  });
}

/**
 * Fetches and displays curated photos (homepage)
 */
async function curatedPhotos() {
  showLoading();
  const url = `https://api.pexels.com/v1/curated?per_page=15&page=${page}`;
  const data = await fetchApi(url);
  
  if (data) {
    if (page === 1) clear();
    generatePictures(data);
  }
}

/**
 * Searches for photos based on query
 * @param {string} query - The search term
 */
async function searchPhotos(query) {
  showLoading();
  clear();
  
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=15&page=${page}`;
  const data = await fetchApi(url);
  
  if (data) {
    generatePictures(data);
  }
}

/**
 * Clears the gallery and resets search input
 */
function clear() {
  gallery.innerHTML = "";
  searchInput.value = "";
}

/**
 * Shows loading state in gallery
 */
function showLoading() {
  if (page === 1) {
    gallery.innerHTML = '<p class="loading">Loading photos...</p>';
  }
}

/**
 * Shows error message in gallery
 * @param {string} message - The error message
 */
function showError(message) {
  gallery.innerHTML = `<p class="loading">${message}</p>`;
}

/**
 * Loads more photos (pagination)
 */
async function loadMore() {
  page++;
  
  let url;
  if (currentSearch) {
    url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(currentSearch)}&per_page=15&page=${page}`;
  } else {
    url = `https://api.pexels.com/v1/curated?per_page=15&page=${page}`;
  }
  
  const data = await fetchApi(url);
  if (data) {
    generatePictures(data);
  }
}

// Initialize app with curated photos
curatedPhotos();
