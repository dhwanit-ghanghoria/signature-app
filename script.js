const canvas = document.getElementById("signature-pad");
const ctx = canvas.getContext("2d");

let drawing = false;

// Start drawing
canvas.addEventListener("mousedown", () => {
  drawing = true;
  ctx.beginPath();
});

// Stop drawing
canvas.addEventListener("mouseup", () => {
  drawing = false;
  ctx.beginPath();
});

// Draw on canvas
canvas.addEventListener("mousemove", draw);

function draw(event) {
  if (!drawing) return;
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.strokeStyle = "black";

  ctx.lineTo(event.offsetX, event.offsetY);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(event.offsetX, event.offsetY);
}

// Clear button
document.getElementById("clear").addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

// Save button
document.getElementById("save").addEventListener("click", () => {
  const dataURL = canvas.toDataURL("image/png"); // Convert to image
  const link = document.createElement("a");
  link.href = dataURL;
  link.download = "signature.png";
  link.click();
});
