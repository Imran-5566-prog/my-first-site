const copyBtn = document.getElementById('copy-btn');

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText('@JnlteROCj');

  const oldText = copyBtn.textContent;
  copyBtn.textContent = 'Ник скопирован!';
  copyBtn.style.borderColor = '#10b981';

  setTimeout(() => {
    copyBtn.textContent = oldText;
    copyBtn.style.borderColor = '';
  }, 2000);
});
