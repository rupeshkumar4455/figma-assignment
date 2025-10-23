 // ----- TAB SWITCHING -----
const tabs = document.querySelectorAll('.tab-btn');

const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active-tab'));
    tab.classList.add('active-tab');

    contents.forEach(c => c.classList.add('hidden'));
    document.getElementById(tab.dataset.tab).classList.remove('hidden');
  });
});

// ----- ADD IMAGE FUNCTIONALITY -----
const addImageBtn = document.getElementById('addImageBtn');
const gallery = document.getElementById('gallery');

addImageBtn.addEventListener('click', () => {
  const img = document.createElement('img');
  img.src = `https://source.unsplash.com/random/300x300?sig=${Date.now()}`;
  img.className =
    "w-full h-40 object-cover transition-transform duration-300 hover:scale-110 hover:opacity-80 rounded-xl";
  const div = document.createElement('div');
  div.className = "gallery-img flex-shrink-0 w-40 overflow-hidden rounded-xl";
  div.appendChild(img);
  gallery.appendChild(div);
});

// ----- SCROLL ARROW FUNCTIONALITY -----
const galleryContainer = document.getElementById('gallery');
const leftArrow = document.getElementById('leftArrow');
const rightArrow = document.getElementById('rightArrow');

leftArrow.addEventListener('click', () => {
  galleryContainer.scrollBy({ left: -200, behavior: 'smooth' });
});

rightArrow.addEventListener('click', () => {
  galleryContainer.scrollBy({ left: 200, behavior: 'smooth' });
});
