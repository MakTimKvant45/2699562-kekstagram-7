import { loadPhotos } from './api.js';
import { renderPictures } from './render.js';
import { showDataError } from './messages.js';
import './form.js';
import { initFilters } from './filters.js';

loadPhotos()
  .then((photos) => {
    renderPictures(photos);
    initFilters(photos);
  })
  .catch(showDataError);
