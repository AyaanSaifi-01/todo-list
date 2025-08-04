const input = document.querySelector('#task input[type=text]');
const button = document.querySelector('#task .btn');

const ul = document.createElement('ul');
document.body.appendChild(ul);

function addTask() {
    const task = input.value.trim();

    if(task) {
        const li = document.createElement('li');
        li.style.textAlign = 'center';
        li.textContent = task;

        const deleteButton = document.createElement('button');
        deleteButton.textContent = '🗑️';
        deleteButton.classList.add('delete-btn');
        deleteButton.onclick = () => li.remove();

        li.appendChild(deleteButton);
        ul.appendChild(li);

        input.value = '';
    }
}

button.addEventListener('click', addTask);

input.addEventListener('keydown', (event) => {
    if(event.key == 'Enter') {
        addTask();
    }
});