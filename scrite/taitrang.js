// JavaScript Document
function toggleDetail(button) {
  const detail = button.parentElement.querySelector(".detail");
  detail.style.display = detail.style.display === "none" ? "block" : "none";
}
