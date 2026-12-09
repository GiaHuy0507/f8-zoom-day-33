import "./components/app-modal.js";

const openModalBtn = document.querySelector("#open-modal");
const appModal = document.querySelector("app-modal");

openModalBtn.addEventListener("click", () => {
  appModal.open();
});

appModal.addEventListener("open", () => {
  openModalBtn.setAttribute("disabled", "");
});

appModal.addEventListener("close", () => {
  openModalBtn.removeAttribute("disabled");
});
