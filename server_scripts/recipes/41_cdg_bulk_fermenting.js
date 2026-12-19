// priority: 0

ServerEvents.recipes(event => {
  const milk = amount => ({ type: 'neoforge:tag', tag: 'c:milk', amount: amount });

  function ferment(name, ticks, ingredients, results) {
    event.custom({
      type: 'createdieselgenerators:bulk_fermenting',
      heat_requirement: 'heated',
      processing_time: ticks,
      ingredients: ingredients,
      results: results
    }).id('kubejs:bulk_fermenting/' + name);
  }

  // 提瓦特乐事厨锅的两瓶牛奶按每瓶 250 mB 折算。
  ferment('teyvat_cheese', 100, [
    { tag: 'c:mushrooms' },
    milk(500)
  ], [{ id: 'teyvatdelight:cheese' }]);

  // 奶酪轮只接收流体奶。用菌落区分奶酪轮和上面的单份奶酪。
  ferment('cheese_wheel', 400, [
    { tag: 'farmersdelight:mushroom_colonies' },
    milk(1000)
  ], [{ id: 'expandeddelight:cheese_wheel' }]);

  // 山羊奶单独匹配，桶装和瓶装山羊奶需要先分液。
  ferment('goat_cheese_wheel', 400, [
    { tag: 'farmersdelight:mushroom_colonies' },
    { type: 'fluid_stack', fluid: 'kubejs:goat_milk', amount: 1000 }
  ], [{ id: 'expandeddelight:goat_cheese_wheel' }]);
});
