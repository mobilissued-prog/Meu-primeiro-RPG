import { GAME_CONFIG } from "../config.js";

export class WorldScene extends Phaser.Scene {
  constructor() { super("WorldScene"); }

  create() {
    this.mode = "top";
    this.hp = GAME_CONFIG.playerMaxHp;\n    this.mp = 12; this.maxMp = 12; this.stamina = 20; this.maxStamina = 20; this.xp = 0; this.level = 1; this.xpNext = 30;
    this.enemyHp = GAME_CONFIG.enemyMaxHp;
    this.attackReady = true;
    this.keys = this.input.keyboard.addKeys("W,A,S,D,UP,DOWN,LEFT,RIGHT,SPACE");
    this.drawWorld();
    this.player = this.add.container(480, 300);
    const shadow = this.add.ellipse(0, 15, 34, 13, 0x07110d, 0.45);
    const body = this.add.ellipse(0, 0, 25, 34, 0x4c9bd1).setStrokeStyle(3, 0xd7efff);
    const head = this.add.circle(0, -17, 10, 0xf0c99b).setStrokeStyle(2, 0x4a2d20);
    this.player.add([shadow, body, head]);
    this.player.setDepth(this.player.y);

    this.enemy = this.add.container(690, 250);
    this.enemy.add([this.add.ellipse(0, 8, 48, 17, 0x07110d, 0.4), this.add.circle(0, -3, 22, 0x65bd65).setStrokeStyle(3, 0xd8ffd0), this.add.circle(-8, -8, 3, 0x142014), this.add.circle(8, -8, 3, 0x142014)]);
    this.enemy.setDepth(this.enemy.y);
    this.enemyLabel = this.add.text(690, 211, "SLIME · 24 PV", {fontFamily:"system-ui",fontSize:"15px",fontStyle:"bold",color:"#ffffff",stroke:"#102016",strokeThickness:4}).setOrigin(.5);
    this.status = this.add.text(18, 18, "Explore a clareira. Aproxime-se do slime e ataque!", {fontFamily:"system-ui",fontSize:"17px",color:"#fff2d6",stroke:"#14231d",strokeThickness:4,wordWrap:{width:560}}).setScrollFactor(0);
    this.hpLabel = this.add.text(18, 48, "PV: 30/30", {fontFamily:"system-ui",fontSize:"15px",color:"#ffb2a9",stroke:"#14231d",strokeThickness:3}).setScrollFactor(0);
    this.cursors = this.input.keyboard.createCursorKeys();
    this.input.keyboard.on("keydown-SPACE", () => this.attack());
    this.scale.on("resize", () => this.drawWorld());
    this.events.on("wake", () => {});
    window.rpgGame = this;
    this.updateHud();
  }

  drawWorld() {
    if (this.ground) this.ground.destroy();
    this.ground = this.add.graphics();
    this.ground.fillGradientStyle(0x244b3b,0x244b3b,0x152f2b,0x152f2b,1);
    this.ground.fillRect(0,0,GAME_CONFIG.width,GAME_CONFIG.height);
    for (let i=0;i<34;i++) {
      const x=(i*173+37)%960, y=(i*97+21)%540;
      this.ground.fillStyle(i%2?0x356447:0x294f3d,1);
      if (this.mode==="iso") {
        this.ground.fillPoints([{x:x,y:y-12},{x:x+23,y:y},{x:x,y:y+12},{x:x-23,y:y}],true);
      } else this.ground.fillCircle(x,y,2+(i%3));
    }
    for (const [x,y] of [[90,110],[850,100],[120,420],[850,420],[330,85],[590,455]]) {
      this.ground.fillStyle(0x183526,1); this.ground.fillEllipse(x,y+18,66,23);
      this.ground.fillStyle(0x315e3d,1); this.ground.fillCircle(x,y,28);
      this.ground.fillStyle(0x47784b,1); this.ground.fillCircle(x-8,y-9,17);
    }
    this.ground.setDepth(-10);
  }

  setCameraMode(mode) {
    this.mode=mode; this.drawWorld();
    this.status.setText(mode==="iso"?"Câmera diagonal: visão 2.5D ativada.":"Visão superior ativada.");
  }

  move(dx,dy) {
    if (this.enemyHp<=0) return;
    if (this.mode==="iso") { dx=(dx-dy)*.72; dy=(dx+dy)*.42; }
    this.player.x=Phaser.Math.Clamp(this.player.x+dx,25,935);
    this.player.y=Phaser.Math.Clamp(this.player.y+dy,70,510);
    this.player.setDepth(this.player.y); this.enemy.setDepth(this.enemy.y);
  }

  update(_, delta) {
    if (!this.player || this.hp<=0 || this.enemyHp<=0) return;
    const k=this.keys, speed=GAME_CONFIG.playerSpeed*delta/1000;
    let dx=0,dy=0;
    if(k.A.isDown||k.LEFT.isDown)dx-=speed;
    if(k.D.isDown||k.RIGHT.isDown)dx+=speed;
    if(k.W.isDown||k.UP.isDown)dy-=speed;
    if(k.S.isDown||k.DOWN.isDown)dy+=speed;
    if(dx||dy)this.move(dx,dy);
  }

  attack() {
    if(this.hp<=0||this.enemyHp<=0)return;
    const distance=Phaser.Math.Distance.Between(this.player.x,this.player.y,this.enemy.x,this.enemy.y);
    if(distance>105){this.status.setText("Chegue mais perto do slime para acertá-lo.");return;}
    const damage=Phaser.Math.Between(6,10);this.enemyHp=Math.max(0,this.enemyHp-damage);
    this.status.setText("Você acertou o slime! Dano: "+damage+".");
    this.tweens.add({targets:this.enemy,x:this.enemy.x+Phaser.Math.Between(-9,9),duration:80,yoyo:true,repeat:2});
    this.enemyLabel.setText("SLIME · "+this.enemyHp+" PV");
    if(this.enemyHp<=0){this.xp+=15; if(this.xp>=this.xpNext){this.xp-=this.xpNext;this.level++;this.xpNext+=20;this.status.setText("Nível aumentado! Você alcançou o nível "+this.level+".");} this.enemy.setVisible(false);this.enemyLabel.setText("SLIME DERROTADO");this.status.setText("Vitória! Você derrotou o slime da clareira. Próximo passo: construir o sistema de combate.");}
    else {this.time.delayedCall(500,()=>{if(this.hp>0&&this.enemyHp>0){this.hp=Math.max(0,this.hp-3);this.updateHud();this.status.setText("O slime contra-atacou: 3 de dano.");if(this.hp<=0)this.status.setText("Você foi derrotado. Recarregue a página para reiniciar.");}});}
    this.updateHud();
  }

  updateHud(){
    this.hpLabel.setText("PV: "+this.hp+"/"+GAME_CONFIG.playerMaxHp);
    const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
    const bar=(id,value,max)=>{const el=document.getElementById(id);if(el)el.style.width=(Math.max(0,value)/max*100)+"%";};
    set("hp-value",this.hp+"/"+GAME_CONFIG.playerMaxHp);set("sheet-hp",this.hp+"/"+GAME_CONFIG.playerMaxHp);
    set("mp-value",this.mp+"/"+this.maxMp);set("stamina-value",this.stamina+"/"+this.maxStamina);
    set("xp-value",this.xp+"/"+this.xpNext);set("level-value","Nível "+this.level);
    bar("hp-bar",this.hp,GAME_CONFIG.playerMaxHp);bar("mp-bar",this.mp,this.maxMp);bar("stamina-bar",this.stamina,this.maxStamina);bar("xp-bar",this.xp,this.xpNext);
  }
}
