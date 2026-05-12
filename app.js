function sanitize(text) {
  return text.trim();
}

function isValidTask(text) {
  return sanitize(text).length > 0;
}

function createTaskElement(text, onDelete) {
  const li = document.createElement('li');
  li.className = 'task-item';

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = text;

  const btn = document.createElement('button');
  btn.className = 'delete-btn';
  btn.setAttribute('aria-label', 'Delete task');
  btn.innerHTML = '&#x2715;';
  btn.addEventListener('click', onDelete);

  li.appendChild(span);
  li.appendChild(btn);
  return li;
}

function addTask(inputEl, listEl, errorEl) {
  const text = sanitize(inputEl.value);

  if (!isValidTask(text)) {
    errorEl.classList.remove('hidden');
    inputEl.focus();
    return false;
  }

  errorEl.classList.add('hidden');

  const li = createTaskElement(text, () => {
    listEl.removeChild(li);
  });

  listEl.appendChild(li);
  inputEl.value = '';
  inputEl.focus();
  return true;
}

if (typeof document !== 'undefined') {
  const input = document.getElementById('task-input');
  const addBtn = document.getElementById('add-btn');
  const taskList = document.getElementById('task-list');
  const errorMsg = document.getElementById('error-msg');

  if (addBtn) {
    addBtn.addEventListener('click', () => {
      addTask(input, taskList, errorMsg);
    });
  }

  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        addTask(input, taskList, errorMsg);
      }
    });
  }
}

module.exports = { sanitize, isValidTask, createTaskElement, addTask };
