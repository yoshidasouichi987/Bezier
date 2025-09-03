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

//canvas 使い方
const canvas = document.getElementById("myCanvas");
const context = canvas.getContext("2d");

context.rect(0,0,canvas.width,canvas.height);
context.fillStyle = "#000";
context.fill();

context.beginPath();
context.moveTo(100,100);
context.lineTo(100,200);

context.lineWidth = 5;
context.strokeStyle = "#fff";
context.stroke();

let mouse = {x:0,y:0};
canvas.addEventListener("mousemove",function(e){
    mouse.x = e.pageX - this.offsetLeft;
    mouse.y = e.pageY - this.offsetRight;
},false);

canvas.addEventListener('mousedown',function(e){
    context.beginPath();
    context.moveTo(mouse.x,mouse.y);
    canvas.addEventListener("mousemove",onPaint,false);
},false);

const onPaint = function(e){
    context.lineTo(mouse.x,mouse.y);
    context.stroke();
}

canvas.addEventListener("mouseup",function(e){
    canvas.removeEventListener("mousemove",onPaint,false);
},false);