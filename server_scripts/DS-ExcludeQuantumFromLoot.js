// 从附魔装备 tag 排除 Advanced AE 量子套 与 闪电科技苍穹织雷套
// 理由：这两套装备靠插卡 + 充电运作，没有耐久，不需要附魔
// 副作用：它们也无法在附魔台被附魔（预期行为）

const EXCLUDE = [
  // Advanced AE 量子套
  'advanced_ae:quantum_helmet',
  'advanced_ae:quantum_chestplate',
  'advanced_ae:quantum_leggings',
  'advanced_ae:quantum_boots',
  // 闪电科技 苍穹织雷套
  'ae2lt:celestweave_core',
  'ae2lt:celestweave_conduit',
  'ae2lt:celestweave_oculus',
  'ae2lt:celestweave_stride',
]

const TARGET_TAGS = [
  'minecraft:enchantable/weapon',
  'minecraft:enchantable/armor',
]

ServerEvents.tags('item', event => {
  let n = 0
  TARGET_TAGS.forEach(tag => {
    EXCLUDE.forEach(id => {
      try {
        event.remove(tag, id)
        n++
      } catch (e) {
        console.warn('[CIR] 移除 ' + id + ' 失败: ' + e)
      }
    })
  })
  console.info('[CIR] 已从附魔装备 tag 移除 ' + n + ' 条记录（量子套 + 苍穹织雷套）')
})
