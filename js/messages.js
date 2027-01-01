import { isEscapeKey } from './utils.js';

const SUCCESS_TEMPLATE = '#success';
const SUCCESS_BUTTON = '.success__button';
const ERROR_TEMPLATE = '#error';
const ERROR_BUTTON = '.error__button';
const DATA_ERROR_MESSAGE = 'Не удалось загрузить фотографии. Проверьте соединение и обновите страницу.';

let activeMessage = null;

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.stopPropagation();
    closeMessage();
  }
};

const onDocumentClick = (evt) => {
  if (activeMessage && !activeMessage.contains(evt.target)) {
    closeMessage();
  }
};

const showMessage = (templateSelector, buttonSelector) => {
  closeMessage();

  const message = document.querySelector(templateSelector).content.firstElementChild.cloneNode(true);
  document.body.append(message);
  activeMessage = message;

  const onCloseMessage = () => closeMessage();
  message.querySelector(buttonSelector).addEventListener('click', onCloseMessage);
  document.addEventListener('keydown', onDocumentKeydown, true);
  document.addEventListener('click', onDocumentClick);
};

const showSuccessMessage = () => showMessage(SUCCESS_TEMPLATE, SUCCESS_BUTTON);
const showErrorMessage = () => showMessage(ERROR_TEMPLATE, ERROR_BUTTON);

const showDataError = () => {
  const errorBlock = document.createElement('div');
  errorBlock.classList.add('data-error');
  errorBlock.textContent = DATA_ERROR_MESSAGE;
  document.body.append(errorBlock);
};

function closeMessage() {
  if (!activeMessage) {
    return;
  }
  activeMessage.remove();
  activeMessage = null;
  document.removeEventListener('keydown', onDocumentKeydown, true);
  document.removeEventListener('click', onDocumentClick);
}
export { showSuccessMessage, showErrorMessage, showDataError };
