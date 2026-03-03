const columns = document.querySelectorAll('.kanban_lista');
document.addEventListener('dragstart', (e) => {
    e.target.classList.add('dragging');
});
document.addEventListener('dragend', (e) => {
    e.target.classList.remove('dragging');
});

columns.forEach(column => {