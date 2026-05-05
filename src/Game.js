import Jatekos from "./Jatekos.js";

export default class Game {
  constructor(services) {
    this.services = services;

    this.gameState = "menu"; // menu | running | gameover

    this.player = null;
    this.gameField = null;
    this.item = null;

    this.keys = {};

    this.startTime = null;
    this.gameTime = 0;
  }

  start() {
    this.init();
    this.setupInput();
    this.gameLoop();
  }

  init() {
    console.log("Game initialized");
    this.gameField = document.getElementById("gameField");
  }

  setupInput() {
    window.addEventListener("keydown", (e) => {
      this.keys[e.code] = true;
    });

    window.addEventListener("keyup", (e) => {
      this.keys[e.code] = false;
    });
  }

  gameLoop() {
    this.update();
    requestAnimationFrame(() => this.gameLoop());
  }

  update() {
    if (this.gameState === "menu") {
      this.handleMenu();
    }

    if (this.gameState === "running") {
      this.handleGame();
    }

    if (this.gameState === "gameover") {
      this.handleGameOver();
    }
  }

  handleMenu() {
    if (this.keys["Space"]) {
      this.startGame();
    }
  }

  handleGame() {
    this.gameTime = Math.floor((Date.now() - this.startTime) / 1000);
    this.player.mozog(this.keys);
    this.player.megjelenit(this.gameField);
    this.updateHUD();
    this.gameTime = Math.floor((Date.now() - this.startTime) / 1000);
    this.gameTime = Math.floor((Date.now() - this.startTime) / 1000);
    this.player.mozog(this.keys);
    this.player.hatarEllenorzes(800, 500);
    this.player.megjelenit(this.gameField);
  }

  handleGameOver() {
    if (this.keys["Space"]) {
      this.restartGame();
    }
  }

  async startGame() {
    this.player = new Jatekos();

    const img = await this.services.fetchPlayerImage();
    this.player.kep = img;

    this.startTime = Date.now();

    this.gameState = "running";
    console.log("fut");
  }

  restartGame() {
    console.log("Game restarted");
    this.gameState = "running";
  }

  updateHUD() {
    document.getElementById("hp").innerText = "HP: " + this.player.elet;
    document.getElementById("score").innerText = "Pont: " + this.player.pont;
    document.getElementById("time").innerText = "Idő: " + this.gameTime;
  }
}
