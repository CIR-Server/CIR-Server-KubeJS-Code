// Create Jetpack 悬停状态残留修复
// 问题：玩家开着悬浮（toggle_hover=1）摘下喷气背包后，飞行状态没有清除，
//       导致生存模式下也能一直悬浮、无法落地。
// 处理：玩家登录后检查背包，没有喷气背包就把 FlightLib 的飞行状态归零。

PlayerEvents.loggedIn(event => {
  var player = event.player
  if (!player.isPlayer()) return

  var server = event.server
  var name = player.username
  // 直接持有玩家对象；server.getPlayer(字符串) 会把名字当选择器解析 UUID 而报错
  var ref = player

  // 等实体完全加载后再检查，避免读到半初始化的背包
  server.scheduleInTicks(60, () => {
    var p = ref
    if (!p) return

    // ---- 背包里有没有喷气背包 ----
    var hasPack = false
    try {
      var inv = p.inventory
      var size = inv.containerSize
      for (var i = 0; i < size; i++) {
        var it = inv.getItem(i)
        if (it == null) continue
        if (it.isEmpty()) continue
        var id = String(it.id)
        if (id === 'create_jetpack:jetpack' || id === 'create_jetpack:netherite_jetpack') {
          hasPack = true
          break
        }
      }
    } catch (e) {
      console.warn('[CIR] 喷气背包检查异常（' + name + '）: ' + e)
    }

    // 有背包就保持原状（玩家自己在用）
    if (hasPack) return

    // ---- 没有背包，清零 FlightLib 状态 ----
    server.runCommandSilent(
      'data merge entity ' + name +
      ' {neoforge:attachments:{"flightlib:settings":{toggle_active:0b,toggle_hover:0b}}}'
    )
    console.info('[CIR] 已重置 ' + name + ' 的飞行状态（未装备喷气背包）')
  })
})
