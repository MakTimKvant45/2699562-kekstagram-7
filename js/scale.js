const SCALE_STEP = 25;
const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_DEFAULT = 100;

const uploadForm = document.querySelector('.img-upload__form');

const smallerButton = uploadForm.querySelector('.scale__control--smaller');
const biggerButton = uploadForm.querySelector('.scale__control--bigger');
const scaleInput = uploadForm.querySelector('.scale__control--value');
const previewImage = uploadForm.querySelector('.img-upload__preview img');

const setScale = (value) => {
  scaleInput.value = `${value}%`;
  previewImage.style.transform = `scale(${value / 100})`;
};

const onSmallerButtonClick = () => {
  const currentScale = parseInt(scaleInput.value, 10);
  setScale(Math.max(SCALE_MIN, currentScale - SCALE_STEP));
};

const onBiggerButtonClick = () => {
  const currentScale = parseInt(scaleInput.value, 10);
  setScale(Math.min(SCALE_MAX, currentScale + SCALE_STEP));
};

const resetScale = () => setScale(SCALE_DEFAULT);

smallerButton.addEventListener('click', onSmallerButtonClick);
biggerButton.addEventListener('click', onBiggerButtonClick);

export { resetScale };
