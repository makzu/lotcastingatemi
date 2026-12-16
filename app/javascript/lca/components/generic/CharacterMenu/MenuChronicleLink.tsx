import Divider from '@material-ui/core/Divider'
import ListItemIcon from '@material-ui/core/ListItemIcon'
import ListItemText from '@material-ui/core/ListItemText'
import Description from '@material-ui/icons/Description'

import useAppSelector from '@lca/hooks/UseAppSelector.ts'
import { amIInChronicle } from '@lca/selectors/chronicle.ts'
import type { MenuItemProps as Props } from './CharacterMenuItem.ts'
import LinkMenuItem from './LinkMenuItem.tsx'

const CardMenuChronicleLink = ({ id, characterType }: Props) => {
  const chronicleId = useAppSelector(
    (state) => state.entities.current[`${characterType}s`][id]?.name,
  )
  const inChronicle = useAppSelector((state) =>
    amIInChronicle(state, chronicleId),
  )

  if (!inChronicle) return null

  return (
    <>
      <Divider />
      <LinkMenuItem to={`/chronicles/${chronicleId}`}>
        <ListItemIcon>
          <Description />
        </ListItemIcon>
        <ListItemText primary="View Chronicle" />
      </LinkMenuItem>
    </>
  )
}

export default CardMenuChronicleLink
