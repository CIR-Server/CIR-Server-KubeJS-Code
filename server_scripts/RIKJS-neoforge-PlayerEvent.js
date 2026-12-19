/**
 * @author Real_Infinistar
 * @name RIKJS-PlayerEvent
 * @description 服务端事件相关 KubeJS 脚本
 */
console.log('Loading KubeJS Code: "RIKJS-PlayerEvent.js"');

PlayerEvents.chat(event => {
  const player = event.getPlayer();
  const server = event.getServer();
  const message = event.getMessage();
  if (message.toLowerCase() == '!!clear') 
    {
      server.scheduleInTicks(4, () => {
        server.tell(Text.translate("event.kubejs.clear").aqua())
      server.scheduleInTicks(100, () => {
        server.runCommand('cir cleanup')
        server.tell(Text.translate("event.kubejs.clear.success",player.username).green())
      })
    })
  }
})
// 玩家事件

//燃烧buff实现
 PlayerEvents.tick(event => {
    const player = event.getPlayer();
    if(player.hasEffect("kubejs:burning")){
      player.setRemainingFireTicks(60)
    }
})
  // 聊天事件
  PlayerEvents.chat(event => {
      if (event.message == 'KubeJS' || event.message == 'KJS' 
        || event.message.toLowerCase() =='!!kjs' || event.message.toLowerCase() =='!!kubejs') {
        // Schedule task in 1 tick, because if you reply immediately, it will print before player's message
        event.server.scheduleInTicks(2, () =>{
          event.player.tell(Text.gold(Text.translate("event.kubejs.info.0")))
            event.player.tell(Text.yellow(Text.translate("event.kubejs.info.1")))
            event.player.tell(Text.green(Text.translate("event.kubejs.info.2")))
            event.server.scheduleInTicks(10, () =>{
            event.player.tell(Text.darkPurple(Text.translate("event.kubejs.info.3")))
            event.player.tell(Text.red(Text.translate("event.kubejs.info.4")))
            event.server.scheduleInTicks(10, () =>{
            event.player.tell(Text.lightPurple(Text.translate("event.kubejs.info.5")))
            event.player.tell(Text.aqua(Text.translate("event.kubejs.info.6")))
            event.player.tell(Text.yellow(Text.translate("event.kubejs.info.7")))
            })
          })
        })
      }
  })
 PlayerEvents.chat(event => {
    if (event.message.toLowerCase() =='!!kjs craft' || event.message.toLowerCase() =='!!kubejs craft') {
      event.server.scheduleInTicks(2, () =>{
        event.player.tell(Text.translate("event.kubejs.craft.0").green())
        event.server.scheduleInTicks(2, () =>{
          event.player.tell(Text.translate("event.kubejs.craft.1").aqua())
          event.player.tell(Text.translate("event.kubejs.craft.2").aqua())
        })})
    }})
    PlayerEvents.chat(event => {
    if (event.message =='!!KJS Enchant' || event.message =='!!KubeJS Enchant') {
      event.server.scheduleInTicks(2, () =>{
        event.player.tell(Text.translate("event.kubejs.enchant.0").green())
        event.server.scheduleInTicks(2, () =>{
          event.player.tell(Text.translate("event.kubejs.enchant.1").aqua())
          event.player.tell(Text.translate("event.kubejs.enchant.2").aqua())
          event.player.tell(Text.translate("event.kubejs.enchant.3").aqua())
          event.player.tell(Text.translate("event.kubejs.enchant.4").aqua())
          event.player.tell(Text.translate("event.kubejs.enchant.5").aqua())
          event.player.tell(Text.translate("event.kubejs.enchant.6").aqua())
          event.player.tell(Text.translate("event.kubejs.enchant.7").aqua())
          event.player.tell(Text.translate("event.kubejs.enchant.8").aqua())
        })
      })}
    })
  PlayerEvents.chat(event => {
    if (event.message == 'Creeper?' || event.message == 'creeper?' ){
      event.server.scheduleInTicks(2, () =>{
        event.server.tell(Text.of("Aw Man!").bold().green())
        event.server.runCommand(`execute at ${event.player.username} run playsound kubejs:music.creeper master @a`)
      })
    }})
  PlayerEvents.chat(event => {
    if (event.message.includes('香蕉') || event.message.includes('banana') || event.message.includes('睡蕉小猴') || event.message.includes('蕉蕉')) {
      event.server.scheduleInTicks(2, () =>{
        event.player.tell(Text.translate("event.kubejs.banana").yellow())
        event.server.runCommand(`execute at ${event.player.username} run playsound kubejs:music.banana master @a`)
      })
    }}) 
    PlayerEvents.chat(event => {
    if (event.message.includes('舞萌') || event.message.toLowerCase().includes('maimai') || event.message.includes('awmc') || event.message.includes('出勤')|| event.message.includes('maimai DX')|| event.message.includes('滴蜡熊')) {
      event.server.scheduleInTicks(2, () =>{
        event.server.tell(Text.translate("event.kubejs.maimai").yellow())
        event.server.runCommand(`execute at ${event.player.username} run playsound kubejs:music.sega_maimai master @a`)
      })
    }}) 
    PlayerEvents.chat(event => {
    if(event.message.includes('恭喜发财')||event.message.includes('刘德华')||event.message.includes('解冻')){
      event.server.scheduleInTicks(2, () =>{
      event.player.tell(Text.of("正在解冻，请等待").gold())
      event.server.scheduleInTicks(20, () =>{
        event.server.runCommand(`execute at ${event.player.username} run playsound kubejs:music.gong_xi_fa_cai master @a`)
      })
      })
    }
  })

  // 玩家登陆事件
  PlayerEvents.loggedIn(event=>{
    const player = event.getPlayer()  
    const server = event.getServer()
    // 药水效果：登录后 1 秒
    server.scheduleInTicks(20, () => {
    player.potionEffects.add("minecraft:resistance",20*10,1)
    player.potionEffects.add("kubejs:antitoxic",20*20,0)
    player.potionEffects.add("minecraft:luck",20*60*5,1)
    })
    // 登录提示：10 秒后开始显示，每条间隔 1 秒（后续依次顺延）
    const loginLines = [
      ["event.kubejs.login", true],
      ["event.kubejs.login.2", true],
      ["event.kubejs.login.3", true],
      ["event.kubejs.login.4", true],
      ["event.kubejs.login.5", false]
    ]
    loginLines.forEach((line, i) => {
      server.scheduleInTicks(200 + i * 20, () => {
        try {
          const text = Text.translate(line[0])
          player.tell(line[1] ? text.gold() : text.aqua())
        } catch (e) {}
      })
    })
  })
  //游戏刻事件
  PlayerEvents.tick(event => {
    const player = event.getPlayer()
    if (player.hasEffect("kubejs:health_freeze")) {
      if(player.getEffect("kubejs:health_freeze").duration > 3000) {
        player.removeEffect("kubejs:health_freeze")
        player.potionEffects.add("kubejs:health_freeze",2400,0)
      }
    }
  })
