document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const addButton = document.getElementById('add-button');
    const todoList = document.getElementById('todo-list');

    // ページ読み込み時にlocalStorageからデータを読み込む
    loadTodos();

    addButton.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });

    function addTodo() {
        const taskText = todoInput.value.trim();
        if (taskText === '') {
            alert('タスクを入力してください');
            return;
        }

        createTodoElement(taskText);
        saveTodos();
        todoInput.value = '';
    }

    function createTodoElement(taskText) {
        const li = document.createElement('li');
        li.textContent = taskText;

        const deleteButton = document.createElement('button');
        deleteButton.textContent = '削除';
        deleteButton.classList.add('delete-button');
        deleteButton.addEventListener('click', () => {
            li.remove();
            saveTodos();
        });

        li.appendChild(deleteButton);
        todoList.appendChild(li);
    }

    // 現在のリストの状態をlocalStorageに保存する関数
    function saveTodos() {
        const tasks = [];
        document.querySelectorAll('#todo-list li').forEach(li => {
            // 削除ボタンのテキストを除外してタスク名だけを保存
            tasks.push(li.firstChild.textContent);
        });
        localStorage.setItem('todos', JSON.stringify(tasks));
    }

    // localStorageからデータを読み込んでリストを再構築する関数
    function loadTodos() {
        const tasks = JSON.parse(localStorage.getItem('todos'));
        if (tasks) {
            tasks.forEach(task => createTodoElement(task));
        }
    }
});