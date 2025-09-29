let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
function savetask() {
    localStorage.setItem('tasks', JSON.stringify(tasks));}
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    document.getElementById('total-count').textContent = total;
    document.getElementById('completed-count').textContent = completed;
}



function rendertask() {
    const taskList = document.getElementById('list');
    taskList.innerHTML = '';
    
    tasks.forEach(task => {
        const taskItem = document.createElement('li');
        taskItem.className = 'task-item';
        
        taskItem.innerHTML = `
            <span class="${task.completed ? 'completed' : ''}">${task.text}</span>
            <div>
                <button class="complete-btn" data-id="${task.id}">
                    ${task.completed ? 'annuler' : 'terminer'}
                </button>
                <button class="delete-btn" data-id="${task.id}">suprimer</button>
            </div>
        `;
        
        taskList.appendChild(taskItem);
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            deletetask(id);
        });
    });
    
    document.querySelectorAll('.complete-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            completetask(id);
        });
    });
    
    updateStats();
}

function addtask() {
    const taskInput = document.getElementById('input');
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        alert('entrer une tache');
        return;
    }
    
    const newTask = {
        text: taskText,
        completed: false,
        id: Date.now()
    };
    
    tasks.push(newTask);
    savetask();
    rendertask();
    
    taskInput.value = '';
    taskInput.focus();
}

function deletetask(id) {
    tasks = tasks.filter(task => task.id !== id);
    savetask();
    rendertask();
}
function completetask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    savetask();
    rendertask();
}
document.getElementById('add-btn').addEventListener('click', addtask);
document.getElementById('input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') addtask();
});



document.getElementById('clear-all').addEventListener('click', function() {
    if (confirm('supprimer tous?')) {
        tasks = [];
        savetask();
        rendertask();
    }
});

document.getElementById('search-input').addEventListener('input', function(e) {
    const searchText = e.target.value.toLowerCase();
    const taskItems = document.querySelectorAll('.task-item');
    
    taskItems.forEach(item => {
        const text = item.querySelector('span').textContent.toLowerCase();
        item.style.display = text.includes(searchText) ? 'flex' : 'none';
    });
});
document.addEventListener('DOMContentLoaded', function() {
    rendertask();
    console.log('charge success');
});