const SCALE_STEP = 25;
const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_DEFAULT = 100;

const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const scaleInput = document.querySelector('.scale__control--value');
const previewImage = document.querySelector('.img-upload__preview img');

const setScale = (value) => {
  scaleInput.value = `${value}%`;
  previewImage.style.transform = `scale(${value / 100})`;
};

const onSmallerButtonClick = () => {
  const current = parseInt(scaleInput.value, 10);
  setScale(Math.max(SCALE_MIN, current - SCALE_STEP));
};

const onBiggerButtonClick = () => {
  const current = parseInt(scaleInput.value, 10);
  setScale(Math.min(SCALE_MAX, current + SCALE_STEP));
};

const resetScale = () => setScale(SCALE_DEFAULT);

smallerButton.addEventListener('click', onSmallerButtonClick);
biggerButton.addEventListener('click', onBiggerButtonClick);

export { resetScale };
