import { GAME_CONFIG } from "../config.js";

export class WorldScene extends Phaser.Scene {
  constructor() { super("WorldScene"); }

  create() {
    this.mode = "iso";
    this.hp = GAME_CONFIG.playerMaxHp;
    this.mp = 12; this.maxMp = 12; this.stamina = 20; this.maxStamina = 20; this.xp = 0; this.level = 1; this.xpNext = 30;
    this.enemyHp = GAME_CONFIG.enemyMaxHp;
    this.attackReady = true;
    this.keys = this.input.keyboard.addKeys("W,A,S,D,UP,DOWN,LEFT,RIGHT,SPACE");
    this.drawWorld();
    this.player = this.add.container(480, 300);
    this.playerShadow = this.add.ellipse(0, 18, 46, 16, 0x07110d, 0.48);
    this.heroSprite = this.add.image(0, -15, "hero").setDisplaySize(78, 98);
    this.player.add([this.playerShadow, this.heroSprite]);
    this.player.setSize(42, 64);
    this.player.setDepth(this.player.y);

    this.enemy = this.add.container(690, 250);
    this.enemyShadow = this.add.ellipse(0, 18, 62, 18, 0x07110d, 0.42);
    this.slimeSprite = this.add.image(0, -5, "slime").setDisplaySize(94, 82);
    this.enemy.add([this.enemyShadow, this.slimeSprite]);
    this.tweens.add({targets:this.slimeSprite,y:-10,scaleX:1.04,scaleY:.96,duration:850,yoyo:true,repeat:-1,ease:"Sine.inOut"});
    this.enemy.setDepth(this.enemy.y);
    this.enemyLabel = this.add.text(690, 190, "SLIME · 24 PV", {fontFamily:"system-ui",fontSize:"15px",fontStyle:"bold",color:"#ffffff",stroke:"#102016",strokeThickness:4}).setOrigin(.5);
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
    this.ground = this.add.image(0,0,"forest-clearing")
      .setOrigin(0,0)
      .setDisplaySize(GAME_CONFIG.width,GAME_CONFIG.height)
      .setDepth(-10);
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
    this.tweens.add({targets:this.enemy,x:this.enemy.x+Phaser.Math.Between(-12,12),angle:Phaser.Math.Between(-5,5),duration:75,yoyo:true,repeat:2});
    const slash=this.add.graphics();slash.lineStyle(7,0xffe6a1,.95);slash.beginPath();slash.arc(this.enemy.x,this.enemy.y-15,38,Phaser.Math.DegToRad(205),Phaser.Math.DegToRad(320),false);slash.strokePath();this.tweens.add({targets:slash,alpha:0,scale:1.4,duration:220,onComplete:()=>slash.destroy()});
    this.enemyLabel.setText("SLIME · "+this.enemyHp+" PV");\n    const enemyBar=document.getElementById("enemy-bar");if(enemyBar)enemyBar.style.width=(this.enemyHp/GAME_CONFIG.enemyMaxHp*100)+"%";\n    const enemyHp=document.getElementById("enemy-hp");if(enemyHp)enemyHp.textContent=this.enemyHp+" / "+GAME_CONFIG.enemyMaxHp+" PV";
    if(this.enemyHp<=0){this.xp+=15; if(this.xp>=this.xpNext){this.xp-=this.xpNext;this.level++;this.xpNext+=20;this.status.setText("Nível aumentado! Você alcançou o nível "+this.level+".");} this.enemy.setVisible(false);this.enemyLabel.setText("SLIME DERROTADO");this.status.setText("Vitória! Você derrotou o slime da clareira. Próximo passo: construir o sistema de combate.");}
    else {this.time.delayedCall(500,()=>{if(this.hp>0&&this.enemyHp>0){this.hp=Math.max(0,this.hp-3);this.updateHud();this.status.setText("O slime contra-atacou: 3 de dano.");if(this.hp<=0)this.status.setText("Você foi derrotado. Recarregue a página para reiniciar.");}});}
    this.updateHud();
    const enemyBar=document.getElementById("enemy-bar");if(enemyBar)enemyBar.style.width="100%";
    const enemyHp=document.getElementById("enemy-hp");if(enemyHp)enemyHp.textContent=this.enemyHp+" / "+GAME_CONFIG.enemyMaxHp+" PV";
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
