/**
 * @author bot_undefined
 * @name UndKJS-ItemEvent
 * @description 物品事件相关 KubeJS 脚本
 */
  console.log('Loading KubeJS Code: "UndKJS-ItemEvent.js"');
  ItemEvents.foodEaten(
    "create:blaze_cake",event => {
      event.player.tell(Text.translate("event.kubejs.blaze_cake_eaten").gold())
      event.player.potionEffects.add('minecraft:strength',20*120,1)
      event.player.potionEffects.add('minecraft:speed',20*120,1)
      event.player.potionEffects.add('minecraft:night_vision',20*120,0)
      event.player.potionEffects.add('kubejs:burning',20*120,0)
    }
  )
  ItemEvents.foodEaten(
    "create_enchantment_industry:experience_cake",event => {
      event.player.tell(Text.translate("event.kubejs.experience_cake_eaten").gold())
      event.player.addXP(1000)
      event.player.potionEffects.add('minecraft:night_vision',20*60,0)
      event.player.potionEffects.add('minecraft:glowing',20*60,0)
    }
  )
  ItemEvents.firstRightClicked(
    "waystones:warp_stone",event =>{
      const player = event.getPlayer()  
      const server = event.getServer()
      if(player.hasPermissions(4))return
      player.tell(Text.translate("event.kubejs.warp_stone").red())
      server.scheduleInTicks(30, () => {
        server.runCommand(`damage ${player.username} 1 fall`)
      })
    })
  ItemEvents.rightClicked(
  "kubejs:iron_patronus", event => {
    const player =event.getPlayer()
    const item = event.getItem()
    if (player.hasEffect('kubejs:golem')) {
      player.tell(Text.translate("event.kubejs.iron_patronus.1"))
    }else{
      item.count--
      player.tell(Text.translate("event.kubejs.iron_patronus.0").aqua())
      player.potionEffects.add('kubejs:golem',24000,0)
    }
    }
  )
  ItemEvents.rightClicked(
    "kubejs:magic_weather_ball_rain", event => {
      event.item.count--
      event.player.giveInHand('minecraft:snowball')
      event.server.runCommand('weather rain')
      event.server.tell(Text.translate("event.kubejs.magic_weather_ball_rain.0"))
    }
  )
  ItemEvents.rightClicked(
    "kubejs:magic_weather_ball_storm", event => {
      event.item.count--
      event.player.give('minecraft:snowball')
      event.server.runCommand('weather thunder')
      event.server.tell(Text.translate("event.kubejs.magic_weather_ball_storm.0"))
    }
  )
  ItemEvents.rightClicked(
    "kubejs:magic_weather_ball_clear", event => {
      event.item.count--
      event.player.give('minecraft:snowball')
      event.server.runCommand('weather clear')
      event.server.tell(Text.translate("event.kubejs.magic_weather_ball_clear.0"))
    }
  )
  ItemEvents.rightClicked(
    "kubejs:magic_time_ball_day", event => {
      event.item.count--
      event.player.give('minecraft:snowball')
      event.server.runCommand('time set day')
      event.server.tell(Text.translate("event.kubejs.magic_time_ball_day.0"))
    }
    )
  ItemEvents.rightClicked(
    "kubejs:magic_time_ball_night", event => {
      event.item.count--
      event.player.give('minecraft:snowball')
      event.server.runCommand('time set night')
      event.server.tell(Text.translate("event.kubejs.magic_time_ball_night.0"))
    }
  )
  ItemEvents.rightClicked(
    "kubejs:magic_action_ball_speed",event => {
      event.item.count--
      event.player.give('minecraft:snowball')
      event.player.potionEffects.add('minecraft:instant_damage',1,1)
      event.server.scheduleInTicks(2,() =>{
      event.player.potionEffects.add('minecraft:speed',600,3)
      event.player.potionEffects.add('minecraft:jump_boost',600,1)
      event.server.tell(Text.red(Text.translate("event.kubejs.magic_action_ball_speed.0",event.player.username)))})
    }
  )
  ItemEvents.rightClicked(
    "kubejs:magic_action_ball_teleport",event => {
      event.item.count--
      event.player.give('minecraft:snowball')
      event.player.potionEffects.add('minecraft:instant_damage',1,1)
      event.server.scheduleInTicks(2,() =>{
      event.server.runCommandSilent(`execute at ${event.player.username} run tp ${event.player.username} ~ ~100 ~`)
      event.player.potionEffects.add('minecraft:slow_falling',200,0)
      event.server.tell(Text.translate("event.kubejs.magic_action_ball_teleport.1",event.player.username).green())
  })})
  ItemEvents.rightClicked(
    "kubejs:magic_action_ball_levitation",event => {
      event.item.count--
      event.player.give('minecraft:snowball')
      event.player.potionEffects.add('minecraft:instant_damage',1,1)
      event.server.scheduleInTicks(2,() =>{
      event.player.potionEffects.add('minecraft:levitation',600,0)
      event.server.tell(Text.translate("event.kubejs.magic_action_ball_levitation.1",event.player.username).green())
  })})
  ItemEvents.entityInteracted(
    "kubejs:magic_devil_ball_kill", event => {
      const target = event.getTarget();
    if (event.hand != "MAIN_HAND") return
    if(target.type == "minecraft:player"){
      const victim = target.isPlayer() ? target : null;
      event.player.tell(Text.translate("event.kubejs.magic_devil_ball_kill.1").yellow())
      event.server.tell(Text.blue(Text.translate("event.kubejs.magic_devil_ball_kill.2",event.player.username,victim.username)))
    }
    else if(target.type == "minecraft:villager"){
      event.player.potionEffects.add('minecraft:poison',10,2)
      event.player.tell(Text.translate("event.kubejs.magic_devil_ball_kill.3").yellow())
      event.server.tell(Text.blue(Text.translate("event.kubejs.magic_devil_ball_kill.4",event.player.username)))
    }
    else if(target.customName != null || target.type =="touhou_little_maid:maid"){
      event.player.tell(Text.translate("event.kubejs.magic_devil_ball_kill.5").yellow())
    }
    else{
      event.item.count--
      event.player.give('minecraft:snowball')
      target.kill()
      event.server.tell(Text.translate("event.kubejs.magic_devil_ball_kill.0",event.player.username,target.name).aqua())
    }
  }
  )
  ItemEvents.entityInteracted(
    "kubejs:magic_devil_ball_poison", event => {
      const target = event.getTarget();
    if (event.hand != "MAIN_HAND") return
    if(target.isLiving() == false) return
    if(target.type != "minecraft:player"){
      if(target.type == "minecraft:villager" || target.type =="touhou_little_maid:maid" || target.customName != null){
        event.player.tell(Text.translate("event.kubejs.magic_devil_ball_poison.0").yellow())
      }
      else{
        event.item.count--
        event.player.give('minecraft:snowball')
        target.potionEffects.add('minecraft:poison',600,4)
      }
    }
    else{
      event.item.count--
      event.player.give('minecraft:snowball')
      target.potionEffects.add('minecraft:poison',600,4)
      event.server.tell(Text.translate("event.kubejs.magic_devil_ball_poison.1",event.player.username,target.name).lightPurple())}
  })
  ItemEvents.entityInteracted(
    "kubejs:magic_devil_ball_dark", event => {
      const target = event.getTarget();
    if (event.hand != "MAIN_HAND") return
    if(target.isLiving() == false) return
    if(target.type != "minecraft:player"){
        event.item.count--
        event.player.give('minecraft:snowball')
        target.potionEffects.add('minecraft:darkness',600,0)
    }
    else{
      event.item.count--
      event.player.give('minecraft:snowball')
      target.potionEffects.add('minecraft:darkness',600,0)
      event.server.tell(Text.translate("event.kubejs.magic_devil_ball_dark.1",event.player.username,target.name).lightPurple())}
  })
    ItemEvents.entityInteracted(
    "kubejs:magic_devil_ball_loseway", event => {
      const target = event.getTarget();
    if (event.hand != "MAIN_HAND") return
    if(target.type != "minecraft:player")return
      event.item.count--
      event.player.give('minecraft:snowball')
      target.potionEffects.add('xaerominimap:no_minimap_harmful',1200,0)
      target.potionEffects.add('xaerominimap:no_waypoints_harmful',1200,0)
      target.potionEffects.add('xaerominimap:no_minimap_harmful',1200,0)
      target.potionEffects.add('xaeroworldmap:no_world_map_harmful',1200,0)
      event.server.tell(Text.translate("event.kubejs.magic_devil_ball_loseway.1",event.player.username,target.name).lightPurple())
    }
   )
