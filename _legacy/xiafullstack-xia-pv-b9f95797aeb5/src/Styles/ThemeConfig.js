import { createMuiTheme } from "@material-ui/core/styles";
import { primaryColor, plightColor, pdarkColor, pcontrastText, secondaryColor, slightColor, sdarkColor, scontrastText } from "./../data";
//desarrollo beubelle
/* export default function theme(themeType) {
    return createMuiTheme({
        palette: {
            type: themeType ? "dark" : "light",
            secondary:{
                light: slightColor,
                main: secondaryColor,
                black: sdarkColor,
                contrastText: scontrastText,
            },
            primary:{
                light: plightColor,
                main: "#3880E5", //PRINCIPAL links
                black: pdarkColor,
                contrastText: pcontrastText,
            }
        },
    });
   } */

//produccion beubelle
 /*   export default function theme(themeType) {
    return createMuiTheme({
        palette: {
            type: themeType ? "dark" : "light",
            secondary:{
                light: slightColor,
                main: secondaryColor,
                black: sdarkColor,
                contrastText: scontrastText,
            },
            primary:{
                light: plightColor,
                main: "#c1ad85", //PRINCIPAL links
                black: pdarkColor,
                contrastText: pcontrastText,
            }
        },
    });
   }
 */

   //produccion subzero
/* export default function theme(themeType) {
    return createMuiTheme({
        palette: {
            type: themeType ? "dark" : "light",
            secondary:{
                light: slightColor,
                main: secondaryColor,
                black: sdarkColor,
                contrastText: scontrastText,
            },
            primary:{
                light: plightColor,
                main: "#f2b408", //PRINCIPAL links
                black: pdarkColor,
                contrastText: pcontrastText,
            }
        },
    }); 
   }*/
   //produccion material primas
   
/* export default function theme(themeType) {
    return createMuiTheme({
        palette: {
            type: themeType ? "dark" : "light",
            secondary:{
                light: slightColor,
                main: secondaryColor,
                black: sdarkColor,
                contrastText: scontrastText,
            },
            primary:{
                light: plightColor,
                main: "#f2b408", //PRINCIPAL links
                black: pdarkColor,
                contrastText: pcontrastText,
            }
        },
    }); */

    //produccion dulceria
   
    export default function theme(themeType) {
        return createMuiTheme({
            palette: {
                type: themeType ? "dark" : "light",
                secondary:{
                    light: slightColor,
                    main: secondaryColor,
                    black: sdarkColor,
                    contrastText: scontrastText,
                },
                primary:{
                    light: plightColor,
                    main: "#e6087f", //PRINCIPAL links
                    black: pdarkColor,
                    contrastText: pcontrastText,
                }
            },
        });
    }