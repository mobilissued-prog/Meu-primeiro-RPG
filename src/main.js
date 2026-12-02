import { GAME_CONFIG } from "./config.js";
import { BootScene } from "./scenes/BootScene.js";
import { WorldScene } from "./scenes/WorldScene.js";

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: "game",
  width: GAME_CONFIG.width,
  height: GAME_CONFIG.height,
  backgroundColor: GAME_CONFIG.background,
  physics: { default: "arcade", arcade: { debug: false } },
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: [BootScene, WorldScene]
});

window.addEventListener("load", () => {
  const bind = (id, dx, dy) => {
    const button=document.getElementById(id);
    if(!button)return;
    const start=()=>{const scene=game.scene.getScene("WorldScene");if(scene&&scene.player)scene.move(dx*22,dy*22);};
    button.addEventListener("click",start);
  };
  bind("up",0,-1);bind("down",0,1);bind("left",-1,0);bind("right",1,0);
  document.getElementById("attack").addEventListener("click",()=>game.scene.getScene("WorldScene").attack());
  document.getElementById("camera").addEventListener("click",()=>{const scene=game.scene.getScene("WorldScene");scene.setCameraMode(scene.mode==="top"?"iso":"top");});
});
