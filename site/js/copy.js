// Copy buttons for the command panels. Buttons start hidden in the HTML so
// that without JavaScript there is nothing on the page that does not work.
(() => {
  const status = document.getElementById('copy-status');

  const selectText = node => {
    const range = document.createRange();
    range.selectNodeContents(node);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  };

  const copy = async button => {
    const code = document.getElementById(button.dataset.copy);
    if (!code) return;
    try {
      if (!navigator.clipboard) throw new Error('clipboard unavailable');
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = 'Copied';
      status.textContent = 'Command copied';
      setTimeout(() => {
        button.textContent = 'Copy';
        status.textContent = '';
      }, 2000);
    } catch {
      selectText(code);
      status.textContent = 'Press Ctrl or Cmd + C to copy';
    }
  };

  for (const button of document.querySelectorAll('button.copy')) {
    button.hidden = false;
    button.addEventListener('click', () => copy(button));
  }
})();
