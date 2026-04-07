const canvas = document.getElementById("salesChart");
const ctx = canvas.getContext("2d");

const data = [120, 190, 300, 250, 220, 320, 410];
const labels = ["Jan","Feb","Mar","Apr","May","Jun","Jul"];

canvas.width = 500;
canvas.height = 250;

ctx.strokeStyle = "#00f2fe";
ctx.lineWidth = 4;
ctx.beginPath();

data.forEach((value, index) => {
    let x = index * 70 + 30;
    let y = canvas.height - value / 2;
    index === 0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
});

ctx.stroke();
function saved(){
    alert("Settings Saved Successfully!");
}
