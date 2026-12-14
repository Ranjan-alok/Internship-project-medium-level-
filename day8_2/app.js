import { fetchCharacters } from './api.js';
import { validateSearchInput } from './validation.js';
import { showToast } from './toast.js';
import { showLoading, hideLoading } from './loading.js';
import { activateTab, getTabForKey } from './tabs.js';

const searchInput = document.getElementById('searchInput');
const searchForm = document.getElementById('searchForm');
const searchBtn = document.getElementById('searchBtn');
const resetBtn = document.getElementById('resetBtn');
const cardContainer = document.getElementById('cardContainer');
const resultsSummary = document.getElementById('resultsSummary');
const tabs = [...document.querySelectorAll('[role="tab"]')];
let requestId = 0;

function displayCharacters(characters) {
  cardContainer.replaceChildren();
  if (characters.length === 0) {
    resultsSummary.textContent = 'No records found. Try another keyword.';
    showToast('No records found. Try another keyword.', 'info');
    return;
  }
  const fragment = document.createDocumentFragment();
  characters.forEach(character => {
    const card = document.createElement('article');
    card.className = 'card';
    const image = document.createElement('img');
    image.src = character.image;
    image.alt = `Portrait of ${character.name}`;
    image.loading = 'lazy';
    image.width = 300;
    image.height = 220;
    const title = document.createElement('h3');
    title.textContent = character.name;
    const species = document.createElement('p'); species.textContent = `Category: ${character.species}`;
    const status = document.createElement('p'); status.textContent = `Status: ${character.status}`;
    const location = document.createElement('p'); location.textContent = `Location: ${character.location.name}`;
    card.append(image, title, species, status, location);
    fragment.append(card);
  });
  cardContainer.append(fragment);
  resultsSummary.textContent = `${characters.length} ${characters.length === 1 ? 'record' : 'records'} displayed.`;
}

async function loadCharacters(search = '') {
  const currentRequest = ++requestId;
  searchBtn.disabled = true;
  resultsSummary.textContent = 'Loading collection…';
  showLoading();
  try {
    const characters = await fetchCharacters(search);
    if (currentRequest !== requestId) return;
    displayCharacters(characters);
  } catch (error) {
    if (currentRequest !== requestId) return;
    cardContainer.replaceChildren();
    resultsSummary.textContent = 'The collection could not be loaded. Please try again.';
    showToast(error?.name === 'AbortError' ? 'The request timed out. Please try again.' : 'Unable to fetch the collection. Check your connection and try again.', 'error');
    console.error('Collection request failed:', error);
  } finally {
    if (currentRequest === requestId) {
      hideLoading();
      searchBtn.disabled = false;
    }
  }
}

searchForm.addEventListener('submit', event => {
  event.preventDefault();
  const value = searchInput.value;
  const validation = validateSearchInput(value);
  if (!validation.valid) {
    resultsSummary.textContent = validation.message;
    showToast(validation.message, 'error');
    searchInput.focus();
    return;
  }
  loadCharacters(value.trim());
});

resetBtn.addEventListener('click', () => {
  searchInput.value = '';
  loadCharacters();
  searchInput.focus();
});

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab, tabs));
  tab.addEventListener('keydown', event => {
    const nextIndex = getTabForKey(event.key, index, tabs.length);
    if (nextIndex >= 0) {
      event.preventDefault();
      activateTab(tabs[nextIndex], tabs);
    }
  });
});

loadCharacters();
