// JavaScript for typing effect in the span.text element
document.addEventListener("DOMContentLoaded", function() {
  const textElement = document.querySelector(".text");
  const textToType ="Frontend Developer"; // Change the text you want to type here

  let index = 0;

  function typeText() {
    if (index < textToType.length) {
      textElement.innerHTML += textToType.charAt(index);
      index++;
      setTimeout(typeText, 150); // Adjust typing speed here
    }
  }

  typeText();
});
