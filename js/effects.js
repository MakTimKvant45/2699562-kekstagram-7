const EFFECT_SETTINGS = {
  chrome: {
    range: { min: 0, max: 1 }, start: 1, step: 0.1,
    getFilter: (value) => `grayscale(${value})`,
  },
  sepia: {
    range: { min: 0, max: 1 }, start: 1, step: 0.1,
    getFilter: (value) => `sepia(${value})`,
  },
  marvin: {
    range: { min: 0, max: 100 }, start: 100, step: 1,
    getFilter: (value) => `invert(${value}%)`,
  },
  phobos: {
    range: { min: 0, max: 3 }, start: 3, step: 0.1,
    getFilter: (value) => `blur(${value}px)`,
  },
  heat: {
    range: { min: 1, max: 3 }, start: 3, step: 0.1,
    getFilter: (value) => `brightness(${value})`,
  },
};

const DEFAULT_EFFECT = 'none';

const uploadForm = document.querySelector('.img-upload__form');

const effectsList = uploadForm.querySelector('.effects__list');
const sliderContainer = uploadForm.querySelector('.img-upload__effect-level');
const sliderElement = uploadForm.querySelector('.effect-level__slider');
const effectValueInput = uploadForm.querySelector('.effect-level__value');
const previewImage = uploadForm.querySelector('.img-upload__preview img');

let currentEffect = DEFAULT_EFFECT;

noUiSlider.create(sliderElement, {
  range: { min: 0, max: 1 },
  start: 1,
  step: 0.1,
  connect: 'lower',
});

const applyEffectValue = (value) => {
  effectValueInput.value = value;
  previewImage.style.filter = currentEffect === DEFAULT_EFFECT
    ? ''
    : EFFECT_SETTINGS[currentEffect].getFilter(value);
};

sliderElement.noUiSlider.on('update', (values, handle) => {
  applyEffectValue(Number(values[handle]));
});

const setEffect = (effectName) => {
  currentEffect = effectName;

  if (effectName === DEFAULT_EFFECT) {
    sliderContainer.classList.add('hidden');
    previewImage.style.filter = '';
    effectValueInput.value = '';
    return;
  }

  const settings = EFFECT_SETTINGS[effectName];
  sliderContainer.classList.remove('hidden');
  sliderElement.noUiSlider.updateOptions({
    range: settings.range,
    start: settings.start,
    step: settings.step,
  });
  applyEffectValue(settings.start);
};

const onEffectsListChange = (evt) => {
  if (evt.target.matches('.effects__radio')) {
    setEffect(evt.target.value);
  }
};

const resetEffects = () => setEffect(DEFAULT_EFFECT);

effectsList.addEventListener('change', onEffectsListChange);
setEffect(DEFAULT_EFFECT);

export { resetEffects };
