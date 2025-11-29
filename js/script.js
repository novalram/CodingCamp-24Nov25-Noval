/// Temporary storage for tasks
let tasks = [];

function validateForm() {
    /// Get form values
    const todoInput = document.getElementById('todo-input').value;
    const dateInput = document.getElementById('date-input').value;

    /// Validate todo input and date input
    if (todoInput === '' || dateInput === '') {
        alert('Silakan isi aktivitas beserta tanggal.');
    }   else {
        addTask (todoInput, dateInput);

        // Clear input fields after adding the task
        document.getElementById('todo-input').value = '';
        document.getElementById('date-input').value = '';
    }
}

// Function to add a new task
function addTask(todo, date) {
    // Create a task object
    const task = {
taskList: todo,
date: date
    };
    // Add the task to the tasks array
    tasks.push(task);

    // Update the task list display
    displayTasks();
}
// Function to display tasks
function displayTasks() {
    const taskList = document.getElementById('todo-list');
    // Clear the existing task list
    taskList.innerHTML = '';
    // Check if there are tasks to display
    if (tasks.length === 0) {
        taskList.innerHTML = '<li>Tidak ada aktivitas saat ini</li>';
        return;
    }
    // Loop through the tasks and create list items
    tasks.forEach((task, index) => {
        const listItem = document.createElement('li');
        listItem.textContent = `${task.taskList} - ${task.date}`;
        taskList.appendChild(listItem);
    });
}

// Initial display of tasks
displayTasks(); 

// Function to clear all tasks
function clearTasks() {
    tasks = []; // Clear the tasks array
    displayTasks(); // Update the task list display
}

// Function to filter tasks by date
function filterTasksByDate() {
    // Get the selected date from the input
    const filterDateInput = document.getElementById('filter-date');
    const filterDate = filterDateInput.value;

    // Validate filter date input
    if (!filterDate) {
        alert('Silakan pilih tanggal filter terlebih dahulu pada kotak di samping tombol.');
        return; 
    }

    const filteredTasks = tasks.filter(task => task.date === filterDate);
    const taskList = document.getElementById('todo-list');
    
    taskList.innerHTML = '';
    
    if (filteredTasks.length === 0) {
        taskList.innerHTML = '<li>Tidak ada aktivitas untuk tanggal ini</li>';
        return;
    }

    filteredTasks.forEach((task) => {
        const listItem = document.createElement('li');
        listItem.textContent = `${task.taskList} - ${task.date}`;
        taskList.appendChild(listItem);
    });
}