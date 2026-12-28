 ServerEvents.tags('item', event => {
   // Get the #forge:cobblestone tag collection and add Diamond Ore to it
   event.add('c:ingots/plastic', 'pneumaticcraft:plastic')
   event.add('c:ingots/compressed_iron', 'tfmg:cast_iron_ingot')
   event.add('c:storage_blocks/compressed_iron', 'tfmg:cast_iron_block')

   event.add('c:backpack_fibers', 'farmersdelight:canvas')
   event.add('c:backpack_fibers', 'minecraft:leather')
   event.add('c:backpack_fibers', 'tfmg:synthetic_leather')
   event.add('c:steam', 'embers:steam')
   event.add('minecraft:axes', 'silentgear:mattock')
//   // Get the #forge:cobblestone tag collection and remove Mossy Cobblestone from it
//  event.remove('forge:cobblestone', 'minecraft:mossy_cobblestone')

//   // Get #forge:ingots/copper tag and remove all entries from it
//   event.removeAll('forge:ingots/copper')

//   // Required for FTB Quests to check item NBT
//   event.add('itemfilters:check_nbt', 'some_item:that_has_nbt_types')

//   // You can create new tags the same way you add to existing, just give it a name
//   event.add('forge:completely_new_tag', 'minecraft:clay_ball')

//   // It supports adding tags to tags as well. Just prefix the second tag with #
//   event.add('c:stones', '#forge:stone')

//   // Removes all tags from this entry
//   event.removeAllTagsFrom('minecraft:stick')

//   // Add all items from the forge:stone tag to the c:stone tag, unless the id contains diorite
//   const stones = event.get('forge:stone').getObjectIds()
//   const blacklist = Ingredient.of(/.*diorite.*/)
//   stones.forEach(stone => {
//     if (!blacklist.test(stone)) event.add('c:stone', stone)
   })
