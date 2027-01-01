import { isEscapeKey } from './utils.js';
import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { sendPhoto } from './api.js';
import { showSuccessMessage, showErrorMessage } from './messages.js';

const MAX_HASHTAG_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const FIELD_WRAPPER_CLASS = 'img-upload__field-wrapper';
const ERROR_TEXT_CLASS = 'img-upload__error';

const HASHTAG_PATTERN = /^#[a-zа-яё0-9]{1,19}$/i;

const uploadForm = document.querySelector('.img-upload__form');
const fileInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const hashtagField = uploadForm.querySelector('.text__hashtags');
const commentField = uploadForm.querySelector('.text__description');
const submitButton = uploadForm.querySelector('.img-upload__submit');
const previewImage = uploadForm.querySelector('.img-upload__preview img');
const effectPreviews = uploadForm.querySelectorAll('.effects__preview');

let currentFileUrl = null;

const pristine = new Pristine(uploadForm, {
  classTo: FIELD_WRAPPER_CLASS,
  errorTextParent: FIELD_WRAPPER_CLASS,
  errorTextClass: ERROR_TEXT_CLASS,
});

const getHashtags = (value) => value.trim().toLowerCase().split(/\s+/).filter((tag) => tag !== '');

const validateHashtagFormat = (value) => getHashtags(value).every((tag) => HASHTAG_PATTERN.test(tag));

const validateHashtagCount = (value) => getHashtags(value).length <= MAX_HASHTAG_COUNT;

const validateHashtagUnique = (value) => {
  const tags = getHashtags(value);
  return new Set(tags).size === tags.length;
};

const validateCommentLength = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(hashtagField, validateHashtagFormat,
  'Хэш-тег начинается с #, содержит только буквы и цифры, не длиннее 20 символов');
pristine.addValidator(hashtagField, validateHashtagCount,
  'Нельзя указать больше пяти хэш-тегов');
pristine.addValidator(hashtagField, validateHashtagUnique,
  'Хэш-теги не должны повторяться');
pristine.addValidator(commentField, validateCommentLength,
  'Комментарий не длиннее 140 символов');

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    closeUploadForm();
  }
};

function closeUploadForm() {
  if (currentFileUrl) {
    URL.revokeObjectURL(currentFileUrl);
    currentFileUrl = null;
  }
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);

  uploadForm.reset();
  pristine.reset();
  resetScale();
  resetEffects();
}

const onHashtagFieldKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.stopPropagation();
  }
};

const onCommentFieldKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.stopPropagation();
  }
};

const onFileInputChange = () => {
  const file = fileInput.files[0];

  if (file) {
    currentFileUrl = URL.createObjectURL(file);
    previewImage.src = currentFileUrl;
    effectPreviews.forEach((preview) => {
      preview.style.backgroundImage = `url(${currentFileUrl})`;
    });
  }

  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

const onFormSubmit = (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  submitButton.disabled = true;

  sendPhoto(new FormData(uploadForm))
    .then(() => {
      closeUploadForm();
      showSuccessMessage();
    })
    .catch(() => {
      showErrorMessage();
    })
    .finally(() => {
      submitButton.disabled = false;
    });
};

fileInput.addEventListener('change', onFileInputChange);
cancelButton.addEventListener('click', closeUploadForm);
hashtagField.addEventListener('keydown', onHashtagFieldKeydown);
commentField.addEventListener('keydown', onCommentFieldKeydown);
uploadForm.addEventListener('submit', onFormSubmit);
