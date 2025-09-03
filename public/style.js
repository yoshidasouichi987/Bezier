let isDragging = false;
let currentElement = null;
let offSetX = 0;
let offSetY = 0;

const APoints = document.querySelectorAll('.draggablePoint');
APoints.forEach(point =>{
    point.addEventListener('mousedown',startDrag);
});
//イベントの情報からドラッグを行う
function startDrag(event){
    isDragging = true;
    //クリックが発生したオブジェクトを返す
    currentElement = event.target;
    //DomRect(クリックが発生したオブジェクトのもの)を返す
    const rect = currentElement.getBoundingClientRect();
    //オブジェクトを基準としたカーソルの位置座標
    offsetX = event.clientX - rect.left;
    offsetY = event.clientY - rect.top;
    //状態によって異なる関数を適用
    document.addEventListener('mousemove',drag);
    document.addEventListener('mouseup',stopDrag);
}
//描画関数
function drag(event){
    //ドラッグ中のオブジェクトが存在しない
    if(!isDragging || !currentElement)return;
    //新しい座標
    const x = event.clientX - offsetX;
    const y = event.clientY - offsetY;
    //描画
    currentElement.style.left = x + 'px';
    currentElement.style.top = y + 'px';
}

function stopDrag(){
    isDragging = false;
    currentElement = null;
    //もう一度呼び出されることを防ぐ
    //document.removeEventListener('mousemove',drag);
    //document.removeEventListener('mouseup',stopDrag);
}

