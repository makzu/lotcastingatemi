import type {
  Ability,
  Attribute,
  Character,
  MartialArtsCharm,
  NativeCharm,
} from '@lca/types/index.ts'
import AlchemicalExcellency, {
  alchemicalExcellencyAbils,
} from './alchemical.ts'
import CustomExcellency from './custom.ts'
import DbExcellency, { dbExcellencyAbils } from './dragonblooded.ts'
import LiminalExcellency from './liminal.ts'
import LunarExcellency, { lunarExcellencyAbils } from './lunar.ts'
import SiderealExcellency, { siderealExcellencyAbils } from './sidereal.ts'
import SolarExcellency, { solarExcellencyAbils } from './solar.ts'

export const excellencyAbils = (
  character: Character,
  charms: Array<NativeCharm | MartialArtsCharm>,
): string[] => {
  // Mortals do not have excellencies
  if (character.type === 'Character') return []

  let excellencies: string[] = character.excellencies_for || []

  if (character.type === 'SolarCharacter' || excellencies.includes('solar')) {
    excellencies = excellencies.concat(solarExcellencyAbils(character, charms))
  }
  if (
    character.type === 'DragonbloodCharacter' ||
    excellencies.includes('dragonblood')
  ) {
    excellencies = excellencies.concat(dbExcellencyAbils(character, charms))
  }
  if (character.type === 'LunarCharacter' || excellencies.includes('lunar')) {
    excellencies = excellencies.concat(lunarExcellencyAbils(character, charms))
  }
  if (
    character.type === 'SiderealCharacter' ||
    excellencies.includes('sidereal')
  ) {
    excellencies = excellencies.concat(
      siderealExcellencyAbils(character, charms),
    )
  }
  if (
    character.type === 'AlchemicalCharacter' ||
    excellencies.includes('alchemical')
  ) {
    excellencies = excellencies.concat(
      alchemicalExcellencyAbils(character, charms),
    )
  }

  // Because ES6 lacks a .uniq method:
  return [...new Set(excellencies)]
}

export function maxExcellency(
  character: Character,
  attribute: Attribute,
  ability: Ability,
  excellencyAbils: string[],
  staticRating: boolean = false,
  stunt: boolean = false,
) {
  let abili = ability
  if (abili.startsWith('craft')) abili = 'craft'
  if (abili.startsWith('martial arts')) abili = 'martial_arts'

  if (
    character.type === 'Character' ||
    (stunt && [undefined, ''].includes(character.excellency_stunt)) ||
    !(
      excellencyAbils.includes(attribute) ||
      excellencyAbils.includes(abili) ||
      excellencyAbils.includes('*')
    )
  )
    return 0

  switch (character.type) {
    case 'SolarCharacter':
    case 'AbyssalCharacter':
    case 'InfernalCharacter':
      return SolarExcellency(character, attribute, ability, staticRating)
    case 'DragonbloodCharacter':
      return DbExcellency(character, attribute, ability, staticRating)
    case 'LunarCharacter':
      return LunarExcellency(character, attribute, ability, staticRating, stunt)
    case 'SiderealCharacter':
      return SiderealExcellency(character, attribute, ability)
    case 'AlchemicalCharacter':
      return AlchemicalExcellency(character, attribute, ability, staticRating)
    case 'LiminalCharacter':
      return LiminalExcellency(character, attribute, ability, staticRating)
  }

  return CustomExcellency(character, attribute, ability, staticRating, stunt)
}
