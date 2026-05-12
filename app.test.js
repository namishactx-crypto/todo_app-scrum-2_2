const { sanitize, isValidTask, createTaskElement, addTask } = require('./app');

describe('sanitize', () => {
  test('trims leading and trailing whitespace', () => {
    expect(sanitize('  hello  ')).toBe('hello');
  });

  test('returns empty string when input is only whitespace', () => {
    expect(sanitize('   ')).toBe('');
  });

  test('leaves already-trimmed text unchanged', () => {
    expect(sanitize('buy milk')).toBe('buy milk');
  });

  test('trims tabs and newlines', () => {
    expect(sanitize('\t task \n')).toBe('task');
  });
});

describe('isValidTask', () => {
  test('returns true for a normal task string', () => {
    expect(isValidTask('Fix bug')).toBe(true);
  });

  test('returns false for an empty string', () => {
    expect(isValidTask('')).toBe(false);
  });

  test('returns false for a whitespace-only string', () => {
    expect(isValidTask('   ')).toBe(false);
  });

  test('returns true for a single non-space character', () => {
    expect(isValidTask('x')).toBe(true);
  });

  test('returns true for text surrounded by whitespace', () => {
    expect(isValidTask('  write tests  ')).toBe(true);
  });
});

describe('createTaskElement', () => {
  test('returns an <li> with class task-item', () => {
    const li = createTaskElement('Test task', jest.fn());
    expect(li.tagName).toBe('LI');
    expect(li.className).toBe('task-item');
  });

  test('renders the task text in a span.task-text', () => {
    const li = createTaskElement('Buy groceries', jest.fn());
    const span = li.querySelector('span.task-text');
    expect(span).not.toBeNull();
    expect(span.textContent).toBe('Buy groceries');
  });

  test('renders a delete button with correct aria-label', () => {
    const li = createTaskElement('Walk dog', jest.fn());
    const btn = li.querySelector('button.delete-btn');
    expect(btn).not.toBeNull();
    expect(btn.getAttribute('aria-label')).toBe('Delete task');
  });

  test('calls onDelete when delete button is clicked', () => {
    const onDelete = jest.fn();
    const li = createTaskElement('Learn Jest', onDelete);
    const btn = li.querySelector('button.delete-btn');
    btn.click();
    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});

describe('addTask', () => {
  function makeElements(inputValue = '') {
    const inputEl = document.createElement('input');
    inputEl.value = inputValue;

    const listEl = document.createElement('ul');

    const errorEl = document.createElement('p');
    errorEl.classList.add('hidden');

    return { inputEl, listEl, errorEl };
  }

  test('returns true and appends an <li> for a valid task', () => {
    const { inputEl, listEl, errorEl } = makeElements('Write report');
    const result = addTask(inputEl, listEl, errorEl);
    expect(result).toBe(true);
    expect(listEl.querySelectorAll('li').length).toBe(1);
  });

  test('clears the input field after a successful add', () => {
    const { inputEl, listEl, errorEl } = makeElements('Clean desk');
    addTask(inputEl, listEl, errorEl);
    expect(inputEl.value).toBe('');
  });

  test('hides the error element after a successful add', () => {
    const { inputEl, listEl, errorEl } = makeElements('Valid task');
    errorEl.classList.remove('hidden');
    addTask(inputEl, listEl, errorEl);
    expect(errorEl.classList.contains('hidden')).toBe(true);
  });

  test('returns false and shows error for an empty input', () => {
    const { inputEl, listEl, errorEl } = makeElements('');
    const result = addTask(inputEl, listEl, errorEl);
    expect(result).toBe(false);
    expect(errorEl.classList.contains('hidden')).toBe(false);
    expect(listEl.querySelectorAll('li').length).toBe(0);
  });

  test('returns false and shows error for whitespace-only input', () => {
    const { inputEl, listEl, errorEl } = makeElements('    ');
    const result = addTask(inputEl, listEl, errorEl);
    expect(result).toBe(false);
    expect(errorEl.classList.contains('hidden')).toBe(false);
  });

  test('trims whitespace from input before creating the task', () => {
    const { inputEl, listEl, errorEl } = makeElements('  Pay bills  ');
    addTask(inputEl, listEl, errorEl);
    const span = listEl.querySelector('span.task-text');
    expect(span.textContent).toBe('Pay bills');
  });

  test('clicking delete removes the task from the list', () => {
    const { inputEl, listEl, errorEl } = makeElements('Temporary task');
    addTask(inputEl, listEl, errorEl);
    expect(listEl.querySelectorAll('li').length).toBe(1);
    const btn = listEl.querySelector('button.delete-btn');
    btn.click();
    expect(listEl.querySelectorAll('li').length).toBe(0);
  });

  test('can add multiple tasks independently', () => {
    const { inputEl, listEl, errorEl } = makeElements('Task one');
    addTask(inputEl, listEl, errorEl);
    inputEl.value = 'Task two';
    addTask(inputEl, listEl, errorEl);
    expect(listEl.querySelectorAll('li').length).toBe(2);
  });
});
