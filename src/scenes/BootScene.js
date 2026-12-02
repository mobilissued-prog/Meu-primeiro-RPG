import { GAME_CONFIG } from "../config.js";

export class BootScene extends Phaser.Scene {
  constructor() { super("BootScene"); }
  create() {
    this.scene.start("WorldScene");
  }
}
