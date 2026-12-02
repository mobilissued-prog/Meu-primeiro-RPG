export class BootScene extends Phaser.Scene {
  constructor() { super("BootScene"); }
  preload() {
    this.load.svg("forest-clearing", "./assets/forest-clearing.svg", { width: 960, height: 540 });
    this.load.svg("hero", "./assets/hero.svg", { width: 128, height: 160 });
    this.load.svg("slime", "./assets/slime.svg", { width: 128, height: 112 });
  }
  create() { this.scene.start("WorldScene"); }
}