// priority: 0

// Create Addition liquid fuels.
// Sections are sorted by recipe type. Ingredients, outputs and settings are preserved.
ServerEvents.recipes(event => {

  // ============================================================
  // createaddition:liquid_burning
  // ============================================================

  // Source: RIKJS-neoforge-CreateRecipes.js
  event.custom({
    type: 'createaddition:liquid_burning',
    burn_time: 72000,
    ingredients: [
      {
        type: 'fluid_stack',
        fluid: 'kubejs:mysterious_liquid',
        amount: 1000
      }
    ],
    results: [],
    superheated: true
  });

  // 柴油 / 汽油 / 生物柴油：不再覆盖，全部使用 CC&A 原版配方值。
});
