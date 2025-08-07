
function trackPackage(event) {
  event.preventDefault();
  const code = document.getElementById('trackCode').value.trim();
  const result = document.getElementById('trackResult');

  if (code === '123456') {
    result.textContent = '✅ Colis livré';
    result.style.color = 'green';
  } else {
    result.textContent = '⛔ Code invalide';
    result.style.color = 'red';
  }
}
