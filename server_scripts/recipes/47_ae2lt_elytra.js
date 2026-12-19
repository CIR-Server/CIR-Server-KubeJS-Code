// priority: 0
// ============================================================
// 鞘翅：改由闪电装配室（ae2lt:lightning_assembly）合成
// 材料沿用原工作台配方，中心物品由下界之星换成海洋之心
// 消耗 20 个极高压闪电
// ============================================================
ServerEvents.recipes(event => {
  if (!Platform.isLoaded('ae2lt')) return

  // 兜底：把任何鞘翅配方的入口都清掉（工作台那份已在 10_crafting.js 删除）
  event.remove({ output: 'minecraft:elytra' })

  event.custom({
    type: 'ae2lt:lightning_assembly',
    priority: 0,
    inputs: [
      { ingredient: { item: 'minecraft:heart_of_the_sea' }, count: 1 },
      { ingredient: { item: 'minecraft:feather' }, count: 2 },
      { ingredient: { item: 'minecraft:phantom_membrane' }, count: 6 },
      { ingredient: { item: 'minecraft:diamond' }, count: 1 },
      { ingredient: { item: 'minecraft:netherite_ingot' }, count: 1 }
    ],
    result: { id: 'minecraft:elytra', count: 1 },
    totalEnergy: 8000000,
    lightningCost: 20,
    lightningTier: 'extreme_high_voltage'
  }).id('kubejs:ae2lt/elytra')

  console.info('[CIR] 鞘翅：闪电装配配方已注册（20 极高压闪电）')
})
