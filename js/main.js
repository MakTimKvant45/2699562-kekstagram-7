import { loadPhotos } from './api.js';
import { renderPictures } from './render.js';
import { showDataError } from './messages.js';
import './form.js';

loadPhotos()
  .then(renderPictures)
  .catch(showDataError);
