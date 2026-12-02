export class BootScene extends Phaser.Scene {
  constructor() { super("BootScene"); }
  preload() {
    this.load.svg("forest-clearing", "./assets/forest-clearing.svg", { width: 960, height: 540 });
  }
  create() {
    this.scene.start("WorldScene");
  }
}
