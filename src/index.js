import Game from "./Game.js";
import Services from "./Services.js";

const services = new Services();
const game = new Game(services);

game.start();