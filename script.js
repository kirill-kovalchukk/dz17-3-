// 1
const button = document.getElementById('myButton');
const input = document.getElementById('myInput');

button.addEventListener('click', () => {
  button.textContent = input.value;
});

// 2
const image = document.getElementById('myImage');
image.src = 'images/weather-6081.webp';

// 3
const link = document.getElementById('myLink');
const img = document.getElementById('linkImage');

link.href = 'https://newsite.com';
img.setAttribute('alt', 'Опис нового зображення');

// 4
const firstItem = document.getElementById('firstItem');
firstItem.textContent = 'Новий текст першого елемента';
