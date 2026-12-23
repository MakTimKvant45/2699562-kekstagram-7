import { getRandomInteger, debounce } from './utils.js';
import { renderPictures, clearPictures } from './render.js';

const RANDOM_PHOTOS_COUNT = 10;
const RERENDER_DELAY = 500;
const FilterId = {
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filtersSection = document.querySelector('.img-filters');
const filtersForm = document.querySelector('.img-filters__form');
const filterButtons = filtersForm.querySelectorAll('.img-filters__button');

let originalPhotos = [];

const getDiscussedPhotos = (photos) =>
  photos.slice().sort((a, b) => b.comments.length - a.comments.length);

const getRandomPhotos = (photos) => {
  const copy = photos.slice();
  const result = [];
  const count = Math.min(RANDOM_PHOTOS_COUNT, copy.length);

  for (let i = 0; i < count; i++) {
    const index = getRandomInteger(0, copy.length - 1);
    result.push(copy.splice(index, 1)[0]);
  }

  return result;
};

const getFilteredPhotos = (filterId) => {
  switch (filterId) {
    case FilterId.RANDOM:
      return getRandomPhotos(originalPhotos);
    case FilterId.DISCUSSED:
      return getDiscussedPhotos(originalPhotos);
    default:
      return originalPhotos;
  }
};

const updatePictures = (filterId) => {
  clearPictures();
  renderPictures(getFilteredPhotos(filterId));
};

const debouncedUpdatePictures = debounce(updatePictures, RERENDER_DELAY);

const onFiltersFormClick = (evt) => {
  const button = evt.target.closest('.img-filters__button');
  if (!button) {
    return;
  }

  filterButtons.forEach((filterButton) => {
    filterButton.classList.toggle('img-filters__button--active', filterButton === button);
  });

  debouncedUpdatePictures(button.id);
};

const initFilters = (photos) => {
  originalPhotos = photos;
  filtersSection.classList.remove('img-filters--inactive');
  filtersForm.addEventListener('click', onFiltersFormClick);
};

export { initFilters };
