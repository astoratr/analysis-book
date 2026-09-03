const status = document.getElementById('status');

window.addEventListener('online', () => status.textContent = "Status: Online");
window.addEventListener('offline', () => status.textContent = "Status: Offline");

if('serviceWorker' in navigator){
  navigator.serviceWorker.register('sw.js')
}