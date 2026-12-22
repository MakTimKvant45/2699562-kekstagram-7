const SERVER_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const loadPhotos = async () => {
  const response = await fetch(`${SERVER_URL}/data`);

  if (!response.ok) {
    throw new Error(`Не удалось загрузить фотографии: ${response.status}`);
  }

  return response.json();
};

const sendPhoto = async (formData) => {
  const response = await fetch(SERVER_URL, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Не удалось отправить фотографию: ${response.status}`);
  }

  return response;
};

export { loadPhotos, sendPhoto };
