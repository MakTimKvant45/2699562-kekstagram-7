import { isEscapeKey } from './utils.js';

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

  message.querySelector(buttonSelector).addEventListener('click', closeMessage);
  document.addEventListener('keydown', onDocumentKeydown, true);
  document.addEventListener('click', onDocumentClick);
};

const showSuccessMessage = () => showMessage('#success', '.success__button');
const showErrorMessage = () => showMessage('#error', '.error__button');

const showDataError = () => {
  const errorBlock = document.createElement('div');
  errorBlock.classList.add('data-error');
  errorBlock.textContent = 'Не удалось загрузить фотографии. Проверьте соединение и обновите страницу.';
  document.body.append(errorBlock);
};

function closeMessage(){
  if (!activeMessage) {
    return;
  }
  activeMessage.remove();
  activeMessage = null;
  document.removeEventListener('keydown', onDocumentKeydown, true);
  document.removeEventListener('click', onDocumentClick);
}
export { showSuccessMessage, showErrorMessage, showDataError };
