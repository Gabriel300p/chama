/** Screen geometry belongs to each scene, independently of future app images. */
export class DeviceMockup extends HTMLElement {
  static observedAttributes = ['screen-src', 'screen-alt'];
  connectedCallback() { this.renderScreen(); }
  attributeChangedCallback() { if (this.isConnected) this.renderScreen(); }
  renderScreen() {
    const slot = this.querySelector('[data-screen-slot]');
    if (!slot) return;
    const source = this.getAttribute('screen-src');
    if (!source) { slot.querySelector('[data-app-screen]')?.remove(); return; }
    let image = slot.querySelector('[data-app-screen]');
    if (!image) { image = document.createElement('img'); image.dataset.appScreen = ''; slot.append(image); }
    image.src = source;
    image.alt = this.getAttribute('screen-alt') || 'Tela do aplicativo Chama';
  }
}
customElements.define('device-mockup', DeviceMockup);
