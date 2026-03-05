document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('dragstart', e => {
        e.currentTarget.classList.add('dragging');
        
    });
    card.addEventListener('dragend', e => {
        e.currentTarget.classList.remove('dragging');
    });
});     

    document.querySelectorAll('.kanban_lista').forEach(kanban_lista => {
        kanban_lista.addEventListener('dragover', e => {
            e.preventDefault();
            e.currentTarget.classList.add('cards-hover');
           
        });

        kanban_lista.addEventListener('dragleave', e => {
    
            e.currentTarget.classList.remove('cards-hover');
           
        });

          kanban_lista.addEventListener('drop', e => { 
            e.currentTarget.classList.remove('cards-hover');
            
            const dragCard = document.querySelector('.card.dragging');
            e.currentTarget.appendChild(dragCard);
           
        });
    });


