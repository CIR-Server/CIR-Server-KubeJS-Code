// priority: 0

// Create processing recipes.
// Sections are sorted by recipe type. Ingredients, outputs and settings are preserved.
ServerEvents.recipes(event => {
  const create = event.recipes.create;

  // 沿用原流体 ID，已储存的茶可供碗和茶杯共用。默认每份 250 mB。
  const teaFluid = 'kubejs:teyvat_large_bowl_of_tea';
  const foodContainers = [
    { item: 'kubejs:cup_of_tea', container: 'kubejs:tea_cup', fluid: teaFluid },
    { item: 'ends_delight:chorus_fruit_milk_tea', container: 'minecraft:glass_bottle' },
    { item: 'ends_delight:bubble_tea', container: 'kubejs:bubble_tea_cup', fluid: 'kubejs:chorus_fruit_milk_tea' },
    { item: 'ends_delight:chorus_flower_tea', container: 'minecraft:glass_bottle' },
    { item: 'ends_delight:dragon_breath_soda', container: 'minecraft:glass_bottle' },
    { item: 'expandeddelight:goat_milk_bottle', container: 'minecraft:glass_bottle', fluid: 'kubejs:goat_milk' },
    { item: 'expandeddelight:goat_milk_bucket', container: 'minecraft:bucket', fluid: 'kubejs:goat_milk', amount: 1000 },
    { item: 'expandeddelight:sweet_berry_jelly', container: 'expandeddelight:glass_jar' },
    { item: 'expandeddelight:glow_berry_jelly', container: 'expandeddelight:glass_jar' },
    { item: 'expandeddelight:peanut_butter', container: 'minecraft:bowl' }
  ];
  // 提瓦特乐事 1.2.1 的 c:drinks（圣水除外）以及果酱。
  const teyvatFoods = [
    { name: 'iced_wolfhook_juice', iced: true, items: ['teyvatdelight:wolfhook', 'teyvatdelight:wolfhook'] },
    { name: 'berry_mint_drink', iced: true, items: ['teyvatdelight:raspberry', 'teyvatdelight:mint'] },
    { name: 'sparkling_valberry_juice', iced: true, items: ['teyvatdelight:valberry', 'teyvatdelight:valberry'] },
    { name: 'apple_cider', iced: true, baseFluid: 'kubejs:apple_cider', items: [] },
    { name: 'holiday_fruit_brew', iced: true, items: ['teyvatdelight:wolfhook', 'teyvatdelight:sunsettia', 'minecraft:sugar'] },
    { name: 'large_bowl_of_tea', container: 'minecraft:bowl', amount: 500, water: 500, items: ['teyvatdelight:chenyu_tea'] },
    { name: 'chenyu_tea_brew', container: 'kubejs:tea_cup', water: 500, items: ['teyvatdelight:chenyu_tea', 'teyvatdelight:chenyu_tea'] },
    // 提瓦特水果同时也是普通水果，先匹配限制更严的标签。
    { name: 'jam', items: [
      Ingredient.of('#teyvatdelight:teyvat_fruits'), Ingredient.of('#teyvatdelight:teyvat_fruits'),
      Ingredient.of('#c:foods/fruit'), Ingredient.of('#c:foods/fruit'), Ingredient.of('#c:foods/sugar')
    ] }
  ];
  teyvatFoods.forEach(food => {
    foodContainers.push({
      name: 'teyvat_' + food.name,
      item: 'teyvatdelight:' + food.name,
      container: food.container || 'minecraft:glass_bottle',
      amount: food.amount
    });
  });
  foodContainers.forEach(food => {
    food.name = food.name || food.item.split(':')[1];
    food.fluid = food.fluid || 'kubejs:' + food.name;
  });

  // ============================================================
  // create:compacting
  // ============================================================

  // Source: RIKJS-neoforge-CreateRecipes.js
  create.compacting(
    [
      Item.of('minecraft:coal', 4),
      CreateItem.of('minecraft:coal', 0.5)
    ],
    [
      Item.of('minecraft:charcoal', 4),
      Fluid.of('minecraft:lava', 100)
    ]
  ).superheated();

  create.compacting(
    [Item.of('minecraft:netherite_ingot', 1),
      CreateItem.of('minecraft:netherite_ingot', 0.125)],
    [
      Item.of('minecraft:netherite_scrap', 4),
      Item.of('minecraft:gold_ingot', 4),
      Fluid.of('minecraft:lava', 500)
    ]
  ).heated();

  create.compacting(
    Item.of('kubejs:powered_milk_bar', 1),
    [
      'minecraft:sugar',
      'minecraft:sugar',
      'minecraft:paper',
      Fluid.of('minecraft:milk', 1000)
    ]
  ).heated();

  create
    .compacting(
    Item.of("kubejs:random_block", 8),
    [
      Fluid.lava(),
      Item.of("kubejs:raw_random_block", 8),
      Item.of("minecraft:diamond",2)
  ])
    .heated();

  create.compacting(
    Item.of('kubejs:raw_humanmade_diamond', 1),
    [
      Item.of('minecraft:coal_block', 8),
      Fluid.of('minecraft:lava', 1000)
    ]
  ).heated();

  create.compacting(
    [CreateItem.of('kubejs:raw_reinforced_deepslate', 0.25),
      CreateItem.of('minecraft:deepslate', 0.75)
    ],
    [
      Item.of('minecraft:chiseled_deepslate', 4),
      Item.of('minecraft:diamond', 4),
      Item.of('create:powdered_obsidian', 4),
      Fluid.of('minecraft:lava', 1000)
    ]
  ).superheated();

  create.compacting(
    [

      CreateItem.of('kubejs:manmade_budding_amethyst', 0.25),

      CreateItem.of(Item.of('minecraft:amethyst_block',4), 0.75)
    ],
    [
      Item.of('minecraft:amethyst_block', 8),
      Item.of('minecraft:diamond', 8),
      Item.of('minecraft:calcite',8),
      Fluid.of('minecraft:lava', 1000)
    ]
  ).superheated();

  create.compacting(
    Item.of('waystones:dormant_shard', 1),
    [
      'waystones:attuned_shard',
      Fluid.of('minecraft:lava', 100)
    ]
  ).superheated();

  // 回响碎片：幽匿系材料超热压缩
  // 深暗之域产物 -> 回响碎片（50%）/ 灵魂粉尘（50%）
  create.compacting(
    [
      CreateItem.of(Item.of('minecraft:echo_shard', 2), 0.5),
      CreateItem.of(Item.of('deeperdarker:soul_dust', 2), 0.5)
    ],
    [
      Item.of('deeperdarker:sculk_stone', 4),
      Item.of('minecraft:sculk', 8),
      Item.of('minecraft:amethyst_shard', 4),
      Fluid.of('create_dragons_plus:dragon_breath', 100)
    ]
  ).superheated();

  // 神化珍宝材料：逐级压缩升级
  // 8 个次一级材料 + 钻石 + 液态经验（500/750/1000mb）-> 1 个高一级材料，另有 25% 额外产出
  create.compacting(
    [
      Item.of('apotheosis:luminous_crystal_shard', 1),
      CreateItem.of(Item.of('apotheosis:luminous_crystal_shard', 1), 0.25)
    ],
    [
      Item.of('apotheosis:timeworn_fabric', 6),
      Item.of('minecraft:diamond', 1),
      Fluid.of('create_enchantment_industry:experience', 500)
    ]
  ).heated();

  create.compacting(
    [
      Item.of('apotheosis:arcane_sands', 1),
      CreateItem.of(Item.of('apotheosis:arcane_sands', 1), 0.25)
    ],
    [
      Item.of('apotheosis:luminous_crystal_shard', 6),
      Item.of('minecraft:diamond', 1),
      Fluid.of('create_enchantment_industry:experience', 750)
    ]
  ).heated();

  // 升到神话级：额外消耗 1 个钻石
  create.compacting(
    [
      Item.of('apotheosis:godforged_pearl', 1),
      CreateItem.of(Item.of('apotheosis:godforged_pearl', 1), 0.25)
    ],
    [
      Item.of('apotheosis:arcane_sands', 6),
      Item.of('minecraft:diamond', 2),
      Fluid.of('create_enchantment_industry:experience', 1000)
    ]
  ).heated();

  // ============================================================
  // create:crushing
  // ============================================================

  // Source: RIKJS-neoforge-CreateRecipes.js
  create.crushing(
    [
      Item.of('minecraft:coal', 2),
      CreateItem.of('minecraft:coal', 0.75),
      Item.of('create:experience_nugget', 1)
    ],
    'deeperdarker:gloomslate_coal_ore'
  ).processingTime(250);

  create.crushing(
    [
      Item.of('create:crushed_raw_copper', 2),
      CreateItem.of('create:crushed_raw_copper', 0.75),
      Item.of('create:experience_nugget', 1)
    ],
    'deeperdarker:gloomslate_copper_ore'
  ).processingTime(250);

  create.crushing(
    [
      Item.of('minecraft:diamond', 2),
      CreateItem.of('minecraft:diamond', 0.75),
      Item.of('create:experience_nugget', 1)
    ],
    'deeperdarker:gloomslate_diamond_ore'
  ).processingTime(450);

  create.crushing(
    [
      Item.of('minecraft:emerald', 2),
      CreateItem.of('minecraft:emerald', 0.75),
      Item.of('create:experience_nugget', 1)
    ],
    'deeperdarker:gloomslate_emerald_ore'
  ).processingTime(450);

  create.crushing(
    [
      Item.of('create:crushed_raw_gold', 2),
      CreateItem.of('create:crushed_raw_gold', 0.75),
      Item.of('create:experience_nugget', 1)
    ],
    'deeperdarker:gloomslate_gold_ore'
  ).processingTime(350);

  create.crushing(
    [
      Item.of('create:crushed_raw_iron', 2),
      CreateItem.of('create:crushed_raw_iron', 0.75),
      Item.of('create:experience_nugget', 1)
    ],
    'deeperdarker:gloomslate_iron_ore'
  ).processingTime(350);

  create.crushing(
    [
      Item.of('minecraft:lapis_lazuli', 9),
      CreateItem.of('minecraft:lapis_lazuli', 0.5),
      Item.of('create:experience_nugget', 1)
    ],
    'deeperdarker:gloomslate_lapis_ore'
  ).processingTime(250);

  create.crushing(
    [
      Item.of('minecraft:redstone', 9),
      CreateItem.of('minecraft:redstone', 0.75),
      Item.of('create:experience_nugget', 1)
    ],
    'deeperdarker:gloomslate_redstone_ore'
  ).processingTime(250);

  create.crushing(
    [
      CreateItem.of('createoreexcavation:raw_redstone', 0.5),
      CreateItem.of('create:experience_nugget', 0.5)
    ],
    'regions_unexplored:raw_redstone_block'
  ).processingTime(250);

  create.crushing(
    [
      Item.of('minecraft:coal', 2),
      CreateItem.of('minecraft:coal', 0.75),
      Item.of('create:experience_nugget', 1),
      CreateItem.of('deeperdarker:cobbled_sculk_stone', 0.125)
    ],
    'deeperdarker:sculk_stone_coal_ore'
  ).processingTime(250);

  create.crushing(
    [
      Item.of('create:crushed_raw_copper', 2),
      CreateItem.of('create:crushed_raw_copper', 0.75),
      Item.of('create:experience_nugget', 1),
      CreateItem.of('deeperdarker:cobbled_sculk_stone', 0.125)
    ],
    'deeperdarker:sculk_stone_copper_ore'
  ).processingTime(250);

  create.crushing(
    [
      Item.of('minecraft:diamond', 2),
      CreateItem.of('minecraft:diamond', 0.75),
      Item.of('create:experience_nugget', 1),
      CreateItem.of('deeperdarker:cobbled_sculk_stone', 0.125)
    ],
    'deeperdarker:sculk_stone_diamond_ore'
  ).processingTime(450);

  create.crushing(
    [
      Item.of('minecraft:emerald', 2),
      CreateItem.of('minecraft:emerald', 0.75),
      Item.of('create:experience_nugget', 1),
      CreateItem.of('deeperdarker:cobbled_sculk_stone', 0.125)
    ],
    'deeperdarker:sculk_stone_emerald_ore'
  ).processingTime(450);

  create.crushing(
    [
      Item.of('create:crushed_raw_gold', 2),
      CreateItem.of('create:crushed_raw_gold', 0.75),
      Item.of('create:experience_nugget', 1),
      CreateItem.of('deeperdarker:cobbled_sculk_stone', 0.125)
    ],
    'deeperdarker:sculk_stone_gold_ore'
  ).processingTime(350);

  create.crushing(
    [
      Item.of('create:crushed_raw_iron', 2),
      CreateItem.of('create:crushed_raw_iron', 0.75),
      Item.of('create:experience_nugget', 1),
      CreateItem.of('deeperdarker:cobbled_sculk_stone', 0.125)
    ],
    'deeperdarker:sculk_stone_iron_ore'
  ).processingTime(350);

  create.crushing(
    [
      Item.of('minecraft:lapis_lazuli', 9),
      CreateItem.of('minecraft:lapis_lazuli', 0.5),
      Item.of('create:experience_nugget', 1),
      CreateItem.of('deeperdarker:cobbled_sculk_stone', 0.125)
    ],
    'deeperdarker:sculk_stone_lapis_ore'
  ).processingTime(250);

  create.crushing(
    [
      Item.of('minecraft:redstone', 9),
      CreateItem.of('minecraft:redstone', 0.75),
      Item.of('create:experience_nugget', 1),
      CreateItem.of('deeperdarker:cobbled_sculk_stone', 0.125)
    ],
    'deeperdarker:sculk_stone_redstone_ore'
  ).processingTime(250);

  // ============================================================
  // create:cutting
  // ============================================================

  // Source: RIKJS-neoforge-CreateRecipes.js
  create.cutting(
    Item.of('deeperdarker:stripped_echo_log', 1),
    'deeperdarker:echo_log'
  ).processingTime(50);

  create.cutting(
    Item.of('deeperdarker:stripped_echo_wood', 1),
    'deeperdarker:echo_wood'
  ).processingTime(50);

  create.cutting(
    [
      Item.of('deeperdarker:echo_planks', 6),
      CreateItem.of('minecraft:stick', 0.25)
    ],
    'deeperdarker:stripped_echo_log'
  ).processingTime(50);

  create.cutting(
    [
      Item.of('deeperdarker:echo_planks', 6),
      CreateItem.of('minecraft:stick', 0.25)
    ],
    'deeperdarker:stripped_echo_wood'
  ).processingTime(50);

  // ============================================================
  // create:emptying
  // ============================================================

  // Source: RIKJS-neoforge-CreateRecipes.js
  create.emptying(
    [
      Item.of('minecraft:glass_bottle', 1),
      Fluid.of('kubejs:apple_cider', 250)
    ],
    'farmersdelight:apple_cider'
  );

  create.emptying(
    [
      Item.of('minecraft:glass_bottle', 1),
      Fluid.of('kubejs:apple_cider', 250)
    ],
    'farmersdelight:apple_cider'
  );

  create.emptying(
    [
      Item.of('minecraft:glass_bottle', 1),
      Fluid.of('kubejs:chorus_fruit_wine', 250)
    ],
    'ends_delight:chorus_fruit_wine'
  );

  foodContainers.forEach(food => {
    create.emptying([Item.of(food.container, 1), Fluid.of(food.fluid, food.amount || 250)], food.item)
      .id('kubejs:emptying/' + food.name);
  });

  create.emptying(
    [
      Item.of('minecraft:glass_bottle', 1),
      Fluid.of('kubejs:cranberry_juice', 250)
    ],
    'expandeddelight:cranberry_juice'
  );

  create.emptying(
    [
      Item.of('minecraft:glass_bottle', 1),
      Fluid.of('kubejs:glow_berry_juice', 250)
    ],
    'expandeddelight:glow_berry_juice'
  );

  create.emptying(
    [
      Item.of('minecraft:glass_bottle', 1),
      Fluid.of('create:chocolate', 250)
    ],
    'farmersdelight:hot_cocoa'
  );

  create.emptying(
    [
      Item.of('minecraft:glass_bottle', 1),
      Fluid.of('supplementaries:lumisene', 250)
    ],
    'supplementaries:lumisene_bottle'
  );

  create.emptying(
    [
      Item.of('minecraft:glass_bottle', 1),
      Fluid.of('kubejs:melon_juice', 250)
    ],
    'farmersdelight:melon_juice'
  );

  create.emptying(
    [
      Item.of('minecraft:bucket', 1),
      Fluid.of('kubejs:melon_juice', 1000)
    ],
    'kubejs:melon_juice_bucket'
  );

  create.emptying(
    [
      Item.of('minecraft:glass_bottle', 1),
      Fluid.of('kubejs:sweet_berries_juice', 250)
    ],
    'expandeddelight:sweet_berry_juice'
  );

  // ============================================================
  // create:filling
  // ============================================================

  // Source: RIKJS-neoforge-CreateRecipes.js
  create.filling(
    Item.of('farmersdelight:apple_cider', 1),
    [
      'minecraft:glass_bottle',
      Fluid.of('kubejs:apple_cider', 250)
    ]
  );

  create.filling(
    Item.of('expandeddelight:apple_juice', 1),
    [
      'minecraft:glass_bottle',
      Fluid.of('kubejs:apple_juice', 250)
    ]
  );

  create.filling(
    Item.of('ends_delight:chorus_fruit_wine', 1),
    [
      'minecraft:glass_bottle',
      Fluid.of('kubejs:chorus_fruit_wine', 250)
    ]
  );

  foodContainers.forEach(food => {
    create.filling(Item.of(food.item, 1), [food.container, Fluid.of(food.fluid, food.amount || 250)])
      .id('kubejs:filling/' + food.name);
  });

  create.filling('expandeddelight:peanut_butter_sandwich', [
    'minecraft:bread',
    Fluid.of('kubejs:peanut_butter', 250)
  ]).id('kubejs:filling/peanut_butter_sandwich');

  create.filling(
    Item.of('expandeddelight:cranberry_juice', 1),
    [
      'minecraft:glass_bottle',
      Fluid.of('kubejs:cranberry_juice', 250)
    ]
  );

  create.filling(
    Item.of('expandeddelight:glow_berry_juice', 1),
    [
      'minecraft:glass_bottle',
      Fluid.of('kubejs:glow_berry_juice', 250)
    ]
  );

  create.filling(
    Item.of('farmersdelight:hot_cocoa', 1),
    [
      'minecraft:glass_bottle',
      Fluid.of('create:chocolate', 250)
    ]
  );

  create.filling(
    Item.of('supplementaries:lumisene_bottle', 1),
    [
      'minecraft:glass_bottle',
      Fluid.of('supplementaries:lumisene', 250)
    ]
  );

  create.filling(
    Item.of('farmersdelight:melon_juice', 1),
    [
      'minecraft:glass_bottle',
      Fluid.of('kubejs:melon_juice', 250)
    ]
  );

  create.filling(
    Item.of('kubejs:melon_juice_bucket', 1),
    [
      'minecraft:bucket',
      Fluid.of('kubejs:melon_juice', 1000)
    ]
  );

  create.filling(
    Item.of('expandeddelight:sweet_berry_juice', 1),
    [
      'minecraft:glass_bottle',
      Fluid.of('kubejs:sweet_berries_juice', 250)
    ]
  );

  create.filling(
    'kubejs:reinforced_redstone_dust',
    [
      'minecraft:redstone',
      Fluid.of('kubejs:reinforce_liquid', 100),
    ]
  );

  create.filling(
    'kubejs:degeneration_gem',
    [
      'kubejs:redstone_reinforce_gem',
      Fluid.of('kubejs:mysterious_liquid', 100),
    ]
  );

  // ============================================================
  // create:milling
  // ============================================================

  // Source: RIKJS-neoforge-CreateRecipes.js
  create.milling(
    [
      Item.of('kubejs:ancient_debris_dust', 1),
      CreateItem.of('kubejs:ancient_debris_dust', 0.25)
    ],
    'minecraft:ancient_debris'
  ).processingTime(50);

  create.milling(
    [
      Item.of('create:cinder_flour', 1),
      CreateItem.of('create:cinder_flour', 0.25)
    ],
    'minecraft:nether_brick'
  ).processingTime(50);

  create.milling(
    [
      Item.of('expandeddelight:salt',2),
      CreateItem.of('expandeddelight:salt',0.25)
    ],
    'expandeddelight:salt_rock'
  ).processingTime(100);

  create.milling(
    [
      Item.of('kubejs:eternal_certus_dust', 2)
    ],
    'kubejs:eternal_certus_gem'
  ).processingTime(100);

  create.milling([Item.of('ae2:certus_quartz_dust', 1)], Ingredient.of('#c:gems/certus_quartz')).processingTime(100);

  create.milling([Item.of('ae2:fluix_dust', 1)], Ingredient.of('#c:gems/fluix')).processingTime(100);

  create.milling([Item.of('ae2:sky_dust', 1)], 'ae2:sky_stone_block').processingTime(100);

  create.milling([Item.of('ae2:ender_dust', 1)], 'minecraft:ender_pearl').processingTime(100);

  create.milling([Item.of('extendedae:entro_dust', 1)], Ingredient.of('#c:gems/entro')).processingTime(100);

  create.milling([Item.of('advanced_ae:quantum_infused_dust', 1)], 'advanced_ae:shattered_singularity').processingTime(100);

  create.milling([Item.of('appflux:diamond_dust', 1)], Ingredient.of('#c:gems/diamond')).processingTime(100);

  create.milling([Item.of('appflux:emerald_dust', 1)], Ingredient.of('#c:gems/emerald')).processingTime(100);

  create.milling([Item.of('appgen:copper_dust', 1)], 'minecraft:copper_ingot').processingTime(100);

  create.milling([Item.of('appgen:gold_dust', 1)], 'minecraft:gold_ingot').processingTime(100);

  create.milling([Item.of('appgen:ember_dust', 1)], 'appgen:ember_crystal').processingTime(100);

  create.milling([Item.of('appgen:netherite_dust', 1)], 'minecraft:netherite_ingot').processingTime(100);

  create.milling([Item.of('extendedae_plus:lattra_dust', 1)], 'extendedae_plus:lattra_crystal').processingTime(100);

  // [CIR 2026-12-06] AE2LT：过载水晶磨成过载水晶粉
  // 原来只有压印器（ae2lt:inscriber → overload_crystal_dust），没有 Create 研磨路径
  create.milling([Item.of('ae2lt:overload_crystal_dust', 1)], Ingredient.of('#c:gems/overload_crystal')).processingTime(100);


  // [CIR 2026-11-22] NEO ECO AE：金属锭磨成对应粉末
  create.milling([Item.of('neoecoae:aluminum_dust', 1)], 'neoecoae:aluminum_ingot').processingTime(100);
  create.milling([Item.of('neoecoae:tungsten_dust', 1)], 'neoecoae:tungsten_ingot').processingTime(100);
  create.milling([Item.of('neoecoae:aluminum_alloy_dust', 1)], 'neoecoae:aluminum_alloy_ingot').processingTime(100);
  create.milling([Item.of('neoecoae:black_tungsten_alloy_dust', 1)], 'neoecoae:black_tungsten_alloy_ingot').processingTime(100);

  // [CIR 2026-12-06] NEO ECO AE：盈能水晶 / 盈能福鲁伊克斯水晶磨成对应粉末
  // 原来只有压印器（ae2:inscriber -> *_crystal_dust），没有 Create 研磨路径
  create.milling([Item.of('neoecoae:energized_crystal_dust', 1)], Ingredient.of('#c:gems/energized_crystal')).processingTime(100);
  create.milling([Item.of('neoecoae:energized_fluix_crystal_dust', 1)], Ingredient.of('#c:gems/energized_fluix_crystal')).processingTime(100);
  // 铁粉同理：此前只有压印器配方
  create.milling([Item.of('neoecoae:iron_dust', 1)], Ingredient.of('#c:ingots/iron')).processingTime(100);


  // ============================================================
  // create:mixing
  // ============================================================

  // Source: RIKJS-neoforge-CreateRecipes.js
  create.mixing(
    [
      Fluid.of('kubejs:mysterious_liquid', 500)
    ],
    [
      Fluid.of('createaddition:bioethanol',1000),
      Item.of('kubejs:reinforced_redstone_dust',2),
      Item.of('kubejs:ancient_debris_dust',2),
      Item.of('minecraft:coal',4)
    ]
  ).superheated();

  create.mixing(
    [
      CreateItem.of('create:asurine',0.8),
      CreateItem.of('create:zinc_ore', 0.1),
      CreateItem.of('create:deepslate_zinc_ore', 0.1)
    ],
    [
      'create:zinc_ingot',
      'minecraft:netherrack',
      Ingredient.of("#c:cobblestones"),
      Fluid.of('minecraft:water', 100)
    ]
  ).heated();

  create.mixing(
    [
      CreateItem.of('create:ochrum', 0.8),
      CreateItem.of('minecraft:gold_ore', 0.1),
      CreateItem.of('minecraft:deepslate_gold_ore', 0.1)
    ],
    [
      'minecraft:gold_ingot',
      'minecraft:netherrack',
      Ingredient.of("#c:cobblestones"),
      Fluid.of('minecraft:water', 100)
    ]
  ).heated();

  create.mixing(
    [
      CreateItem.of('create:crimsite', 0.8),
      CreateItem.of('minecraft:iron_ore', 0.1),
      CreateItem.of('minecraft:deepslate_iron_ore', 0.1)
    ],
    [
      'minecraft:iron_ingot',
      'minecraft:netherrack',
      Ingredient.of("#c:cobblestones"),
      Fluid.of('minecraft:water', 100)
    ]
  ).heated();

  create.mixing(
    Item.of('minecraft:calcite', 4),
    [

      Item.of('create:limestone', 4),
      Fluid.of('minecraft:lava', 200)
    ]
  )
    .heated()
    .id('kubejs:mixing/calcite');

  create.mixing(
    'minecraft:enchanted_golden_apple',
    [

      Item.of('minecraft:gold_block', 8),
      'minecraft:apple'
    ]
  )
    .heated()
    .id('kubejs:mixing/enchanted_golden_apple_gold');

  create.mixing(
    'minecraft:enchanted_golden_apple',
    [

      Item.of('create_enchantment_industry:super_experience_block', 8),
      'minecraft:golden_apple',
      Fluid.of('create_enchantment_industry:experience', 400)
    ]
  )
    .heated()
    .id('kubejs:mixing/enchanted_golden_apple_xp');

  create.mixing(
    Fluid.of('create_confectionery:ruby_chocolate', 250),
    [
      Item.of('minecraft:sugar'),

      Fluid.of('create_dragons_plus:dragon_breath', 250),
      Item.of('minecraft:cocoa_beans'),
      Fluid.of('minecraft:milk', 250)
    ]
  )
    .heated()
    .id('kubejs:mixing/ruby_chocolate');

  create.mixing(
    [

      Item.of('kubejs:stella_redstone_dust', 8),

      CreateItem.of(Item.of('kubejs:stella_redstone_dust', 4), 0.25),
      CreateItem.of(Item.of('kubejs:stella_redstone_dust', 2), 0.25)
    ],
    [

      Item.of('minecraft:redstone', 8),
      'kubejs:stella_quantum_gem'
    ]
  )
    .heated()
    .id('kubejs:mixing/stella_redstone_dust');

  create.mixing(
    Fluid.of('kubejs:apple_cider', 250),
    [
      'minecraft:apple',
      'minecraft:apple',
      'minecraft:sugar'
    ]
  ).heated();

  create.mixing(
    Fluid.of('kubejs:apple_juice', 250),
    [
      'minecraft:apple',
      'minecraft:apple',
      'minecraft:apple',
      'minecraft:sugar'
    ]
  );

  create.mixing(
    Fluid.of('kubejs:cranberry_juice', 250),
    [
      'expandeddelight:cranberries',
      'expandeddelight:cranberries',
      'minecraft:sugar'
    ]
  );

  create.mixing(
    Fluid.of('kubejs:chorus_fruit_wine', 250),
    [
      'minecraft:chorus_fruit',
      'minecraft:chorus_fruit',
      'minecraft:chorus_fruit',
      'minecraft:sugar'
    ]
  );

  // 末地乐事：整颗紫颂果和紫颂果粒任选其一。
  create.mixing(Fluid.of('kubejs:chorus_fruit_milk_tea', 250), [
    Ingredient.of(['minecraft:chorus_fruit', 'ends_delight:chorus_fruit_grain']),
    Fluid.of('minecraft:milk', 250)
  ]).id('kubejs:mixing/chorus_fruit_milk_tea');

  create.mixing(Fluid.of('kubejs:chorus_flower_tea', 250), [
    'ends_delight:dried_chorus_flower',
    'minecraft:ghast_tear',
    Fluid.of('minecraft:water', 250)
  ]).id('kubejs:mixing/chorus_flower_tea');

  create.mixing(Fluid.of('kubejs:dragon_breath_soda', 250), [
    'minecraft:sugar',
    Fluid.of('create_dragons_plus:dragon_breath', 250),
    Fluid.of('minecraft:water', 250)
  ]).id('kubejs:mixing/dragon_breath_soda');

  create.mixing(Fluid.of('kubejs:peanut_butter', 250), [
    Ingredient.of('#c:crops/peanut'),
    Ingredient.of('#c:crops/peanut'),
    Fluid.of('minecraft:milk', 250)
  ]).heated().id('kubejs:mixing/peanut_butter');

  // 扩充乐事：果汁加糖熬成果酱，避免与浆果榨汁的配方冲突。
  create.mixing(Fluid.of('kubejs:sweet_berry_jelly', 250), [
    Fluid.of('kubejs:sweet_berries_juice', 250),
    'minecraft:sugar'
  ]).heated().id('kubejs:mixing/sweet_berry_jelly');

  create.mixing(Fluid.of('kubejs:glow_berry_jelly', 250), [
    Fluid.of('kubejs:glow_berry_juice', 250),
    'minecraft:sugar'
  ]).heated().id('kubejs:mixing/glow_berry_jelly');

  // 苹果酿用苹果酒加冰，其他冰饮和茶以水为底，果酱直接熬制。
  teyvatFoods.forEach(food => {
    const name = 'teyvat_' + food.name;
    const inputs = food.items.slice();
    if (food.name !== 'jam') inputs.push(Fluid.of(food.baseFluid || 'minecraft:water', food.water || 250));
    if (food.iced) inputs.push('minecraft:ice');
    const recipe = create.mixing(Fluid.of('kubejs:' + name, food.amount || 250), inputs);
    if (!food.iced) recipe.heated();
    recipe.id('kubejs:mixing/' + name);
  });

  // 建造工茶饮：仅使用茶和奶两种流体，沿用 Create 原配方的奶标签和加热要求。
  event.custom({
    type: 'create:mixing',
    heat_requirement: 'heated',
    ingredients: [
      { type: 'neoforge:single', fluid: teaFluid, amount: 250 },
      { type: 'neoforge:tag', tag: 'c:milk', amount: 250 }
    ],
    results: [{ id: 'create:tea', amount: 500 }]
  }).id('kubejs:mixing/builders_tea_from_tea');

  create.mixing(
    Fluid.of('kubejs:glow_berry_juice', 250),
    [
      'minecraft:glow_berries',
      'minecraft:glow_berries',
      'minecraft:sugar'
    ]
  );

  create.mixing(
    Fluid.of('kubejs:melon_juice', 250),
    [
      'minecraft:melon_slice',
      'minecraft:melon_slice',
      'minecraft:melon_slice',
      'minecraft:sugar'
    ]
  );

  create.mixing(
    Fluid.of('kubejs:reinforce_liquid', 250),
    [
      Fluid.lava(200),
      'kubejs:redstone_reinforce_gem'
    ]
  ).superheated();

  create.mixing(Item.of("kubejs:raw_random_block",4), [
    Fluid.of("create_enchantment_industry:experience",100 * 1),
    Item.of("create:framed_glass", 16),
    Item.of("minecraft:gold_ingot",16)
  ])
    .heated();

  create.mixing(
    Fluid.of('kubejs:sweet_berries_juice', 250),
    [
      'minecraft:sweet_berries',
      'minecraft:sweet_berries',
      'minecraft:sweet_berries',
      'minecraft:sugar'
    ]
  ).heated();

  create.mixing(
    [
      CreateItem.of('create:veridium', 0.8),
      CreateItem.of('minecraft:copper_ore', 0.1),
      CreateItem.of('minecraft:deepslate_copper_ore', 0.1)
    ],
    [
      'minecraft:copper_ingot',
      'minecraft:netherrack',
      Ingredient.of("#c:cobblestones"),
      Fluid.of('minecraft:water', 100)
    ]
  ).heated();

  create.mixing(
    Fluid.of('minecraft:water', 1000),
    'minecraft:ice'
  ).heated();

  create.mixing(
    Fluid.of('createaddition:bioethanol', 250),
    [
      'minecraft:sugar',
      'create:cinder_flour',
      'createaddition:biomass',
      'createaddition:biomass'
    ]
  );

  create.mixing(
    Item.of('waystones:warp_dust', 4),
    [
      'minecraft:ender_pearl',
      'create:brass_ingot',
      'minecraft:amethyst_shard',
      'kubejs:eternal_certus_dust'
    ]
  ).heated();

  create.mixing(
    [
      Item.of('minecraft:netherrack', 4),
      CreateItem.of('minecraft:netherrack', 0.5)
    ],
    [
      Item.of('create:cinder_flour', 4),
      Ingredient.of('#c:cobblestones',4),
      Fluid.of('minecraft:lava', 200)
    ]
  );

  create.mixing(
    [

      Item.of('minecraft:sponge', 2),

      CreateItem.of('minecraft:sponge', 0.25)
    ],
    [
      Item.of('minecraft:coal_block', 2),
      Ingredient.of('#c:dead_coral_blocks',2),
      Item.of('create:limestone',4),
      Fluid.of('minecraft:lava', 400)
    ]
  ).heated();


  // ============================================================
  // CIR_APOTHEOSIS_GEM_CRUSHING - 宝石粉碎（3 条配方）
  // ============================================================
  // 按宝石的 min_purity 过滤：最低不是碎裂的不进碎裂/开裂配方。
  //   碎裂 cracked（13 个 core 宝石）：75% 宝石粉，25% 灰烬
  //   开裂 chipped（13 个 core 宝石）：固定 1 + 50% 再 1 + 50% 再 1
  //   有瑕 flawed（13 core + 8 个最低有瑕的宝石）：固定 2 + 75% 再 1 + 75% 再 1
  //   普通 normal（13 core + 屠法者）：固定 5 + 75% 再 2 + 75% 再 1
  // endersurge（最低无瑕）不参与任何粉碎。
  if (Platform.isLoaded('apotheosis')) {
    create.crushing([
      CreateItem.of('apotheosis:gem_dust', 0.75),
      CreateItem.of('supplementaries:ash', 0.25)
    ], Ingredient.of([
      "apotheosis:gem[apotheosis:gem='apotheosis:core/ballast',apotheosis:purity='cracked']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/brawlers',apotheosis:purity='cracked']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/breach',apotheosis:purity='cracked']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/combatant',apotheosis:purity='cracked']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/guardian',apotheosis:purity='cracked']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/lightning',apotheosis:purity='cracked']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/lunar',apotheosis:purity='cracked']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/samurai',apotheosis:purity='cracked']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/slipstream',apotheosis:purity='cracked']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/solar',apotheosis:purity='cracked']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/splendor',apotheosis:purity='cracked']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/tyrannical',apotheosis:purity='cracked']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/warlord',apotheosis:purity='cracked']"
    ]))
      .processingTime(250)
      .id('kubejs:apotheosis/gem_crushing/cracked');

    create.crushing([
      Item.of('apotheosis:gem_dust', 1),
      CreateItem.of('apotheosis:gem_dust', 0.5),
      CreateItem.of('apotheosis:gem_dust', 0.5)
    ], Ingredient.of([
      "apotheosis:gem[apotheosis:gem='apotheosis:core/ballast',apotheosis:purity='chipped']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/brawlers',apotheosis:purity='chipped']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/breach',apotheosis:purity='chipped']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/combatant',apotheosis:purity='chipped']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/guardian',apotheosis:purity='chipped']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/lightning',apotheosis:purity='chipped']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/lunar',apotheosis:purity='chipped']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/samurai',apotheosis:purity='chipped']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/slipstream',apotheosis:purity='chipped']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/solar',apotheosis:purity='chipped']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/splendor',apotheosis:purity='chipped']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/tyrannical',apotheosis:purity='chipped']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/warlord',apotheosis:purity='chipped']"
    ]))
      .processingTime(250)
      .id('kubejs:apotheosis/gem_crushing/chipped');

    create.crushing([
      Item.of('apotheosis:gem_dust', 2),
      CreateItem.of('apotheosis:gem_dust', 0.75),
      CreateItem.of('apotheosis:gem_dust', 0.75)
    ], Ingredient.of([
      "apotheosis:gem[apotheosis:gem='apotheosis:core/ballast',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/brawlers',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/breach',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/combatant',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/guardian',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/lightning',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/lunar',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/samurai',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/slipstream',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/solar',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/splendor',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/tyrannical',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/warlord',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:overworld/earth',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:overworld/royalty',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:overworld/verdant_ruin',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:the_nether/blood_lord',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:the_nether/inferno',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:the_nether/molten_breach',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:twilight/forest',apotheosis:purity='flawed']",
      "apotheosis:gem[apotheosis:gem='apotheosis:twilight/queen',apotheosis:purity='flawed']"
    ]))
      .processingTime(250)
      .id('kubejs:apotheosis/gem_crushing/flawed');

    // 普通（normal）：13 core + 屠法者
    // 屠法者 min_purity=normal，出不了碎裂/开裂，所以不在前两档列表里，只在这里。
    create.crushing([
      Item.of('apotheosis:gem_dust', 5),
      CreateItem.of(Item.of('apotheosis:gem_dust', 2), 0.75),
      CreateItem.of('apotheosis:gem_dust', 0.75)
    ], Ingredient.of([
      "apotheosis:gem[apotheosis:gem='apotheosis:core/ballast',apotheosis:purity='normal']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/brawlers',apotheosis:purity='normal']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/breach',apotheosis:purity='normal']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/combatant',apotheosis:purity='normal']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/guardian',apotheosis:purity='normal']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/lightning',apotheosis:purity='normal']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/lunar',apotheosis:purity='normal']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/samurai',apotheosis:purity='normal']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/slipstream',apotheosis:purity='normal']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/solar',apotheosis:purity='normal']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/splendor',apotheosis:purity='normal']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/tyrannical',apotheosis:purity='normal']",
      "apotheosis:gem[apotheosis:gem='apotheosis:core/warlord',apotheosis:purity='normal']",
      "apotheosis:gem[apotheosis:gem='apotheosis:the_end/mageslayer',apotheosis:purity='normal']"
    ]))
      .processingTime(250)
      .id('kubejs:apotheosis/gem_crushing/normal');
  }

});
