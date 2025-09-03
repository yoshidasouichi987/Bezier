const $canvas = document.getElementById("canvas");
const context = ca

let vectors = [
    {x,y},{x,y},{x,y},{x,y},
    {x,y},{x,y},{x,y},
    {x,y},{x,y},
    {x,y}
];
vectors.sort(function(a,b,t){
    this.x = b.x + (b.x-a.x)*t;
    this.y = b.y + (b.y-a.y)*t;
});
vectors.draw(function(){
    
});
//tにおけるaとbの間の点になる
