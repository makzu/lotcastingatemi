import ListSubheader from '@material-ui/core/ListSubheader'
import MenuItem from '@material-ui/core/MenuItem'
import TextField, { type TextFieldProps } from '@material-ui/core/TextField'

const LiminalCasteSelect = (props: TextFieldProps) => (
  <TextField
    select
    {...props}
    name="caste"
    label="Aspect"
    margin="dense"
    data-cy="select-liminal-caste"
  >
    <ListSubheader key="none">Select an Aspect</ListSubheader>
    <MenuItem value="blood">Blood</MenuItem>
    <MenuItem value="breath">Breath</MenuItem>
    <MenuItem value="flesh">Flesh</MenuItem>
    <MenuItem value="marrow">Marrow</MenuItem>
    <MenuItem value="soil">Soil</MenuItem>
  </TextField>
)

export default LiminalCasteSelect
