import type * as React from 'react'
import { Typography } from '@material-ui/core'

import AbilitySelect from '@lca/components/generic/AbilitySelect.tsx'
import BlockPaper from '@lca/components/generic/BlockPaper.tsx'
import type { Character } from '@lca/types/index.ts'
import { nonCasteAttributes } from '@lca/utils/calculated/index.ts'
import LiminalCasteSelect from './LiminalCasteSelect.tsx'

interface Props {
  character: Character
  onChange(): React.ChangeEventHandler
}

const LiminalExaltEditor = ({ character, onChange }: Props) => {
  return (
    <BlockPaper>
      <LiminalCasteSelect value={character.caste} onChange={onChange} />
      <Typography style={{ marginTop: '0.5em', textTransform: 'capitalize' }}>
        Aspect Attributes: {character.caste_attributes.join(', ')}
      </Typography>

      <AbilitySelect
        attributesOnly
        name="favored_attributes"
        label="Favored Attribute"
        value={character.favored_attributes}
        attributes={nonCasteAttributes(character)}
        onChange={onChange}
        multiple
        fullWidth
        margin="dense"
        maxCount={1}
      />
      <AbilitySelect
        attributesOnly
        multiple
        name="excellencies_for"
        label="Attributes with Excellencies"
        value={character.excellencies_for}
        onChange={onChange}
        fullWidth
        margin="dense"
        SelectProps={{
          MenuProps: {
            getContentAnchorEl: null,
          },
        }}
      />
    </BlockPaper>
  )
}

export default LiminalExaltEditor
