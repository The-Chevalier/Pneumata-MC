// kubejsstudio custom: kubejsstudio:advanced_pressure_tube
ServerEvents.generateData('after_mods', event => {
    event.json(
      'kubejsstudio:recipe/advanced_pressure_tube',
      {
        "type": "kubejs:shaped",
        "result": {"id":"pneumaticcraft:advanced_pressure_tube","count":4},
        "pattern": ["#A#","ABA","#A#"],
        "key": {
          "A": {"item":"create:industrial_iron_block"},
          "B": {"item":"pneumaticcraft:reinforced_pressure_tube"},
          "#": {"tag":"c:rods/steel"}
        },
        "_kubejs_changed_marker": {
          "source": "server_scripts:kubejsstudio/recipes.js",
          "line": 37
        }
      }
    )
})
// kubejsstudio custom: kubejs:pmw/item_casting/kubejs_molten_cast_iron_to_tfmg_cast_iron_nugget
ServerEvents.generateData('after_mods', event => {
    event.json(
      'kubejs:recipe/pmw/item_casting/kubejs_molten_cast_iron_to_tfmg_cast_iron_nugget',
      {
        "type": "productivemetalworks:item_casting",
        "cast": {"item":"productivemetalworks:nugget_cast"},
        "consume_cast": false,
        "fluid": {"fluid":"kubejs:molten_cast_iron","amount":9},
        "result": {"id":"tfmg:cast_iron_nugget","count":1},
        "_kubejs_changed_marker": {"source":"","line":0}
      }
    )
})
// kubejsstudio custom: chemica:vat_machine_recipe/vat_reaction/steam
ServerEvents.generateData('after_mods', event => {
    event.json(
      'chemica:recipe/vat_machine_recipe/vat_reaction/steam',
      {
        "type": "tfmg:vat_machine_recipe",
        "allowedVatTypes": [
          "tfmg:cast_iron_vat",
          "tfmg:steel_vat",
          "tfmg:firebrick_lined_vat"
        ],
        "heat_requirement": "superheated",
        "ingredients": [
          {
            "type": "neoforge:single",
            "amount": 1000,
            "fluid": "minecraft:water"
          }
        ],
        "machines": [],
        "minSize": 1,
        "processingTime": 350,
        "results": [
          {"amount":1000,"id":"embers:steam"}
        ]
      }
    )
})
// kubejsstudio custom: chemica:distillation/air
ServerEvents.generateData('after_mods', event => {
    event.json(
      'chemica:recipe/distillation/air',
      {
        "type": "tfmg:distillation",
        "ingredients": [
          {"type":"neoforge:single","amount":1000,"fluid":"tfmg:air"}
        ],
        "results": [
          {"amount":10,"id":"minecraft:water"},
          {"amount":10,"id":"chemica:helium"},
          {"amount":760,"id":"chemica:nitrogen"},
          {"amount":20,"id":"chemica:argon"},
          {"amount":210,"id":"chemica:oxygen"}
        ]
      }
    )
})
// kubejsstudio custom: sophisticatedbackpacks:backpack
ServerEvents.generateData('after_mods', event => {
    event.json(
      'sophisticatedbackpacks:recipe/backpack',
      {
        "neoforge:conditions": [
          {
            "type": "sophisticatedcore:item_enabled",
            "itemRegistryName": "sophisticatedbackpacks:backpack"
          }
        ],
        "type": "sophisticatedbackpacks:basic_backpack",
        "category": "misc",
        "key": {
          "C": {"tag":"c:chests/wooden"},
          "L": {"tag":"c:backpack_fibers"},
          "S": {"tag":"c:strings"}
        },
        "pattern": ["SLS","SCS","LLL"],
        "result": {"count":1,"id":"sophisticatedbackpacks:backpack"}
      }
    )
})
// kubejsstudio custom: productivemetalworks:melting/gems/diamond
ServerEvents.generateData('after_mods', event => {
    event.json(
      'productivemetalworks:recipe/melting/gems/diamond',
      {
        "type": "productivemetalworks:item_melting",
        "ingredient": {"tag":"c:gems/diamond"},
        "maximum_temperature": 0,
        "minimum_temperature": 1000,
        "result": [{"amount":1000,"id":"productivemetalworks:molten_carbon"}]
      }
    )
})
// kubejsstudio custom: productivemetalworks:melting/diamond_horse_armor
ServerEvents.generateData('after_mods', event => {
    event.json(
      'productivemetalworks:recipe/melting/diamond_horse_armor',
      {
        "type": "productivemetalworks:item_melting",
        "ingredient": {"item":"minecraft:diamond_horse_armor"},
        "maximum_temperature": 0,
        "minimum_temperature": 1000,
        "result": [{"amount":600,"id":"productivemetalworks:molten_carbon"}]
      }
    )
})
// kubejsstudio custom: kubejsstudio:cracking/common_geode
ServerEvents.generateData('after_mods', event => {
    event.json(
      'kubejsstudio:recipe/cracking/common_geode',
      {
        "type": "farmersdelight:cutting",
        "ingredients": [{"item":"kubejs:common_geode"}],
        "tool": [
          {"type":"farmersdelight:item_ability","action":"knife_dig"},
          {"tag":"c:tools/hammer"}
        ],
        "result": [
          {"item":{"count":1,"id":"create:crushed_raw_iron"},"chance":0.5},
          {"item":{"count":1,"id":"create:crushed_raw_copper"},"chance":0.5},
          {"item":{"count":1,"id":"malum:coal_fragment"},"chance":0.5},
          {"item":{"count":1,"id":"minecraft:amethyst_shard"},"chance":0.5}
        ]
      }
    )
})
// kubejsstudio custom: kubejsstudio:pressure_chamber/carbon_sheet_pressure
ServerEvents.generateData('after_mods', event => {
    event.json(
      'kubejsstudio:recipe/pressure_chamber/carbon_sheet_pressure',
      {
        "type": "pneumaticcraft:pressure_chamber",
        "inputs": [{"count":1,"tag":"kubejs:refined_carbon_hunk"}],
        "pressure": 4.9,
        "results": [{"count":1,"id":"chemica:mixing/carbon_fiber_composite_sheet"}]
      }
    )
})
// kubejsstudio custom: productivemetalworks:melting/ores/diamond
ServerEvents.generateData('after_mods', event => {
    event.json(
      'productivemetalworks:recipe/melting/ores/diamond',
      {
        "type": "productivemetalworks:item_melting",
        "ingredient": {"tag":"c:ores/diamond"},
        "maximum_temperature": 0,
        "minimum_temperature": 1000,
        "result": [{"amount":300,"id":"productivemetalworks:molten_carbon"}]
      }
    )
})
// kubejsstudio custom: productivemetalworks:melting/dusts/diamond
ServerEvents.generateData('after_mods', event => {
    event.json(
      'productivemetalworks:recipe/melting/dusts/diamond',
      {
        "neoforge:conditions": [
          {
            "type": "neoforge:not",
            "value": {"type":"neoforge:tag_empty","tag":"c:dusts/diamond"}
          }
        ],
        "type": "productivemetalworks:item_melting",
        "ingredient": {"tag":"c:dusts/diamond"},
        "maximum_temperature": 0,
        "minimum_temperature": 1000,
        "result": [{"amount":100,"id":"productivemetalworks:molten_carbon"}]
      }
    )
})
// kubejsstudio custom: productivemetalworks:melting/storage_blocks/diamond
ServerEvents.generateData('after_mods', event => {
    event.json(
      'productivemetalworks:recipe/melting/storage_blocks/diamond',
      {
        "type": "productivemetalworks:item_melting",
        "ingredient": {"tag":"c:storage_blocks/diamond"},
        "maximum_temperature": 0,
        "minimum_temperature": 1000,
        "result": [{"amount":900,"id":"productivemetalworks:molten_carbon"}]
      }
    )
})
// kubejsstudio custom: kubejsstudio:fluid_pipe_from_iron
ServerEvents.recipes(event => {
    event.shaped(
      Item.of('embers:fluid_pipe', 4),
      ['#A#'],
      { '#': '#c:ingots/iron', 'A': '#c:plates/iron' }
    ).id('kubejsstudio:fluid_pipe_from_iron')
})
// kubejsstudio custom: kubejsstudio:fluid_extractor_from_iron
ServerEvents.recipes(event => {
    event.shaped(
      'embers:fluid_extractor',
      [' # ', 'ABA', ' # '],
      {
        '#': '#c:dusts/redstone',
        'A': 'embers:fluid_pipe',
        'B': '#c:plates/iron'
      }
    ).id('kubejsstudio:fluid_extractor_from_iron')
})
// kubejsstudio custom: tfmg:coking/coal
ServerEvents.generateData('after_mods', event => {
    event.json(
      'tfmg:recipe/coking/coal',
      {
        "type": "tfmg:coking",
        "ingredients": [{"tag":"c:coal"}],
        "processing_time": 1200,
        "results": [
          {"id":"tfmg:coal_coke"},
          {"amount":1,"id":"tfmg:creosote"},
          {"amount":30,"id":"tfmg:carbon_dioxide"}
        ]
      }
    )
})
// kubejsstudio custom: tfmg:industrial_blasting/steel_from_raw_iron
ServerEvents.generateData('after_mods', event => {
    event.json(
      'tfmg:recipe/industrial_blasting/steel_from_raw_iron',
      {
        "type": "tfmg:industrial_blasting",
        "hot_air_usage": 10,
        "ingredients": [{"tag":"c:raw_materials/iron"},{"tag":"tfmg:flux"}],
        "processing_time": 80,
        "results": [
          {"amount":180,"id":"tfmg:molten_steel"},
          {"amount":160,"id":"tfmg:molten_slag"},
          {"amount":200,"id":"tfmg:furnace_gas"}
        ]
      }
    )
})
// kubejsstudio custom: tfmg:industrial_blasting/steel_from_dust
ServerEvents.generateData('after_mods', event => {
    event.json(
      'tfmg:recipe/industrial_blasting/steel_from_dust',
      {
        "neoforge:conditions": [{"type":"tfmg:tag_filled","tag":"c:dusts/iron"}],
        "type": "tfmg:industrial_blasting",
        "hot_air_usage": 10,
        "ingredients": [{"tag":"c:dusts/iron"},{"tag":"tfmg:flux"}],
        "processing_time": 40,
        "results": [
          {"amount":90,"id":"tfmg:molten_steel"},
          {"amount":80,"id":"tfmg:molten_slag"},
          {"amount":20,"id":"tfmg:furnace_gas"}
        ]
      }
    )
})
// kubejsstudio custom: tfmg:industrial_blasting/steel
ServerEvents.generateData('after_mods', event => {
    event.json(
      'tfmg:recipe/industrial_blasting/steel',
      {
        "type": "tfmg:industrial_blasting",
        "hot_air_usage": 10,
        "ingredients": [{"item":"create:crushed_raw_iron"},{"tag":"tfmg:flux"}],
        "processing_time": 40,
        "results": [
          {"amount":90,"id":"tfmg:molten_steel"},
          {"amount":80,"id":"tfmg:molten_slag"},
          {"amount":200,"id":"tfmg:furnace_gas"}
        ]
      }
    )
})
// kubejsstudio custom: kubejsstudio:casting/ingots/steel
ServerEvents.generateData('after_mods', event => {
    event.json(
      'kubejsstudio:recipe/casting/ingots/steel',
      {
        "type": "productivemetalworks:item_casting",
        "cast": {"item":"productivemetalworks:ingot_cast"},
        "consume_cast": false,
        "fluid": {"amount":90,"tag":"c:molten_steel"},
        "result": {"count":1,"id":"tfmg:steel_ingot"}
      }
    )
})
// kubejsstudio custom: kubejsstudio:casting/ingots/nickel
ServerEvents.generateData('after_mods', event => {
    event.json(
      'kubejsstudio:recipe/casting/ingots/nickel',
      {
        "type": "productivemetalworks:item_casting",
        "cast": {"item":"productivemetalworks:ingot_cast"},
        "consume_cast": false,
        "fluid": {"amount":90,"tag":"c:molten_nickel"},
        "result": {"count":1,"id":"tfmg:nickel_ingot"}
      }
    )
})
// kubejsstudio custom: kubejsstudio:casting/ingots/lead
ServerEvents.generateData('after_mods', event => {
    event.json(
      'kubejsstudio:recipe/casting/ingots/lead',
      {
        "type": "productivemetalworks:item_casting",
        "cast": {"item":"productivemetalworks:ingot_cast"},
        "consume_cast": false,
        "fluid": {"amount":90,"tag":"c:molten_lead"},
        "result": {"count":1,"id":"tfmg:lead_ingot"}
      }
    )
})
// kubejsstudio custom: kubejs:kjs/tfmg_fireproof_bricks
ServerEvents.generateData('after_mods', event => {
    event.json(
      'kubejs:recipe/kjs/tfmg_fireproof_bricks',
      {
        "type": "kubejs:shaped",
        "result": {"id":"tfmg:fireproof_bricks","count":4},
        "pattern": [" NP"," PN"],
        "key": {
          "P": {"item":"productivemetalworks:fire_brick"},
          "N": {"item":"minecraft:nether_brick"}
        },
        "_kubejs_changed_marker": {
          "source": "server_scripts:p_recipes_mod_alterations.js",
          "line": 13
        }
      }
    )
})
// kubejsstudio custom: chemica:vat/reaction/steam
ServerEvents.generateData('after_mods', event => {
    event.json(
      'chemica:recipe/vat/reaction/steam',
      {
        "type": "tfmg:vat",
        "heat_level": 1,
        "ingredients": [{"type":"neoforge:tag","amount":1000,"tag":"c:water"}],
        "min_size": 1,
        "processing_time": 200,
        "results": [
          {"amount":1000,"id":"embers:steam"}
        ]
      }
    )
})
// kubejsstudio custom: kubejsstudio:my_recipe
ServerEvents.recipes(event => {
    event.shapeless(
      'minecraft:stone',
      ['minecraft:cobblestone']
    ).id('kubejsstudio:my_recipe')
})
// kubejsstudio custom: kubejsstudio:liquid_burning/steam
ServerEvents.generateData('after_mods', event => {
    event.json(
      'kubejsstudio:recipe/liquid_burning/steam',
      {
        "neoforge:conditions": [
          {
            "type": "createaddition:has_fluid_tag",
            "fluidTag": "c:creosote"
          }
        ],
        "type": "createaddition:liquid_burning",
        "burn_time": 4000,
        "ingredients": [{"type":"neoforge:tag","amount":1000,"tag":"c:steam"}],
        "results": []
      }
    )
})
