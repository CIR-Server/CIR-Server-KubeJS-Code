console.log('Loading KubeJS Code: "new_fluid.js"');
StartupEvents.registry('fluid', event => {
    // 流体注册-西瓜汁
    event.create('melon_juice',"thin").noBucket().noBlock()
    .tint(0xFF3333)
    // 流体注册-苹果酒
    event.create('apple_cider', "thin").noBlock()
    .tint(0xF5CB50)
    // 流体注册-甜浆果汁
    event.create('sweet_berries_juice', "thin").noBlock()
    .tint(0xCE1B4B)
    // 流体注册-紫颂果酒
    event.create('chorus_fruit_wine', "thin").noBlock()
    .tint(0xB533C9)
    // 复用扩充乐事的山羊奶桶。单独注册流体，不生成第二个桶或世界方块。
    const goatMilk = event.create('goat_milk', 'thin').noBucket().noBlock()
        .stillTexture('create:fluid/milk_still')
        .flowingTexture('create:fluid/milk_flow')
        .renderType('solid')
        .tint(0xFFF1CF)
    const DeferredItem = Java.loadClass('net.neoforged.neoforge.registries.DeferredItem')
    goatMilk.createProperties().bucket(DeferredItem.createItem('expandeddelight:goat_milk_bucket'))
    // 末地乐事：奶茶使用机械动力的不透明牛奶材质，保留饮品的流动性
    event.create('chorus_fruit_milk_tea', "thin").noBlock()
        .stillTexture('create:fluid/milk_still')
        .flowingTexture('create:fluid/milk_flow')
        .renderType('solid')
        .tint(0xD998FF)
    // 流体注册-紫颂花茶、龙息汽水
    event.create('chorus_flower_tea', "thin").noBlock()
        .tint(0xE494E0)
    event.create('dragon_breath_soda', "thin").noBlock()
        .stillTexture('kubejs:block/dragon_breath_soda_still')
        .flowingTexture('kubejs:block/dragon_breath_soda_flow')
        .tint(0xFFFFFF)
    // 流体注册-苹果汁
    event.create('apple_juice', "thin").noBlock()
    .tint(0xFFDC89)
    // 流体注册-发光浆果汁
    event.create('glow_berry_juice', "thin").noBlock()
    .tint(0xDF8E15)
    // 流体注册-蔓越莓汁
    event.create('cranberry_juice', "thin").noBlock()
    .tint(0xEB2C6C)
    // 扩充乐事与提瓦特乐事的果酱共用黏稠底图，按品种染色。
    const jelly = (name, color) => {
        event.create(name, "thick").noBlock()
            .stillTexture('kubejs:block/berry_jelly_still')
            .flowingTexture('kubejs:block/berry_jelly_flow')
            .tint(color)
    }
    jelly('sweet_berry_jelly', 0xDD273E)
    jelly('glow_berry_jelly', 0xFF9A2C)
    jelly('teyvat_jam', 0xEF4F2D)
    // 提瓦特乐事：苹果酿由已有的苹果酒冰镇制成，使用独立流体。
    // 冰饮底色已写入贴图，白色着色保留浅蓝冰晶。静止和流动贴图分别用于容器与流束。
    const icedDrink = name => {
        event.create('teyvat_' + name, "thin").noBlock()
            .stillTexture('kubejs:block/iced/' + name + '_still')
            .flowingTexture('kubejs:block/iced/' + name + '_flow')
            .tint(0xFFFFFF)
    }
    icedDrink('iced_wolfhook_juice')
    icedDrink('berry_mint_drink')
    icedDrink('sparkling_valberry_juice')
    icedDrink('apple_cider')
    icedDrink('holiday_fruit_brew')
    event.create('teyvat_large_bowl_of_tea', "thin").noBlock().tint(0xDFDC67)
    event.create('teyvat_chenyu_tea_brew', "thin").noBlock().tint(0xADCD61)
    // 流体注册-花生酱
    event.create('peanut_butter', "thick").noBlock()
        .stillTexture('kubejs:block/peanut_butter_still')
        .flowingTexture('kubejs:block/peanut_butter_flow')
        .renderType('solid')
        .tint(0xFFFFFF)
    // 流体注册-神秘液体
    event.create('mysterious_liquid', "thick").noBlock()
    .tint(0x4F4F4F)
    // 流体注册-强化液体
    event.create('reinforce_liquid', "thick").noBlock()
    .tint(0xFF44ED)
    })
