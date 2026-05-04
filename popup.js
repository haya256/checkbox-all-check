function setAllCheckboxes(checked) {
  const checkboxes = document.querySelectorAll('input[type="checkbox"]');
  checkboxes.forEach(cb => { cb.checked = checked; });
  return checkboxes.length;
}

async function run(checked) {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const results = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: setAllCheckboxes,
    args: [checked]
  });
  const count = results[0].result;
  document.getElementById('status').textContent =
    `${count} 件のチェックボックスを${checked ? 'チェック' : '解除'}しました`;
}

document.getElementById('checkAll').addEventListener('click', () => run(true));
document.getElementById('uncheckAll').addEventListener('click', () => run(false));
