export class BootScene extends Phaser.Scene {
  constructor() { super("BootScene"); }

  preload() {
    this.loadingStartedAt = Date.now();
    const status = document.getElementById("loading-status");
    const percent = document.getElementById("loading-percent");
    const bar = document.getElementById("loading-progress");
    const tips = [
      "DICA · Explore com atenção. Nem todo segredo está à vista.",
      "DICA · Suas escolhas podem mudar o rumo da aventura.",
      "DICA · Fique de olho nos recursos antes de entrar em combate."
    ];
    this.load.on("progress", value => {
      const amount = Math.round(value * 100);
      if (percent) percent.textContent = amount + "%";
      if (bar) bar.style.width = amount + "%";
      if (status) status.textContent = value >= 1 ? "Finalizando os preparativos..." : "Carregando os recursos do mundo...";
    });
    this.load.on("fileprogress", file => {
      if (status && file && file.key) status.textContent = "Preparando: " + file.key;
    });
    this.load.on("loaderror", file => {
      if (status) status.textContent = "Não foi possível carregar: " + file.key;
    });

    this.load.svg("forest-clearing", "./assets/forest-clearing.svg", { width: 960, height: 540 });
    this.load.svg("hero", "./assets/hero.svg", { width: 128, height: 160 });
    this.load.svg("slime", "./assets/slime.svg", { width: 128, height: 112 });
  }

  create() {
    const percent = document.getElementById("loading-percent");
    const bar = document.getElementById("loading-progress");
    const status = document.getElementById("loading-status");
    const tip = document.getElementById("loading-tip");
    const screen = document.getElementById("loading-screen");
    if (percent) percent.textContent = "100%";
    if (bar) bar.style.width = "100%";
    if (status) status.textContent = "Sua jornada está pronta.";
    if (tip) tip.textContent = "BEM-VINDO · A clareira antiga guarda o primeiro capítulo.";
    const elapsed = Date.now() - this.loadingStartedAt;
    this.time.delayedCall(Math.max(950, 1750 - elapsed), () => {
      document.body.classList.add("game-ready");
      if (screen) screen.classList.add("is-hidden");
      this.scene.start("WorldScene");
    });
  }
}