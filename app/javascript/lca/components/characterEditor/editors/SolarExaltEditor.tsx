import MenuItem from '@material-ui/core/MenuItem'

import SolarCasteSelect from '@lca/components/characterEditor/exaltTraits/SolarCasteSelect.tsx'
import AbilitySelect from '@lca/components/generic/AbilitySelect.tsx'
import BlockPaper from '@lca/components/generic/BlockPaper.tsx'
import type { Character } from '@lca/types/index.ts'
import { nonCasteAbilities } from '@lca/utils/calculated/index.ts'
import { SOLAR_CASTE_ABILITIES } from '@lca/utils/constants.ts'

type Props = { character: Character; onChange: Function }
function SolarExaltEditor({ character, onChange }: Props) {
  const casteAbilities = SOLAR_CASTE_ABILITIES[character.caste] || []
  let supernalAbilities = casteAbilities
  if (character.caste === 'dawn')
    supernalAbilities = [
      ...casteAbilities.slice(0, 4),
      { abil: 'abil_martial_arts', pretty: 'Martial Arts' },
      ...casteAbilities.slice(4),
    ]

  const noOptionItem =
    character.caste === undefined ? (
      <MenuItem disabled>Select a Caste</MenuItem>
    ) : undefined

  return (
    <BlockPaper>
      <SolarCasteSelect value={character.caste} onChange={onChange} />
      &nbsp;&nbsp;
      <AbilitySelect
        name="supernal_ability"
        label="Supernal Ability"
        value={character.supernal_ability || ''}
        abilities={supernalAbilities}
        prependOptions={noOptionItem}
        onChange={onChange}
        margin="dense"
      />
      <br />
      <AbilitySelect
        name="caste_abilities"
        label="Caste Abilities"
        value={character.caste_abilities || []}
        abilities={casteAbilities}
        onChange={onChange}
        prependOptions={noOptionItem}
        multiple
        fullWidth
        margin="dense"
        maxCount={5}
      />
      <br />
      <AbilitySelect
        name="favored_abilities"
        label="Favored Abilities"
        value={character.favored_abilities}
        abilities={nonCasteAbilities(character)}
        onChange={onChange}
        multiple
        fullWidth
        margin="dense"
        maxCount={5}
      />
    </BlockPaper>
  )
}

export default SolarExaltEditor
