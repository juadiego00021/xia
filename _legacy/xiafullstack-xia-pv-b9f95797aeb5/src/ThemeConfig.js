import { createMuiTheme } from "@material-ui/core/styles";


const xiatheme = createMuiTheme({
    palette: {
        secondary:{
            light: '#C7A1D6',
            main: '#A569BD',
            black: '#7C4F8E',
            contrastText: '#fff',
        },
        primary:{
            light: '#F1948A',
            main: '#D35400',
            black: '#F1948A',
            contrastText: '#D35400',
        }
    }
});

export default xiatheme;