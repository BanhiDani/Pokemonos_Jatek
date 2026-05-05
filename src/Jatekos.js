export default class Jatekos {
  constructor() {
    this.elet = 100;
    this.pont = 0;
    this.helyzet = { x: 100, y: 100 };
    this.kep = "";
    this.sebesseg = 5;

    this.element = null;
  }

  megjelenit(parent) {
    if (!this.element) {
      this.element = document.createElement("img");
      this.element.classList.add("player");
      parent.appendChild(this.element);
    }

    this.element.src = this.kep;
    this.element.style.left = this.helyzet.x + "px";
    this.element.style.top = this.helyzet.y + "px";
  }

  mozog(keys) {
    if (keys["ArrowUp"]) this.helyzet.y -= this.sebesseg;
    if (keys["ArrowDown"]) this.helyzet.y += this.sebesseg;
    if (keys["ArrowLeft"]) this.helyzet.x -= this.sebesseg;
    if (keys["ArrowRight"]) this.helyzet.x += this.sebesseg;
  }

  hatarEllenorzes(maxWidth, maxHeight) {
  if (this.helyzet.x < 0) this.helyzet.x = 0;
  if (this.helyzet.y < 0) this.helyzet.y = 0;

  if (this.helyzet.x > maxWidth - 50) this.helyzet.x = maxWidth - 50;
  if (this.helyzet.y > maxHeight - 50) this.helyzet.y = maxHeight - 50;
}
}