ItemEvents.entityInteracted(
  "kubejs:magic_devil_ball_clear", event => {
    const target = event.getTarget();
    if (event.hand != "MAIN_HAND") return
    if(target.isLiving() == false) return
    /** 
        @type {$LivingEntity_}
        */
    const live = target.isLiving() ? target : null;
    if(!live.getActiveEffects().isEmpty()){
      live.potionEffects.clear()
      event.item.count--
      event.player.give('minecraft:snowball')
      event.player.tell(Text.translate("event.kubejs.magic_devil_ball_clear.0").yellow())
    }else{
      event.player.tell(Text.translate("event.kubejs.magic_devil_ball_clear.1").yellow())
    }
  }
)
ItemEvents.rightClicked(
  "kubejs:magic_devil_ball_fluid_clear", event => {
    const leftitem =event.player.getOffHandItem()
    if (event.hand != "MAIN_HAND") return
    if(leftitem.id != "minecraft:lava_bucket" && leftitem.id != "minecraft:water_bucket"){
      event.player.tell(Text.translate("event.kubejs.magic_devil_ball_fluid_clear.0").yellow())
    }
    else if(leftitem.id == "minecraft:lava_bucket"){
      event.item.count--
      event.player.give('minecraft:snowball')
      event.server.runCommandSilent(`execute at ${event.player.username} run fill ~-4 ~-4 ~-4 ~4 ~4 ~4 air replace minecraft:lava`)
      event.server.tell(Text.translate("event.kubejs.magic_devil_ball_fluid_clear.1",event.player.username).green())}
    else if(leftitem.id == "minecraft:water_bucket"){
      event.item.count--
      event.player.give('minecraft:snowball')
      event.server.runCommandSilent(`execute at ${event.player.username} run fill ~-4 ~-4 ~-4 ~4 ~4 ~4 air replace minecraft:water`)
      event.server.tell(Text.translate("event.kubejs.magic_devil_ball_fluid_clear.2",event.player.username).green())}
  })

