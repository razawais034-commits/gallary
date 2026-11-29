// Slider Element ko select karein
const sliderElement = document.getElementById('cricketSlider');
const mySlider = new bootstrap.Carousel(sliderElement);
const toggleBtn = document.getElementById('toggleBtn');

let isPlaying = true;

// Play / Pause Button Click Handle
toggleBtn.addEventListener('click', function () {
  if (isPlaying) {
    mySlider.pause();
    toggleBtn.innerText = 'Start Auto-Slide';
    toggleBtn.classList.replace('btn-success', 'btn-warning');
    isPlaying = false;
  } else {
    mySlider.cycle();
    toggleBtn.innerText = 'Pause Auto-Slide';
    toggleBtn.classList.replace('btn-warning', 'btn-success');
    isPlaying = true;
  }
});

// Keyboard Left & Right Arrow keys se slide change karein
document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowLeft') {
    mySlider.prev();
  } else if (e.key === 'ArrowRight') {
    mySlider.next();
  }
});