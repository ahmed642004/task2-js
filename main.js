const lightBulb = document.getElementById('lightBulb');
const onBtn = document.getElementById('onBtn');
const offBtn = document.getElementById('offBtn');

const bulbOffSrc = 'https://www.w3schools.com/js/pic_bulboff.gif';
const bulbOnSrc = 'https://www.w3schools.com/js/pic_bulbon.gif';

onBtn.addEventListener('click', () => {
    lightBulb.src = bulbOnSrc;
    lightBulb.alt = "Light bulb turned on";
});

offBtn.addEventListener('click', () => {
    lightBulb.src = bulbOffSrc;
    lightBulb.alt = "Light bulb turned off";
});