// ============================================================
// [CIR 2026-11-30] 附魔等级封顶
// 上限来自 config/apotheosis/enchantments.cfg 的 Forced Level Cap（= Max Level + 1）
// 表由工具生成，改了 cfg 需要重新生成后再 reload
// 触发：玩家背包变化（inventory_change），不做 tick 扫描
// ============================================================
// <CIR-CAPS-BEGIN> 由工具从 config/apotheosis/enchantments.cfg 生成，不要手改
const CIR_ENCHANT_CAPS = {
  'apothic_enchanting:berserkers_fury': 4,
  'apothic_enchanting:boon_of_the_earth': 6,
  'apothic_enchanting:chainsaw': 2,
  'apothic_enchanting:chromatic': 2,
  'apothic_enchanting:crescendo_of_bolts': 6,
  'apothic_enchanting:endless_quiver': 2,
  'apothic_enchanting:growth_serum': 2,
  'apothic_enchanting:icy_thorns': 6,
  'apothic_enchanting:infusion': 2,
  'apothic_enchanting:knowledge_of_the_ages': 4,
  'apothic_enchanting:life_mending': 4,
  'apothic_enchanting:miners_fervor': 6,
  'apothic_enchanting:natures_blessing': 6,
  'apothic_enchanting:rebounding': 6,
  'apothic_enchanting:reflective_defenses': 10,
  'apothic_enchanting:scavenger': 4,
  'apothic_enchanting:shield_bash': 8,
  'apothic_enchanting:stable_footing': 2,
  'apothic_enchanting:tempting': 2,
  'apothic_enchanting:worker_exploitation': 2,
  'apothic_spawners:capturing': 6,
  'combat_roll:acrobat': 10,
  'combat_roll:longfooted': 8,
  'combat_roll:multi_roll': 6,
  'create:capacity': 6,
  'create:potato_recovery': 6,
  'create_ltab:enchantment_luck': 6,
  'create_ltab:wanderer': 6,
  'deeperdarker:catalysis': 6,
  'deeperdarker:reverberation': 6,
  'deeperdarker:sculk_smite': 10,
  'deeperdarker:volume': 8,
  'farmersdelight:backstabbing': 6,
  'kubejs:blood_thirsty': 4,
  'kubejs:damage_bonus': 10,
  'kubejs:duel': 6,
  'kubejs:health_lose': 4,
  'kubejs:health_theft': 8,
  'kubejs:rapid_cooldown': 4,
  'kubejs:toxic': 4,
  'kubejs:void_rescue': 2,
  'kubejs:xp_looting': 4,
  'minecraft:aqua_affinity': 2,
  'minecraft:bane_of_arthropods': 10,
  'minecraft:binding_curse': 2,
  'minecraft:blast_protection': 8,
  'minecraft:breach': 8,
  'minecraft:channeling': 2,
  'minecraft:density': 10,
  'minecraft:depth_strider': 6,
  'minecraft:efficiency': 10,
  'minecraft:feather_falling': 8,
  'minecraft:fire_aspect': 4,
  'minecraft:fire_protection': 8,
  'minecraft:flame': 2,
  'minecraft:fortune': 6,
  'minecraft:frost_walker': 4,
  'minecraft:impaling': 10,
  'minecraft:infinity': 2,
  'minecraft:knockback': 4,
  'minecraft:looting': 6,
  'minecraft:loyalty': 6,
  'minecraft:luck_of_the_sea': 6,
  'minecraft:lure': 6,
  'minecraft:mending': 2,
  'minecraft:multishot': 2,
  'minecraft:piercing': 8,
  'minecraft:power': 10,
  'minecraft:projectile_protection': 8,
  'minecraft:protection': 8,
  'minecraft:punch': 4,
  'minecraft:quick_charge': 6,
  'minecraft:respiration': 6,
  'minecraft:riptide': 6,
  'minecraft:sharpness': 10,
  'minecraft:silk_touch': 2,
  'minecraft:smite': 10,
  'minecraft:soul_speed': 6,
  'minecraft:sweeping_edge': 6,
  'minecraft:swift_sneak': 6,
  'minecraft:thorns': 6,
  'minecraft:unbreaking': 6,
  'minecraft:vanishing_curse': 2,
  'minecraft:wind_burst': 6,
  'mynethersdelight:poaching': 2,
  'supplementaries:carousel': 2,
  'supplementaries:stasis': 2,
  'supplementaries:whimsy': 2,
  'touhou_little_maid:enders_ender': 2,
  'touhou_little_maid:impeding': 8,
  'touhou_little_maid:speedy': 4,
  'twilightforest:chill_aura': 9,
  'twilightforest:destruction': 9,
  'twilightforest:fire_react': 9,
  'twilightforest:renewal': 2
};
// <CIR-CAPS-END>

