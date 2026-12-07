import type {
  Ability,
  Attribute,
  Character,
  MartialArtsCharm,
  NativeCharm,
} from '@lca/types/index.ts'
import { ATTRIBUTES } from '@lca/utils/constants.ts'
import { attr, isInstalledCharm } from '..'

export const alchemicalExcellencyAbils = (
  character: Character,
  charms: (NativeCharm | MartialArtsCharm)[],
) => {
  const charmsPerAttribute: Record<string, number> = {}
  const casteAndFav: string[] = character.caste_attributes.concat(
    character.favored_attributes,
  )
  charms.forEach((ch) => {
    if (isInstalledCharm(character, ch)) {
      charmsPerAttribute[ch.ability ?? ''] =
        (charmsPerAttribute[ch.ability ?? ''] ?? 0) + 1
    }
  })

  const attributes = ATTRIBUTES.map((a) => {
    const pretty = a.pretty.toLowerCase() as Attribute

    if (
      charmsPerAttribute[pretty] >= 1 ||
      (casteAndFav.includes(pretty) && character[a.attr] >= 3)
    ) {
      return pretty
    }
    return null
  })

  return [...new Set(attributes.filter((a) => a !== null))]
}

const AlchemicalExcellency = (
  character: Character,
  attribute: Attribute,
  _ability: Ability,
  staticRating: boolean,
  _stunt = false,
) =>
  Math.floor(
    Math.max(attr(character, attribute) + character.essence, 10) /
      (staticRating ? 2 : 1),
  )

export default AlchemicalExcellency
