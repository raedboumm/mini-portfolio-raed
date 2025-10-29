// Get elements
const btn = document.getElementById("openModalBtn");
const colorInput = document.getElementById("colorInput");
const backdrop = document.getElementById("backdrop");
const closeBtn = document.getElementById("closeModalBtn");

// Modal open/close
function openModal() {
  backdrop.classList.add("show");
  backdrop.setAttribute("aria-hidden", "false");
}
function closeModal() {
  backdrop.classList.remove("show");
  backdrop.setAttribute("aria-hidden", "true");
  btn.focus();
}

btn.addEventListener("click", openModal);
closeBtn.addEventListener("click", closeModal);

// Close by clicking outside
backdrop.addEventListener("click", (e) => {
  if (e.target === backdrop) closeModal();
});



// Color picker → button color
function setButtonColor(hex) {
  btn.style.setProperty("--color", hex);
}
colorInput.addEventListener("input", (e) => setButtonColor(e.target.value));

// Initial color
setButtonColor(colorInput.value);