PlayerEvents.inventoryChanged(event => {
  var cirPlayer = event.player || event.entity
  if (!cirPlayer) return
  // 背包一变就排一次延迟任务，扫整包修正超上限附魔（不做 tick 扫描）
  event.server.scheduleInTicks(1, () => {
    try {
      cirClampInventory(cirPlayer)
    } catch (e) {
      console.warn(`[CIR-CAP] 处理失败：${e}`)
    }
  })
})

function cirClampInventory(cirP) {
  var cirDC = Java.loadClass('net.minecraft.core.component.DataComponents')
  var cirMutableCls = Java.loadClass('net.minecraft.world.item.enchantment.ItemEnchantments$Mutable')
  var cirInv = cirP.getInventory()
  var cirLists = [cirInv.items, cirInv.armor, cirInv.offhand]
  var cirChanged = false
  var cirListObj = null
  var cirStack = null
  var cirEnch = null
  var cirMut = null
  var cirHolder = null
  var cirKey = null
  var cirId = null
  var cirCap = 0
  var cirLv = 0
  var cirIter = null
  var cirLi = 0
  var cirSi = 0

  for (cirLi = 0; cirLi < cirLists.length; cirLi++) {
    cirListObj = cirLists[cirLi]
    for (cirSi = 0; cirSi < cirListObj.size(); cirSi++) {
      cirStack = cirListObj.get(cirSi)
      if (!cirStack || cirStack.isEmpty()) continue
      cirEnch = cirStack.get(cirDC.ENCHANTMENTS)
      if (!cirEnch || cirEnch.isEmpty()) continue

      cirMut = null
      cirIter = cirEnch.keySet().iterator()
      while (cirIter.hasNext()) {
        cirHolder = cirIter.next()
        cirKey = cirHolder.unwrapKey()
        if (!cirKey.isPresent()) continue
        cirId = String(cirKey.get().location())
        cirCap = CIR_ENCHANT_CAPS[cirId]
        if (cirCap === undefined) continue
        cirLv = cirEnch.getLevel(cirHolder)
        if (cirLv > cirCap) {
          if (!cirMut) cirMut = new cirMutableCls(cirEnch)
          cirMut.set(cirHolder, cirCap)
          console.info(`[CIR-CAP] ${cirP.username} ${cirId} ${cirLv} -> ${cirCap}`)
        }
      }
      if (cirMut) {
        cirStack.set(cirDC.ENCHANTMENTS, cirMut.toImmutable())
        cirListObj.set(cirSi, cirStack)
        cirChanged = true
      }
    }
  }
  if (cirChanged) {
    try {
      cirInv.setChanged()
    } catch (e) {}
    try {
      cirP.containerMenu.broadcastChanges()
    } catch (e) {}
  }
}
