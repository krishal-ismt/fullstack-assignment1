// This function runs when the "Click Me" button is pressed
function showMessage() {
  // Displaying a message inside the paragraph
  document.getElementById("fullstack-demo").innerText =
    "✅ Full Stack involves both Frontend and Backend development.";
}

// This function changes the color of the demo box
function changeColor() {
  const box = document.getElementById("colorBox");

  // Toggle between two brown shades
  box.style.backgroundColor =
    box.style.backgroundColor === "rgb(141, 110, 99)" ? "#3e2723" : "#8d6e63";
}

// This listens to typing in the input field
document.getElementById("liveInput").addEventListener("input", function () {
  // Show live text as user types
  document.getElementById("liveOutput").innerText =
    "You typed: " + this.value;
});
