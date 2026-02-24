const categories = ['Прочее','Работа', 'Дом', 'Учеба'];
const colors = ['black', 'red', 'orange', 'yellow', 'green', 'blue', 'purple'];

const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

function addTask() {
  const text = taskInput.value.trim();
  if (text === '') {
    alert('Пожалуйста, введите задачу');
    return;
  }

  const li = document.createElement('li');

  // Текст задачи
  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = text;

  const btnContainer = document.createElement('div');
  btnContainer.className = 'task-buttons';

  // Кнопка галочки (отметить выполненную)
  const checkBtn = document.createElement('button');
  checkBtn.innerHTML = '✔';
  checkBtn.onclick = () => {
    if (span.style.textDecoration === 'line-through') {
      span.style.textDecoration = 'none';
      span.style.color = ''; // сброс цвета
    } else {
      span.style.textDecoration = 'line-through';
      span.style.color = 'gray'; // делаем серым
    }
  };

  // Меню "..."
  const menuButton = document.createElement('button');
  menuButton.innerHTML = '⋯';

  // Контейнер меню
  const menu = document.createElement('div');
  menu.className = 'menu';

  // Кнопка "Удалить"
  const deleteOption = document.createElement('div');
  deleteOption.textContent = 'Удалить';
  deleteOption.style.cursor = 'pointer';
  deleteOption.onclick = () => {
    taskList.removeChild(li);
  };

  // Кнопка "Категория"
  const categoryBtn = document.createElement('div');
  categoryBtn.textContent = 'Категория';
  categoryBtn.style.cursor = 'pointer';
  categoryBtn.style.padding = '4px 0';
  categoryBtn.style.borderTop = '1px solid #ccc';
  categoryBtn.onclick = () => {
    showCategoryMenu(categoryMenuContainer, span);
  };

  // контейнер для каталога и выбора цвета текста
  const categoryMenuContainer = document.createElement('div');
  categoryMenuContainer.style.display = 'none'; // изначально скрыт
  categoryMenuContainer.style.border = '1px solid #ccc';
  categoryMenuContainer.style.borderRadius = '6px';
  categoryMenuContainer.style.padding = '8px';
  categoryMenuContainer.style.marginTop = '8px';
  categoryMenuContainer.style.backgroundColor = '#fff';
  categoryMenuContainer.style.position = 'relative';

  // Внутри — зона для выбора категории
  const categorySelectDiv = document.createElement('div');
  categorySelectDiv.innerHTML = '<strong>Выберите категорию:</strong>';

  const categorySelect = document.createElement('select');
  categories.forEach(c => {
    const option = document.createElement('option');
    option.value = c;
    option.textContent = c;
    categorySelect.appendChild(option);
  });
  categorySelect.onchange = () => {
    span.setAttribute('data-category', categorySelect.value);
  };
  categorySelectDiv.appendChild(categorySelect);

  // Кнопка для добавления новой категории
  const addCategoryInput = document.createElement('input');
  addCategoryInput.type = 'text';
  addCategoryInput.placeholder = 'Новая категория';
  addCategoryInput.style.display = 'block';
  addCategoryInput.style.marginTop = '8px';

  const addCategoryButton = document.createElement('button');
  addCategoryButton.textContent = 'Добавить категорию';
  addCategoryButton.style.marginTop = '4px';
  addCategoryButton.onclick = () => {
    const newCat = addCategoryInput.value.trim();
    if (newCat && !categories.includes(newCat)) {
      categories.push(newCat);
      const newOption = document.createElement('option');
      newOption.value = newCat;
      newOption.textContent = newCat;
      categorySelect.appendChild(newOption);
      categorySelect.value = newCat;
      span.setAttribute('data-category', newCat);
      addCategoryInput.value = '';
    }
  };

  // Добавляем в контейнер
  categoryMenuContainer.appendChild(categorySelectDiv);
  categoryMenuContainer.appendChild(addCategoryInput);
  categoryMenuContainer.appendChild(addCategoryButton);

  // Область для выбора цвета текста
  const colorDiv = document.createElement('div');
  colorDiv.innerHTML = '<strong>Выберите цвет текста:</strong>';
  colorDiv.style.marginTop = '8px';

  colors.forEach(c => {
    const colorSquare = document.createElement('div');
    colorSquare.style.width = '20px';
    colorSquare.style.height = '20px';
    colorSquare.style.display = 'inline-block';
    colorSquare.style.backgroundColor = c;
    colorSquare.style.marginRight = '8px';
    colorSquare.style.cursor = 'pointer';
    colorSquare.onclick = () => {
      span.style.color = c;
    };
    colorDiv.appendChild(colorSquare);
  });

  // Добавляем в контейнер
  categoryMenuContainer.appendChild(colorDiv);

  // Функция показывать/скрывать меню выбора категории
  function showCategoryMenu(container, span) {
    container.style.display = container.style.display === 'none' ? 'block' : 'none';
  }

  // Обработка клика по "..."
  menuButton.onclick = (event) => {
    event.stopPropagation();
    // проверяем, есть ли класс show (меню уже открыто)
    if (menu.classList.contains('show')) {
      menu.classList.remove('show'); // закрываем
    } else {
      // скрываем все другие меню
      document.querySelectorAll('.menu.show').forEach(m => m.classList.remove('show'));
      // показываем это
      menu.classList.add('show');
    }
  };

  // Т.к. меню может быть открыто, добавим стили чтобы показывать его
  // В CSS убедитесь, что:
  // .menu { display: none; }
  // .menu.show { display: block; }

  // Собираем все
  menu.appendChild(deleteOption);
  menu.appendChild(categoryBtn);
  menu.appendChild(categoryMenuContainer);

  // вставляем
  btnContainer.appendChild(checkBtn);
  btnContainer.appendChild(menuButton);
  btnContainer.appendChild(menu);

  li.appendChild(span);
  li.appendChild(btnContainer);
  taskList.appendChild(li);

  taskInput.value = '';
  taskInput.focus();
}

function showCategoryMenu(container, span) {
  if (container.style.display === 'none') {
    container.style.display = 'block';
  } else {
    container.style.display = 'none';
  }
}

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});