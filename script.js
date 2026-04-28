// API endpoints
const IMAGES_URL = 'https://api.thecatapi.com/v1/images/search?limit=12';
const BREEDS_URL = 'https://api.thecatapi.com/v1/breeds';

// DOM elements
const contentArea = document.getElementById('content-area');
const btnImages = document.getElementById('btn-images');
const btnBreeds = document.getElementById('btn-breeds');

// Helper: show loading message
function showLoading(message = 'Loading...') {
  contentArea.innerHTML = `<div class="loading">🐱 ${message}</div>`;
}

// Helper: show error message
function showError(message) {
  contentArea.innerHTML = `<div class="error">❌ ${message}. Please try again later.</div>`;
}

// Render random cat images
function renderImages(images) {
  if (!images || images.length === 0) {
    contentArea.innerHTML = '<div class="error">No cats found. Purrhaps the API is sleeping?</div>';
    return;
  }

  const cardsHTML = images.map(cat => `
    <div class="card">
      <img src="${cat.url}" alt="Random cat" loading="lazy">
      <p><strong>Size:</strong> ${cat.width} x ${cat.height} pixels</p>
      <p>🐾 random meow!</p>
    </div>
  `).join('');

  contentArea.innerHTML = `<div class="cards-grid">${cardsHTML}</div>`;
}

// Render cat breeds
function renderBreeds(breeds) {
  if (!breeds || breeds.length === 0) {
    contentArea.innerHTML = '<div class="error">No breed data available.</div>';
    return;
  }

  // Show first 20 breeds to keep page responsive
  const limited = breeds.slice(0, 20);
  const cardsHTML = limited.map(breed => `
    <div class="card">
      <h3>${breed.name}</h3>
      <p><strong>Origin:</strong> ${breed.origin || 'Unknown'}</p>
      <p><strong>Temperament:</strong> ${breed.temperament || 'Not specified'}</p>
      <p><strong>Life span:</strong> ${breed.life_span} years</p>
      <p><em>${breed.description ? breed.description.substring(0, 100) + '…' : ''}</em></p>
    </div>
  `).join('');

  contentArea.innerHTML = `<div class="cards-grid">${cardsHTML}</div>`;
}

// Fetch random cat images
async function fetchCatImages() {
  showLoading('Fetching adorable cats...');
  try {
    const response = await fetch(IMAGES_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    renderImages(data);
  } catch (error) {
    console.error('Error fetching cats:', error);
    showError('Failed to load cat images. Check your internet connection');
  }
}

// Fetch cat breeds
async function fetchCatBreeds() {
  showLoading('Loading cat encyclopedia...');
  try {
    const response = await fetch(BREEDS_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    renderBreeds(data);
  } catch (error) {
    console.error('Error fetching breeds:', error);
    showError('Failed to load cat breeds. The Cat API might be busy');
  }
}

// Navigation handling
function setActiveButton(activeBtn) {
  [btnImages, btnBreeds].forEach(btn => {
    btn.classList.remove('active');
  });
  activeBtn.classList.add('active');
}

// Event listeners
btnImages.addEventListener('click', () => {
  setActiveButton(btnImages);
  fetchCatImages();
});

btnBreeds.addEventListener('click', () => {
  setActiveButton(btnBreeds);
  fetchCatBreeds();
});

// Start with cat images
fetchCatImages();