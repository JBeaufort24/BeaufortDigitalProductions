const counterBtn = document.getElementById('counter-btn');
const countEl = document.getElementById('count');
const pulseBtn = document.getElementById('pulse-btn');

let count = 0;

if (counterBtn && countEl) {
  counterBtn.addEventListener('click', () => {
    count++;
    countEl.textContent = count;
    console.log('Button clicked:', count);
  });
}

if (pulseBtn) {
  pulseBtn.addEventListener('click', () => {
    console.log('Hello from FluxPad JS!', { clicks: count, time: new Date().toLocaleTimeString() });
  });
}