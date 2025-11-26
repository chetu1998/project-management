import {createTheme} from '@mui/material/styles'
const theme = createTheme({
  palette: {mode: 'light'},
  components: {MuiButton: {defaultProps: {variant: 'contained'}}}
})
export default theme
