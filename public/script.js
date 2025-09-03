let isDragging = false;
let currentElement = null;
let offsetX = 0;
let offsetY = 0;

document.querySelectorAll('.draggablePoint').forEach(point => {
    point.addEventListener('mousedown', startDrag);
});

function startDrag(e) {
    isDragging = true;
    currentElement = e.target;
    
    const rect = currentElement.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', stopDrag);
}

function drag(e) {
    if (!isDragging || !currentElement) return;
    
    const x = e.clientX - offsetX;
    const y = e.clientY - offsetY;
    
    currentElement.style.left = x + 'px';
    currentElement.style.top = y + 'px';
}

function stopDrag() {
    isDragging = false;
    currentElement = null;
    document.removeEventListener('mousemove', drag);
    document.removeEventListener('mouseup', stopDrag);
}