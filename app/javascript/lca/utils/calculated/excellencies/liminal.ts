import type { Ability, Attribute, Character } from '@lca/types/index.ts'
import { attr } from '..'

const LiminalExcellency = (
  character: Character,
  attribute: Attribute,
  _ability: Ability,
  staticRating: boolean,
  _stunt = false,
) =>
  Math.floor(
    (character.anima_level === 0
      ? attr(character, attribute)
      : attr(character, attribute) + character.essence) /
      (staticRating ? 2 : 1),
  )

export default LiminalExcellency
