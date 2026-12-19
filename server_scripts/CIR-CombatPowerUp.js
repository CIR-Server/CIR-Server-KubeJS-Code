// Independent PvP guard. Keep the existing filename so upgrades replace the old attack listener.
;(function () {
  var DamagePost = Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingDamageEvent$Post')
  var disabled = false
  NativeEvents.onEvent('lowest', DamagePost, event => {
    if (disabled) return
    try {
      var victim = event.getEntity()
      if (!victim || !victim.isPlayer() || victim.isFake() != false) return
      var attacker = event.getSource().getPlayer()
      if (!attacker || !attacker.isPlayer() || attacker.isFake() != false) return
      if (String(attacker.getUuid()) === String(victim.getUuid())) return
      if (!(Number(event.getNewDamage()) >= 20)) return

      var strength = attacker.getEffect('minecraft:strength')
      // Amplifier 4 is Strength V; this rule starts at amplifier 5 (Strength VI).
      if (!strength || strength.getAmplifier() <= 4) return
      attacker.kick(Text.of('？！区区！？'))
    } catch (error) {
      disabled = true
      console.error('[CIR PvP] Disabled after script error: ' + error)
    }
  })
})()
