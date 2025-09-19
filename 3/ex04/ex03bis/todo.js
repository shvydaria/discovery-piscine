$(document).ready(function() {
  const $ftList = $('#ft_list');
  const $newBtn = $('#new-btn');

  // --- Cookie Helper Functions (Native JS, as jQuery doesn't have a built-in cookie handler) ---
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
      if (c.indexOf(nameEQ) === 0) return decodeURIComponent(c.substring(nameEQ.length, c.length));
    }
    return null;
  }

  // --- To-Do Logic Functions (jQuery version) ---

  function saveTodos() {
    const todos = [];
    // Use jQuery's .each() to iterate
    $ftList.find('.todo-item').each(function() {
      todos.push($(this).text());
    });
    setCookie('todoList', JSON.stringify(todos.reverse()), 365);
  }

  function createTodo(text) {
    // Create a new div with jQuery, add class, text, and click event
    const $todoDiv = $('<div></div>')
      .addClass('todo-item')
      .text(text)
      .on('click', function() {
        if (confirm('Do you want to remove this to-do?')) {
          $(this).remove(); // 'this' refers to the clicked element
          saveTodos();
        }
      });

    // Prepend the new element to the list
    $ftList.prepend($todoDiv);
  }

  function loadTodos() {
    const savedTodos = getCookie('todoList');
    if (savedTodos) {
      const todos = JSON.parse(savedTodos);
      // Use jQuery's $.each to iterate
      $.each(todos, function(index, text) {
        createTodo(text);
      });
    }
  }

  // --- Event Listeners ---

  $newBtn.on('click', function() {
    const todoText = prompt('Enter a new to-do:');
    if (todoText && todoText.trim() !== '') {
      createTodo(todoText.trim());
      saveTodos();
    }
  });

  // Initial load
  loadTodos();
});
