

var p5Inst = new p5(null, 'sketch');

window.preload = function () {
  initMobileControls(p5Inst);

  p5Inst._predefinedSpriteAnimations = {};
  p5Inst._pauseSpriteAnimationsByDefault = false;
  var animationListJSON = {"orderedKeys":["c8aad043-b8cc-4018-8564-9217c61ac154","b7553b5e-76a3-4fc6-bff0-aa81df5c9d90","5d56fc22-2f9f-4d14-ba84-a74f5fd6ea74","b93057b3-f71a-4a01-85e8-d0c781eb44f7","a7091ff5-c8e1-4d52-b92e-996039d9e1e9","5a989680-5c16-478c-a681-92f88b943328","23ed2430-1bf7-4494-b204-b47cf4bbd7cd","93b67ae0-e8e2-4bde-9615-937a4c07f0a7","e9b84f89-1211-4a10-b138-c3cc2bed47de","25dda0b8-f31a-4430-9463-50ec07c91cc8","14765e3e-bca5-418a-aff9-c46c01c48f36","26790210-1b56-4830-8905-ebedb1a0f5a8","91b01943-23b0-4b01-82cb-668004d4be77","9ef9c13f-2334-4f9a-8806-7e9702d28c83","f0e05e0a-2343-4930-bc8d-11dcc8107cdf","2df1edc6-5072-48a9-a4b3-7f0bc59392ae","0f064ec2-f982-4718-b8cd-4179dc929d98","ace092bd-08c5-4910-af7f-3d9b32f906a4","046edcdd-782e-492e-8ab9-927679daa873","1625e82c-4d73-414f-8447-904c7be95e00","ee8883ee-462c-4168-a818-393eb84e49b3","18449c61-3be4-47b7-9f16-679d7d5b68ee","f0ce4865-1782-4817-9841-97d4fecfaaa2","b7b9c4fb-092a-4aec-a6cf-cb89a2efccd0","fe431585-362a-4318-929f-c5cb2d4cd842","995e6416-0d9c-4fa1-8132-4e5086907ffc","1faff64f-08ab-453c-bcf1-657c9861c77e","5e33ee85-1e9f-45db-bcac-93889ecffa97","8a7d4547-bd5a-479c-bc01-74b4a04340eb","7d8bdac7-ab2e-4a32-9ebd-7b7d0c511e3e","cf55205e-da8b-430a-9a52-f6cb0cd518b0"],"propsByKey":{"c8aad043-b8cc-4018-8564-9217c61ac154":{"name":"walkR","sourceUrl":null,"frameSize":{"x":43,"y":60},"frameCount":8,"looping":true,"frameDelay":2,"version":"AFamZR4qZA6Nitj5b6ozwfyszmAccxec","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":129,"y":180},"rootRelativePath":"assets/c8aad043-b8cc-4018-8564-9217c61ac154.png"},"b7553b5e-76a3-4fc6-bff0-aa81df5c9d90":{"name":"walkL","sourceUrl":null,"frameSize":{"x":43,"y":60},"frameCount":8,"looping":true,"frameDelay":2,"version":"FXe_3OtKYxhQaWcxUq8GlVuXOW53E8hb","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":129,"y":180},"rootRelativePath":"assets/b7553b5e-76a3-4fc6-bff0-aa81df5c9d90.png"},"5d56fc22-2f9f-4d14-ba84-a74f5fd6ea74":{"name":"idleR","sourceUrl":null,"frameSize":{"x":41,"y":60},"frameCount":4,"looping":true,"frameDelay":3,"version":"_XHJvCB2aXsldvpHnoz4BGPNOl6KDjHx","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":82,"y":120},"rootRelativePath":"assets/5d56fc22-2f9f-4d14-ba84-a74f5fd6ea74.png"},"b93057b3-f71a-4a01-85e8-d0c781eb44f7":{"name":"idleL","sourceUrl":null,"frameSize":{"x":41,"y":60},"frameCount":4,"looping":true,"frameDelay":3,"version":"0821eiAIg3DHLc7l_D5tDOS875uwNQkx","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":82,"y":120},"rootRelativePath":"assets/b93057b3-f71a-4a01-85e8-d0c781eb44f7.png"},"a7091ff5-c8e1-4d52-b92e-996039d9e1e9":{"name":"JumpR","sourceUrl":null,"frameSize":{"x":41,"y":59},"frameCount":9,"looping":true,"frameDelay":3,"version":"bLAK_4Zn_u1QXrgUvgoIB1ifH0iZcmEu","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":164,"y":177},"rootRelativePath":"assets/a7091ff5-c8e1-4d52-b92e-996039d9e1e9.png"},"5a989680-5c16-478c-a681-92f88b943328":{"name":"JumpL","sourceUrl":null,"frameSize":{"x":41,"y":59},"frameCount":9,"looping":true,"frameDelay":3,"version":"RItSEybLqK5n.Qd.yfUHfgiJpMDBjs44","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":164,"y":177},"rootRelativePath":"assets/5a989680-5c16-478c-a681-92f88b943328.png"},"23ed2430-1bf7-4494-b204-b47cf4bbd7cd":{"name":"ZapR","sourceUrl":null,"frameSize":{"x":41,"y":60},"frameCount":4,"looping":true,"frameDelay":3,"version":"J9ZqUUf2tVv1V2REhoZNgxaGBQ3Swotj","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":82,"y":120},"rootRelativePath":"assets/23ed2430-1bf7-4494-b204-b47cf4bbd7cd.png"},"93b67ae0-e8e2-4bde-9615-937a4c07f0a7":{"name":"ZapL","sourceUrl":null,"frameSize":{"x":41,"y":60},"frameCount":4,"looping":true,"frameDelay":3,"version":"bz79blAigx5W3FGp9KBzvh9JWT1jfviN","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":82,"y":120},"rootRelativePath":"assets/93b67ae0-e8e2-4bde-9615-937a4c07f0a7.png"},"e9b84f89-1211-4a10-b138-c3cc2bed47de":{"name":"Zap","sourceUrl":null,"frameSize":{"x":48,"y":60},"frameCount":4,"looping":true,"frameDelay":3,"version":"MrxCzY0eVAVyVk29o6QvdExnBifh3d3S","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":96,"y":120},"rootRelativePath":"assets/e9b84f89-1211-4a10-b138-c3cc2bed47de.png"},"25dda0b8-f31a-4430-9463-50ec07c91cc8":{"name":"level1BG","sourceUrl":null,"frameSize":{"x":400,"y":400},"frameCount":1,"looping":true,"frameDelay":12,"version":"HidnRV3dDgIySL_1_wiQxgW3gC55Zpvl","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":400,"y":400},"rootRelativePath":"assets/25dda0b8-f31a-4430-9463-50ec07c91cc8.png"},"14765e3e-bca5-418a-aff9-c46c01c48f36":{"name":"tutorialWalls","sourceUrl":null,"frameSize":{"x":400,"y":400},"frameCount":1,"looping":true,"frameDelay":12,"version":"8J8cIlBtB82Qui4F.FdsOxZQxi0jb1r0","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":400,"y":400},"rootRelativePath":"assets/14765e3e-bca5-418a-aff9-c46c01c48f36.png"},"26790210-1b56-4830-8905-ebedb1a0f5a8":{"name":"helperBlink","sourceUrl":null,"frameSize":{"x":64,"y":64},"frameCount":30,"looping":true,"frameDelay":3,"version":"m9WUf2rl8l5Y7tanmlVTFXGFA33hApLf","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":320,"y":384},"rootRelativePath":"assets/26790210-1b56-4830-8905-ebedb1a0f5a8.png"},"91b01943-23b0-4b01-82cb-668004d4be77":{"name":"helperTalk","sourceUrl":null,"frameSize":{"x":64,"y":64},"frameCount":2,"looping":true,"frameDelay":5,"version":"V8yqvrr2zGKYrpkkmV3GAF6jsPwPaCDV","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":64,"y":128},"rootRelativePath":"assets/91b01943-23b0-4b01-82cb-668004d4be77.png"},"9ef9c13f-2334-4f9a-8806-7e9702d28c83":{"name":"blue","sourceUrl":null,"frameSize":{"x":36,"y":36},"frameCount":4,"looping":true,"frameDelay":3,"version":"cb7jYjB9SPsXq_jGhEankWkX3BYQX9Dc","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":72,"y":72},"rootRelativePath":"assets/9ef9c13f-2334-4f9a-8806-7e9702d28c83.png"},"f0e05e0a-2343-4930-bc8d-11dcc8107cdf":{"name":"yellow","sourceUrl":null,"frameSize":{"x":36,"y":36},"frameCount":4,"looping":true,"frameDelay":3,"version":"rmzH_V2stF3WMJpE1H_9fgsxWAUfHyg5","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":72,"y":72},"rootRelativePath":"assets/f0e05e0a-2343-4930-bc8d-11dcc8107cdf.png"},"2df1edc6-5072-48a9-a4b3-7f0bc59392ae":{"name":"red","sourceUrl":null,"frameSize":{"x":36,"y":36},"frameCount":4,"looping":true,"frameDelay":3,"version":"gX7a8uQl9EIGvTctXveRey568ah2R0G8","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":72,"y":72},"rootRelativePath":"assets/2df1edc6-5072-48a9-a4b3-7f0bc59392ae.png"},"0f064ec2-f982-4718-b8cd-4179dc929d98":{"name":"titlescreen","sourceUrl":null,"frameSize":{"x":1140,"y":855},"frameCount":4,"looping":true,"frameDelay":10,"version":"aU3pwFjx.ZLlVBlEdTwuzOE5EGYeNK0H","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":2280,"y":1710},"rootRelativePath":"assets/0f064ec2-f982-4718-b8cd-4179dc929d98.png"},"ace092bd-08c5-4910-af7f-3d9b32f906a4":{"name":"tutorialText","sourceUrl":null,"frameSize":{"x":168,"y":46},"frameCount":5,"looping":true,"frameDelay":4,"version":"ZjowmOg6RcRA3c9Z7SYsReJOFLesoZFN","loadedFromSource":true,"saved":true,"sourceSize":{"x":168,"y":230},"rootRelativePath":"assets/ace092bd-08c5-4910-af7f-3d9b32f906a4.png"},"046edcdd-782e-492e-8ab9-927679daa873":{"name":"checks","sourceUrl":null,"frameSize":{"x":100,"y":100},"frameCount":1,"looping":true,"frameDelay":12,"version":"HTSECfFU6R3h3VOuOtcnE.PaqaQ2A0On","loadedFromSource":true,"saved":true,"sourceSize":{"x":100,"y":100},"rootRelativePath":"assets/046edcdd-782e-492e-8ab9-927679daa873.png"},"1625e82c-4d73-414f-8447-904c7be95e00":{"name":"star","sourceUrl":null,"frameSize":{"x":27,"y":39},"frameCount":4,"looping":true,"frameDelay":3,"version":"DKZAvXesWbRBdJHpn398Y.4n7DNVt97q","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":54,"y":78},"rootRelativePath":"assets/1625e82c-4d73-414f-8447-904c7be95e00.png"},"ee8883ee-462c-4168-a818-393eb84e49b3":{"name":"level2BG","sourceUrl":"assets/v3/animations/50a09feb-ce6c-4527-aa2a-b5132daf7b22/ee8883ee-462c-4168-a818-393eb84e49b3.png","frameSize":{"x":400,"y":400},"frameCount":1,"looping":true,"frameDelay":4,"version":"OcQr6fC_gGSkGh6GiQbl1Lk8jJJDd7Fl","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":400,"y":400},"rootRelativePath":"assets/v3/animations/50a09feb-ce6c-4527-aa2a-b5132daf7b22/ee8883ee-462c-4168-a818-393eb84e49b3.png"},"18449c61-3be4-47b7-9f16-679d7d5b68ee":{"name":"level3BG","sourceUrl":null,"frameSize":{"x":400,"y":400},"frameCount":1,"looping":true,"frameDelay":12,"version":"psvfqMPBaTyTA3PJ5gMhT8kHzdsdlRTG","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":400,"y":400},"rootRelativePath":"assets/18449c61-3be4-47b7-9f16-679d7d5b68ee.png"},"f0ce4865-1782-4817-9841-97d4fecfaaa2":{"name":"bossBG","sourceUrl":"assets/v3/animations/50a09feb-ce6c-4527-aa2a-b5132daf7b22/f0ce4865-1782-4817-9841-97d4fecfaaa2.png","frameSize":{"x":400,"y":400},"frameCount":1,"looping":true,"frameDelay":4,"version":"0BVJkr36wv3fqDdMnkNsrOtvjI9v4Epb","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":400,"y":400},"rootRelativePath":"assets/v3/animations/50a09feb-ce6c-4527-aa2a-b5132daf7b22/f0ce4865-1782-4817-9841-97d4fecfaaa2.png"},"b7b9c4fb-092a-4aec-a6cf-cb89a2efccd0":{"name":"blorbBoss","sourceUrl":null,"frameSize":{"x":112,"y":62},"frameCount":4,"looping":true,"frameDelay":5,"version":"YeKS9IuMYW1pQm_Ez5Cm2Oowv12.taOa","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":112,"y":248},"rootRelativePath":"assets/b7b9c4fb-092a-4aec-a6cf-cb89a2efccd0.png"},"fe431585-362a-4318-929f-c5cb2d4cd842":{"name":"bosshHurt","sourceUrl":null,"frameSize":{"x":112,"y":62},"frameCount":2,"looping":true,"frameDelay":2,"version":"ADJiV2eqS4c2GBG50IqNl8rqkRWurQjf","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":112,"y":124},"rootRelativePath":"assets/fe431585-362a-4318-929f-c5cb2d4cd842.png"},"995e6416-0d9c-4fa1-8132-4e5086907ffc":{"name":"bossDie","sourceUrl":null,"frameSize":{"x":112,"y":62},"frameCount":39,"looping":true,"frameDelay":3,"version":"wsr_bCbfJcBRmTUeYuXLrBHpxUMtzAbe","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":560,"y":496},"rootRelativePath":"assets/995e6416-0d9c-4fa1-8132-4e5086907ffc.png"},"1faff64f-08ab-453c-bcf1-657c9861c77e":{"name":"level3Walls","sourceUrl":null,"frameSize":{"x":400,"y":400},"frameCount":1,"looping":true,"frameDelay":12,"version":"xBTrQdgnEUJQOvnQn6Rb3nMEQPjnq8NX","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":400,"y":400},"rootRelativePath":"assets/1faff64f-08ab-453c-bcf1-657c9861c77e.png"},"5e33ee85-1e9f-45db-bcac-93889ecffa97":{"name":"thanks","sourceUrl":"assets/v3/animations/50a09feb-ce6c-4527-aa2a-b5132daf7b22/5e33ee85-1e9f-45db-bcac-93889ecffa97.png","frameSize":{"x":400,"y":400},"frameCount":1,"looping":true,"frameDelay":4,"version":"h94b4Mb371ogNymEvNRkMuJzUyPDdmLb","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":400,"y":400},"rootRelativePath":"assets/v3/animations/50a09feb-ce6c-4527-aa2a-b5132daf7b22/5e33ee85-1e9f-45db-bcac-93889ecffa97.png"},"8a7d4547-bd5a-479c-bc01-74b4a04340eb":{"name":"level1Walls","sourceUrl":null,"frameSize":{"x":400,"y":400},"frameCount":1,"looping":true,"frameDelay":12,"version":"6wZMzOi4FmC2B5cX1LnvF38PaHcYTB05","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":400,"y":400},"rootRelativePath":"assets/8a7d4547-bd5a-479c-bc01-74b4a04340eb.png"},"7d8bdac7-ab2e-4a32-9ebd-7b7d0c511e3e":{"name":"level2Walls","sourceUrl":null,"frameSize":{"x":400,"y":400},"frameCount":1,"looping":true,"frameDelay":12,"version":"yZZiQvPGwxoaZDfgCbwTz0R5iFbNlkzI","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":400,"y":400},"rootRelativePath":"assets/7d8bdac7-ab2e-4a32-9ebd-7b7d0c511e3e.png"},"cf55205e-da8b-430a-9a52-f6cb0cd518b0":{"name":"bossWalls","sourceUrl":"assets/v3/animations/50a09feb-ce6c-4527-aa2a-b5132daf7b22/cf55205e-da8b-430a-9a52-f6cb0cd518b0.png","frameSize":{"x":400,"y":400},"frameCount":1,"looping":true,"frameDelay":4,"version":"G3lcf6mmZcazFcW0u0uPphzxUH7uC._T","categories":[""],"loadedFromSource":true,"saved":true,"sourceSize":{"x":400,"y":400},"rootRelativePath":"assets/v3/animations/50a09feb-ce6c-4527-aa2a-b5132daf7b22/cf55205e-da8b-430a-9a52-f6cb0cd518b0.png"}}};
  var orderedKeys = animationListJSON.orderedKeys;
  var allAnimationsSingleFrame = false;
  orderedKeys.forEach(function (key) {
    var props = animationListJSON.propsByKey[key];
    var frameCount = allAnimationsSingleFrame ? 1 : props.frameCount;
    var image = loadImage(props.rootRelativePath, function () {
      var spriteSheet = loadSpriteSheet(
          image,
          props.frameSize.x,
          props.frameSize.y,
          frameCount
      );
      p5Inst._predefinedSpriteAnimations[props.name] = loadAnimation(spriteSheet);
      p5Inst._predefinedSpriteAnimations[props.name].looping = props.looping;
      p5Inst._predefinedSpriteAnimations[props.name].frameDelay = props.frameDelay;
    });
  });

  function wrappedExportedCode(stage) {
    if (stage === 'preload') {
      if (setup !== window.setup) {
        window.setup = setup;
      } else {
        return;
      }
    }
// -----

playSound("assets/startsong.mp3", false);
var health = createSprite(200, 10, 5, 10);
health.shapeColor = "red";
health.visible = 0;
var t;
t = 67;
var bossHealth = 50;
var num = 67;
var tutText = createSprite(150, 20);
var zap = createSprite(200, 200);
var end = createSprite(350, 40);
end.setAnimation("star");
createEdgeSprites();
var check1;
var popups = createSprite(200, 200, 900, 900);
var levelBG = createSprite(200, 200);
var level = createSprite(200, 200);
var direction = "right";
var glorpy = createSprite(20, 350, 24, 46);
glorpy.visible = 0;
var helper = createSprite(25, 30);
helper.visible = 0;
popups.visible = 1;
levelBG.visible = 1;
levelBG.alpha = 0.8;
tutText.depth = 0;
levelBG.depth = 0;
level.visible = 1;
var glorpyrig = createSprite(20, 300);
glorpyrig.scale = 0.78;
level.depth = 9;
glorpyrig.depth = 10;
var speed = 3;
var gravity = 0.4;
var jumpForce = 6;
var walls = createGroup();
var touchingGround = false;
function draw() {
  background("white");
  playerGravity();
  checkGround();
  playerMovement();
  playerCollision ();
  tutorialFunctions();
  playerAttack();
  bossFunctions();
  glorpyrig.x = glorpy.x;
  glorpyrig.y = glorpy.y;
  drawSprites();
  if (mousePressedOver(popups)) {
    start();
  }
  num = t;
}
titlescreen();
function titlescreen() {
  popups.scale = 0.47;
  popups.depth = 10001;
  popups.setAnimation("titlescreen");
}
function start() {
  popups.scale = 0.01;
  popups.x = 1000;
  testLevel();
}
//levels{
function testLevel() {
  t = 0;
  stopSound("assets/startsong.mp3");
  playSound("assets/tutorial.mp3", true);
  tutText.depth = 11;
  helper.visible = 1;
  levelBG.setAnimation("level1BG");
  level.setAnimation("tutorialWalls");
  walls.clear();
  walls.add(createSprite(125,400,325,50));
  walls.add(createSprite(200,400,50,100));
  walls.add(createSprite(300,400,50,150));
  walls.add(createSprite(200,400,50,100));
  walls.add(createSprite(400,400,50,200));
  walls.add(createSprite(300,270,20,10));
  walls.add(createSprite(230,230,20,10));
  walls.add(createSprite(160,190,20,10));
  walls.add(createSprite(90,150,20,10));
  walls.add(createSprite(20,110,20,10));
  walls.add(createSprite(90,65,10,10));
  walls.add(createSprite(160,70,20,10));
  walls.add(createSprite(230,70,20,10));
  walls.add(createSprite(350,70,50,10));
  walls.setVisibleEach(false);
  tutText.setAnimation("tutorialText");
  tutText.pause();
  tutText.setFrame(0);
  spawnEnemy1(350, 275, "blue");
  spawnEnemy2(130, 160, "yellow");
  spawnEnemy3(280, 40, "red");
}
function level1() {
  stopSound("assets/tutorial.mp3");
  playSound("assets/overworld.mp3", true);
  t = 1;
  helper.destroy();
  tutText.destroy();
  end.x = 375;
  end.y = 70;
  check0.alpha = 0;
  check1.alpha = 0;
  check2.alpha = 0;
  check3.alpha = 0;
  check4.alpha = 0;
  walls.clear();
  walls.add(createSprite(125,400,325,50));
  walls.add(createSprite(375,300,50,400));
  walls.add(createSprite(325,0,150,25));
  walls.add(createSprite(410,335,150,10));
  walls.add(createSprite(275,300,20,10));
  walls.add(createSprite(200,300,20,10));
  walls.add(createSprite(125,275,20,10));
  walls.add(createSprite(85,265,30,10));
  walls.add(createSprite(20,225,30,10));
  walls.add(createSprite(90,180,30,10));
  walls.add(createSprite(160,105,30,10));
  walls.add(createSprite(230,170,30,10));
  walls.add(createSprite(290,150,30,10));
  walls.add(createSprite(20,135,30,10));
  walls.add(createSprite(150,125,10,30));
  walls.add(createSprite(90,90,30,10));
  levelBG.setAnimation("level1BG");
  level.setAnimation("level1Walls");
  level.visible = 1;
  walls.setVisibleEach(false);
  spawnEnemy1(130, 350, "blue");
  spawnEnemy2(240, 270, "blue");
  spawnEnemy3(50, 200, "yellow");
  spawnEnemy4(160, 75, "red");
}
function level2() {
  stopSound("assets/overworld.mp3");
  playSound("assets/blue-steven.mp3", true);
  t = 2;
  end.x = 375;
  end.y = 370;
  walls.clear();
  walls.add(createSprite(30,400,80,50));
  walls.add(createSprite(330,300,25,500));
  walls.add(createSprite(150,375,20,60));
  walls.add(createSprite(225,350,20,100));
  walls.add(createSprite(150,275,20,10));
  walls.add(createSprite(70,240,20,10));
  walls.add(createSprite(200,200,120,10));
  walls.add(createSprite(315,375,20,400));
  walls.add(createSprite(305,450,20,400));
  walls.add(createSprite(220,140,20,10));
  walls.add(createSprite(145,100,20,10));
  walls.add(createSprite(70,60,20,10));
  walls.add(createSprite(180,40,20,10));
  walls.add(createSprite(240,60,20,10));
  walls.add(createSprite(0,200,40,180));
  walls.add(createSprite(20,200,40,140));
  walls.add(createSprite(40,200,40,100));
  levelBG.setAnimation("level2BG");
  level.setAnimation("level2Walls");
  level.visible = 1;
  walls.setVisibleEach(false);
  spawnEnemy1(225, 270, "blue");
  spawnEnemy2(115, 60, "blue");
  spawnEnemy3(200, 170, "yellow");
  spawnEnemy4(375, 300, "red");
}
function level3() {
  stopSound("assets/startsong.mp3");
  stopSound("assets/blue-steven.mp3");
  playSound("assets/upbeat-swing.mp3", true);
  t = 3;
  end.x = 352;
  end.y = 96;
  walls.setVisibleEach(false);
  walls.clear();
  walls.add(createSprite(100,400,220,50));
  walls.add(createSprite(250,340,20,5));
  walls.add(createSprite(200,295,20,5));
  walls.add(createSprite(90,310,20,5));
  walls.add(createSprite(60,260,20,5));
  walls.add(createSprite(30,210,20,5));
  walls.add(createSprite(140,200,20,5));
  walls.add(createSprite(170,160,20,5));
  walls.add(createSprite(110,120,20,5));
  walls.add(createSprite(80,80,20,5));
  walls.add(createSprite(170,60,20,5));
  walls.add(createSprite(370,305,30,5));
  walls.add(createSprite(385,255,10,5));
  walls.add(createSprite(360,205,10,5));
  levelBG.setAnimation("level3BG");
  level.setAnimation("level3Walls");
  level.visible = 1;
  walls.setVisibleEach(false);
  spawnEnemy1(250, 300, "blue");
  spawnEnemy2(140, 240, "blue");
  spawnEnemy3(80, 160, "yellow");
  spawnEnemy4(115, 25, "red");
  spawnEnemy5(170, 100, "yellow");
  spawnEnemy6(380, 180, "red");
}
function boss() {
  health.visible = 1;
  stopSound("assets/startsong.mp3");
  stopSound("assets/upbeat-swing.mp3");
  playSound("assets/bossfight.mp3", true);
  tutText.destroy();
  t = 4;
  end.x = 500;
  end.y = 96;
  walls.clear();
  walls.add(createSprite(50,400,100,50));
  walls.add(createSprite(200,400,100,50));
  walls.add(createSprite(350,400,100,50));
  walls.add(createSprite(0,200,10,400));
  walls.add(createSprite(400,200,10,400));
  walls.add(createSprite(200,0,400,10));
  walls.add(createSprite(125,350,20,5));
  walls.add(createSprite(50,325,20,5));
  walls.add(createSprite(275,350,20,5));
  walls.add(createSprite(350,325,20,5));
  walls.add(createSprite(0,280,30,5));
  walls.add(createSprite(400,280,30,5));
  walls.add(createSprite(85,245,20,5));
  walls.add(createSprite(315,245,20,5));
  walls.add(createSprite(0,200,30,5));
  walls.add(createSprite(400,200,30,5));
  levelBG.setAnimation("bossBG");
  level.setAnimation("bossWalls");
  level.visible = 1;
  walls.setVisibleEach(false);
  spawnBoss();
}
function bossFunctions() {
  health.width = bossHealth * 4;
  if (bigBlorb.x<60 || bigBlorb.x>340) {
    bigBlorb.velocityX=-1*bigBlorb.velocityX;
  }
  if (bigBlorb.y<40 || bigBlorb.y>340) {
    bigBlorb.velocityY=-1*bigBlorb.velocityY;
  }
  if (zap.isTouching(bigBlorb)) {
    if (hurt >= 1) {
      bossHealth = bossHealth - hurt;
      playSound("assets/boss-hurt.mp3", false);
      bigBlorb.setAnimation("bosshHurt");
      setTimeout(function(){
      bigBlorb.setAnimation("blorbBoss");
      },100);
    }
  }
  if (bossHealth < 1) {
    theEnd();
  }
  if (bossHealth > 51) {
    bigBlorb.setAnimation("bosshHurt");
    bigBlorb.velocityX=0;
    bigBlorb.velocityY=0;
  }
}
var thanks = createSprite(200, 200);
thanks.visible = 0;
function theEnd() {
  health.visible = 0;
  bossHealth = 67;
  t = 67;
  stopSound("assets/bossfight.mp3");
  playSound("assets/finalPop.mp3", false);
  bigBlorb.setAnimation("bosshHurt");
  setTimeout(function(){
  bossHealth = 41;
  bigBlorb.setAnimation("bossDie");
  setTimeout(function(){
  bigBlorb.visible = 0;
  playSound("assets/end-song.mp3", false);
  thanks.visible = 1;
  thanks.setAnimation("thanks");
  thanks.depth = 20000;
  },2000);
  },4000);
}
var enemies = createGroup();
var blorb1 = createSprite(500, 500);
var blorb2 = createSprite(500, 500);
var blorb3 = createSprite(500, 500);
var blorb4 = createSprite(500, 500);
var blorb5 = createSprite(500, 500);
var blorb6 = createSprite(500, 500);
var bigBlorb = createSprite(500, 500);
var yuh;
var hi = randomNumber(1, 2);
if (hi == 1) {
  yuh = 4;
} else {
  yuh = -4;
}
function spawnEnemy1(xpos, ypos, color) {
  blorb1 = createSprite(xpos, ypos, 20, 20);
  enemies.add(blorb1);
  blorb1.setAnimation(color);
}
function spawnEnemy2(xpos, ypos, color) {
  blorb2 = createSprite(xpos, ypos, 20, 20);
  enemies.add(blorb2);
  blorb2.setAnimation(color);
}
function spawnEnemy3(xpos, ypos, color) {
  blorb3 = createSprite(xpos, ypos, 20, 20);
  enemies.add(blorb3);
  blorb3.setAnimation(color);
}
function spawnEnemy4(xpos, ypos, color) {
  blorb4 = createSprite(xpos, ypos, 20, 20);
  enemies.add(blorb4);
  blorb4.setAnimation(color);
}
function spawnEnemy5(xpos, ypos, color) {
  blorb5 = createSprite(xpos, ypos, 20, 20);
  enemies.add(blorb5);
  blorb5.setAnimation(color);
}
function spawnEnemy6(xpos, ypos, color) {
  blorb6 = createSprite(xpos, ypos, 20, 20);
  enemies.add(blorb6);
  blorb6.setAnimation(color);
}
function spawnBoss() {
  bigBlorb = createSprite(200, 200, 20, 20);
  enemies.add(bigBlorb);
  bigBlorb.setAnimation("blorbBoss");
  bigBlorb.velocityX=yuh;
  bigBlorb.velocityY=yuh;
}
var check0 = createSprite(0, 350, 50, 50);
var check1 = createSprite(175, 350);
var check2 = createSprite(330, 320);
var check3 = createSprite(150, 150);
var check4 = createSprite(200, 30);
check0.setAnimation("checks");
check1.setAnimation("checks");
check2.setAnimation("checks");
check3.setAnimation("checks");
check4.setAnimation("checks");
check0.alpha = 0;
check1.alpha = 0;
check2.alpha = 0;
check3.alpha = 0;
check4.alpha = 0;
check0.depth = 0;
check1.depth = 0;
check2.depth = 0;
check3.depth = 0;
check4.depth = 0;
function tutorialFunctions() {
  if (glorpy.isTouching(check1)) {
    tutText.setFrame(1);
    helper.setAnimation("helperTalk");
  } else if ((glorpy.isTouching(check2))) {
    tutText.setFrame(2);
    helper.setAnimation("helperTalk");
  } else if ((glorpy.isTouching(check3))) {
    tutText.setFrame(3);
    helper.setAnimation("helperTalk");
  } else if ((glorpy.isTouching(check4))) {
    tutText.setFrame(4);
    helper.setAnimation("helperTalk");
  } else if ((glorpy.isTouching(check0))) {
    helper.setAnimation("helperTalk");
  } else {
    helper.setAnimation("helperBlink");
  }
}
//}
// player movement{
function playerMovement(){
  if (keyDown("up")||keyDown("w")|| keyDown("space")) {
    if (touchingGround) {
      if (direction == "left") {
        playSound("assets/jump.mp3", false);
        glorpyrig.setAnimation("JumpL");
        glorpyrig.setFrame(0);
        glorpy.velocityY= -jumpForce;
      } else if ((direction == "right")) {
        playSound("assets/jump.mp3", false);
        glorpyrig.setAnimation("JumpR");
        glorpyrig.setFrame(0);
        glorpy.velocityY= -jumpForce;
      } else {
        playSound("assets/jump.mp3", false);
        glorpy.velocityY= -jumpForce;
      }
    } else {
      if ((keyDown("left")||keyDown("a"))) {
        glorpy.x-=speed;
        direction = "left";
      }
      if ((keyDown("right")||keyDown("d"))) {
        glorpy.x+=speed;
        direction = "right";
      }
    }
  } else if ((keyDown("left")||keyDown("a"))){
  glorpy.x-=speed;
  direction = "left";
  if (keyDown("z")) {
    glorpyrig.setAnimation("ZapL");
  } else {
    glorpyrig.setAnimation("walkL");
  }
  } else if ((keyDown("right")||keyDown("d"))) {
    glorpy.x+=speed;
    direction = "right";
    if (keyDown("z")) {
      glorpyrig.setAnimation("ZapR");
    } else {
      glorpyrig.setAnimation("walkR");
    }
  } else {
    if (touchingGround) {
      if (direction == "right") {
        if (keyDown("z")) {
          glorpyrig.setAnimation("ZapR");
        } else {
          glorpyrig.setAnimation("idleR");
        }
      }
      if (direction == "left") {
        if (keyDown("z")) {
          glorpyrig.setAnimation("ZapL");
        } else {
          glorpyrig.setAnimation("idleL");
        }
      }
    }
  }
}
function playerGravity() {
  glorpy.velocityY += gravity;
}
function playerCollision(){
  glorpy.collide(walls);
  if (glorpy.y > 430 || (glorpy.x < -15 || glorpy.x > 415)) {
    die();
  }
  if (glorpy.isTouching(enemies)) {
    die();
  }
  if (zap.isTouching(blorb1)) {
    if (hurt >= 1) {
      blorb1.destroy();
      enemies.remove(blorb1);
    }
  }
  if (zap.isTouching(blorb2)) {
    if (num == 0) {
      if (hurt >= 2) {
        blorb2.destroy();
        enemies.remove(blorb2);
      }
    } else {
      if (hurt >= 1) {
        blorb2.destroy();
        enemies.remove(blorb2);
      }
    }
  }
  if (zap.isTouching(blorb3)) {
    if (num == 0) {
      if (hurt >= 3) {
        blorb3.destroy();
        enemies.remove(blorb3);
      }
    } else {
      if (hurt >= 2) {
        blorb3.destroy();
        enemies.remove(blorb3);
      }
    }
  }
  if (zap.isTouching(blorb4)) {
    if (hurt >= 3) {
      blorb4.destroy();
      enemies.remove(blorb4);
    }
  }
  if (zap.isTouching(blorb5)) {
    if (hurt >= 2) {
      blorb5.destroy();
      enemies.remove(blorb5);
    }
  }
  if (zap.isTouching(blorb6)) {
    if (hurt >= 3) {
      blorb6.destroy();
      enemies.remove(blorb6);
    }
  }
  if (glorpy.isTouching(end)) {
    next(num);
    playSound("assets/finish.mp3", false);
    glorpy.x = 20;
    glorpy.y = 350;
  }
}
function next(n) {
  walls.clear();
  enemies.clear();
  if (n == 0) {
    level1();
  }
  if (n == 1) {
    level2();
  }
  if (n == 2) {
    level3();
  }
  if (n == 3) {
    boss();
  }
}
zap.setAnimation("Zap");
zap.scale = 1.5;
zap.alpha = 0;
var count=0;
var hurt=0;
var gurt=0;
function playerAttack() {
  zap.x = glorpy.x;
  zap.y = glorpy.y;
  if (keyWentUp("z")) {
    playSound("assets/zap.mp3", false);
    zap.alpha = 0.25 * gurt;
    hurt = gurt;
    setTimeout(function(){
    zap.alpha = 0;
    hurt = 0;
    count = 0;
    zap.depth = 100100;
    },100);
  }
  if (keyDown("z")) {
    count = count + 1;
    if (count >= 1) {
      gurt = 1;
    }
    if (count >= 30) {
      gurt = 2;
    }
    if (count >= 60) {
      gurt = 3;
    }
  }
  if (count == 1) {
    playSound("assets/zap1.mp3", false);
  }
  if (count == 30) {
    playSound("assets/zap2.mp3", false);
  }
  if (count == 60) {
    playSound("assets/zap3.mp3", false);
  }
}
function die() {
  if (num != 67) {
    playSound("assets/death.mp3", false);
    if (num == 4) {
      if (bigBlorb.x > 200) {
        glorpy.x = 20;
        glorpy.y = 350;
      } else {
        glorpy.x = 380;
        glorpy.y = 350;
      }
    } else {
      glorpy.x = 20;
      glorpy.y = 350;
    }
  }
}
//}
function checkGround(){
  glorpy.y += 0.5;
  touchingGround = glorpy.isTouching(walls) || glorpy.isTouching(walls);
  glorpy.y -= 0.5;
}

// -----
    try { window.draw = draw; } catch (e) {}
    switch (stage) {
      case 'preload':
        if (preload !== window.preload) { preload(); }
        break;
      case 'setup':
        if (setup !== window.setup) { setup(); }
        break;
    }
  }
  window.wrappedExportedCode = wrappedExportedCode;
  wrappedExportedCode('preload');
};

window.setup = function () {
  window.wrappedExportedCode('setup');
};
