class AppModal extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.isOpen = false;
    this._closeTimer = null;
    this._handleKeydown = this._handleKeydown.bind(this);
  }

  connectedCallback() {
    document.addEventListener("keydown", this._handleKeydown);
  }

  disconnectedCallback() {
    document.removeEventListener("keydown", this._handleKeydown);
  }

  open() {
    if (this.isOpen) return;

    clearTimeout(this._closeTimer);

    const existingModal = this.shadowRoot.querySelector(".modal");
    if (existingModal) {
      existingModal.classList.remove("fade-out");
      existingModal.classList.add("fade-in");
      this.isOpen = true;
      this.dispatchEvent(new CustomEvent("open", {
        bubbles: true,
        composed: true,
      }));
      return;
    }

    const template = document.querySelector("#app-modal-tpl");
    if (!template) return;

    const templateContent = template.content.cloneNode(true);
    this.shadowRoot.appendChild(templateContent);

    const modal = this.shadowRoot.querySelector(".modal");
    modal.classList.add("fade-in");

    modal.addEventListener("click", (event) => {
      if (event.target.closest("[data-close]")) {
        this.close();
      }
    });

    this.isOpen = true;
    this.dispatchEvent(new CustomEvent("open", {
      bubbles: true,
      composed: true,
    }));
  }

  close() {
    if (!this.isOpen) return;

    const modal = this.shadowRoot.querySelector(".modal");
    if (!modal) {
      this.isOpen = false;
      return;
    }

    modal.classList.remove("fade-in");
    modal.classList.add("fade-out");
    this.isOpen = false;

    this._closeTimer = setTimeout(() => {
      modal.remove();
      this.dispatchEvent(new CustomEvent("close", {
        bubbles: true,
        composed: true,
      }));
    }, 260);
  }

  _handleKeydown(event) {
    if (event.key === "Escape" && this.isOpen) {
      this.close();
    }
  }
}

customElements.define("app-modal", AppModal);
