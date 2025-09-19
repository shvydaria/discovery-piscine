document.addEventListener('DOMContentLoaded', function() {
  const ftList = document.getElementById('ft_list');
  const newBtn = document.getElementById('new-btn');

  // --- Cookie Helper Functions ---
  function setCookie(name, value, days) {
    let expires = "";
    if (days) {
      const date = new Date();
      date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
      expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (encodeURIComponent(value) || "") + expires + "; path=/; SameSite=Lax";
  }

  function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === ' ') c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) {
        return decodeURIComponent(c.substring(nameEQ.length, c.length));
      }
    }
    return null;
  }

  // --- To-Do Logic Functions ---
  function saveTodos() {
    const todos = [];
    ftList.querySelectorAll('.todo-item').forEach(item => {
      todos.push(item.textContent);
    });
    setCookie('todoList', JSON.stringify(todos.reverse()), 365);
  }
  function createTodo(text) {
    const todoDiv = document.createElement('div');
    todoDiv.className = 'todo-item';
    todoDiv.textContent = text;
    todoDiv.addEventListener('click', function() {
      if (confirm('Do you want to remove this to-do?')) {
        todoDiv.remove();
        saveTodos();
      }
    });
    ftList.prepend(todoDiv);
  }
  function loadTodos() {
    const savedTodos = getCookie('todoList');
    if (savedTodos) {
      const todos = JSON.parse(savedTodos);
      todos.forEach(text => createTodo(text));
    }
  }

  // --- Event Listeners ---
  newBtn.addEventListener('click', function() {
    const todoText = prompt('Enter a new to-do:');
    if (todoText && todoText.trim() !== '') {
      createTodo(todoText.trim());
      saveTodos();
    }
  });
  loadTodos();
});
