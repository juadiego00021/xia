import fade from '@material-ui/core/Fade';
import { makeStyles } from '@material-ui/core/styles';
import { primaryColor, plightColor, pdarkColor, pcontrastText, secondaryColor, slightColor, sdarkColor, scontrastText } from "./../data";

//desarrollo beubelle
/* const Styles = makeStyles((theme) => ({
  
///---------TABLA ALMACEN
    tableS: {
       textAlign: "justify",
        textTransform: "capitalize",
        padding: "0px 0px",
    "&:hover": {
      backgroundColor: "red"}


    },
   //-------------------- almacenes
        seeMore: {
          marginTop: theme.spacing(3),
          marginBottom: theme.spacing(3),
        },
        container: {
          paddingTop: theme.spacing(4),
          paddingBottom: theme.spacing(4),
          
        },
        container_table: {
            //paddingTop: theme.spacing(4),
            paddingBottom: theme.spacing(4),
            textAlign: 'center'
        },
        titulo: {
          marginBottom: "1rem",
          marginTop: "30px",
          minHeight: "32px",
          textDecoration: "wavy",
          textDecorationColor: "#FF8E53",
          borderWidth: '0 0 3px 3px',
          position: "relative",
          borderStyle: "solid",
          borderImage: `linear-gradient(#B6B6B6 50%, #000000 90%) 6`,
          paddingTop: "0rem",
          border: "1vmin solid",
          width: "auto",
          fontSize: "30px"
        },
        paper: {
          padding: theme.spacing(2),
          //display: 'flex',
          overflow: 'auto',
          flexDirection: 'column',
          textAlign: 'center'
        },
        papertop: {
          padding: theme.spacing(2),
          paddingTop: theme.spacing(4),
          display: 'flex',
          overflow: 'auto',
          flexDirection: 'column',
          alignContent: 'center',
          alignItems: 'center'
        },
        fixedHeight: {
          height: 130,
        },
        appBar: {
          top: 'auto',
          bottom: 0,
        },
        grow: {
          flexGrow: 1,
        },
        fabButton: {
          position: 'absolute',
          zIndex: 1,
          top: -30,
          left: 0,
          right: 0,
          margin: '0 auto',
        },
       icons_group:{
        '& > *': {
          margin: theme.spacing(1),
        },
      },
      search:{
        //borderBottomColor: 'red'
      },
      search_content: {
        marginTop: '10px',
        padding: '2px 4px',
        display: 'flex',
        alignItems: 'center',
        width: 400,
        border: '1px solid #ced4da',
        '&:focus': {
         // boxShadow: `${fade(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
          borderColor: theme.palette.primary.main,
        },
      },
      input: {
        marginLeft: theme.spacing(1),
        flex: 1,
      },
      // input: {
      //   marginLeft: theme.spacing(1),
      //   flex: 1,
      //   backgroundColor: theme.palette.common.white,
      //   //border: '1px solid #ced4da',
      //   transition: theme.transitions.create(['border-color', 'box-shadow']),
       
      //   '&:focus': {
      //     boxShadow: `${fade(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
      //     borderColor: theme.palette.primary.main,
      //   },
      // },
      iconButton: {
        padding: 10,
      },
      divider: {
        height: 28,
        margin: 4,
      },
      modal: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        
      },
      
      
      menu: {
        //flexGrow: 1,
        //width: '100%',
        backgroundColor: theme.palette.background.paper,
        
        
      },
      toolbarSecondary: {
        
        overflowX: 'auto',
      },
      toolbarTitle: {
        padding: theme.spacing(1,0,0,3),
        
      },
      link: {
        display: 'flex',
      },
      icon: {
        marginRight: theme.spacing(0.5),
        width: 20,
        height: 20,
      },
      
    //// main
    mainGrid: {
      marginTop: theme.spacing(0),
      marginBottom: theme.spacing(2),
    },
    containerCategoria: {
      padding: theme.spacing(0),
      marginTop: theme.spacing(1),
      marginBottom: theme.spacing(2),
      //margin: theme.spacing(2, 4),
  //    background: 'red',
    },
    
  
    fontText1:{
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
      textAlign: "justify",
      fontSize: '18px',
      marginLeft: "8px",
      marginRight: "8px",
      color: "#000000",
     
    
    },
    Subtitle:{
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
      textAlign: "center",
      fontSize: '14px',
      marginLeft: "3px",
      marginRight: "3px",
      color: "#000",
      fontWeight: "bold" 
     
    
    },
    buttons: {
      display: 'flex',
      flexWrap: 'wrap',
      '& > *': {
        margin: theme.spacing(1),
        width: theme.spacing(16),
        height: theme.spacing(16),
      },
    },
    main: {
      //backgroundColor: theme.palette.background.paper,
      padding: theme.spacing(1, 0, 1),
    },
    heroButtons: {
      marginTop: theme.spacing(1),
    },
    cardGrid: {
      paddingTop: theme.spacing(1),
      paddingBottom: theme.spacing(1),
    },
    card: {
      //height: '100%',
      //display: 'flex',
      flexDirection: 'column',
      '&:hover': {
        transform:  'scale(1.1)'
        // color: fade(theme.palette.primary.contrastText, 0.25),#BDA569
        //color:theme.palette.primary.main,
        
      },
    //   '&:focus, &:visited, &:link, &:active': {
    //     color:theme.palette.primary.contrastText,
    // }
    },
    cardMedia: {
      paddingTop: '56.25%', // 16:9
    },
    cardContent: {
      flexGrow: 1,
    },
    cardHeader: {
      backgroundColor: theme.palette.primary.main,
        //theme.palette.type === 'light' ? theme.palette.grey[200] : theme.palette.grey[700],
    },
    cardPricing: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'baseline',
      marginBottom: theme.spacing(2),
    },


    // DETALLE ALMACEN
    loginBtn:{
      color: "#BDA569"
  },
  logo: {
      width: 135,
      height: 68
    },
  paper: {
      position: 'relative',
      backgroundColor: theme.palette.background.paper,
      border: 'none',
      boxShadow: theme.shadows[0],
      padding: theme.spacing(2, 4, 3),
      outline: 'none',
    },
      tab:{
        color : "#fff"
      },
  margin: {
      margin:  theme.spacing(1)
  },
  padding: {
      padding:  theme.spacing(1)
  },
  paperInside:{
    boxShadow: theme.shadows[0],
    outline: 'none',
    marginTop: theme.spacing(1),
    flexDirection: 'column',
    alignItems: 'center',
  },
   form: {
    width: '100%', // Fix IE 11 issue.
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1),
  },
  submit: {
    margin: theme.spacing(3, 0, 2),
  },
  textField: {
    padding:  theme.spacing(0,1,0,1)
  },
  textField2:{
    margin: theme.spacing(3, 1, 2,1),
    width: '95%'
    // padding:  theme.spacing(1)
  },
  buttons: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
  button: {
    marginTop: theme.spacing(3),
    marginLeft: theme.spacing(1),
    marginBottom: theme.spacing(3),
    marginRight: theme.spacing(1),
  },
  formControl: {
    padding:  theme.spacing(1,2,0,1),
    margin: theme.spacing(1),
    minWidth: 120,
  },
  selectEmpty: {
    marginTop: theme.spacing(2),
  },
  table:{
    padding:  theme.spacing(0,2,0,2)
  },
  // root informes //

  infroot: {
    flexShrink: 0,
    marginLeft: theme.spacing(2.5),
  },

   } )); */
   
     // produccion beubelle
     const Styles = makeStyles((theme) => ({
  
      ///---------TABLA ALMACEN
          tableS: {
             textAlign: "justify",
              textTransform: "capitalize",
              padding: "0px 0px",
          "&:hover": {
            backgroundColor: "red"}
      
      
          },
         //-------------------- almacenes
              seeMore: {
                marginTop: theme.spacing(3),
                marginBottom: theme.spacing(3),
              },
              container: {
                paddingTop: theme.spacing(4),
                paddingBottom: theme.spacing(4),
                
              },
              container_table: {
                  //paddingTop: theme.spacing(4),
                  paddingBottom: theme.spacing(4),
                  textAlign: 'center'
              },
              titulo: {
                marginBottom: "1rem",
                marginTop: "30px",
                minHeight: "32px",
                textDecoration: "wavy",
                textDecorationColor: "#FF8E53",
                borderWidth: '0 0 3px 3px',
                position: "relative",
                borderStyle: "solid",
                //borderImage: `linear-gradient(#B6B6B6 50%, #000000 90%) 6`,
                paddingTop: "0rem",
                border: "1vmin solid",
                width: "auto",
                fontSize: "30px"
              },
              paper: {
                padding: theme.spacing(2),
                //display: 'flex',
                overflow: 'auto',
                flexDirection: 'column',
                textAlign: 'center'
              },
              papertop: {
                padding: theme.spacing(2),
                paddingTop: theme.spacing(4),
                display: 'flex',
                overflow: 'auto',
                flexDirection: 'column',
                alignContent: 'center',
                alignItems: 'center'
              },
              fixedHeight: {
                height: 130,
              },
              appBar: {
                top: 'auto',
                bottom: 0,
              },
              grow: {
                flexGrow: 1,
              },
              fabButton: {
                position: 'absolute',
                zIndex: 1,
                top: -30,
                left: 0,
                right: 0,
                margin: '0 auto',
              },
             icons_group:{
              '& > *': {
                margin: theme.spacing(1),
              },
            },
            search:{
              //borderBottomColor: 'red'
            },
            search_content: {
              marginTop: '10px',
              padding: '2px 4px',
              display: 'flex',
              alignItems: 'center',
              width: 400,
              border: '1px solid #ced4da',
              '&:focus': {
               // boxShadow: `${fade(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
                borderColor: theme.palette.primary.main,
              },
            },
            input: {
              marginLeft: theme.spacing(1),
              flex: 1,
            },
            // input: {
            //   marginLeft: theme.spacing(1),
            //   flex: 1,
            //   backgroundColor: theme.palette.common.white,
            //   //border: '1px solid #ced4da',
            //   transition: theme.transitions.create(['border-color', 'box-shadow']),
             
            //   '&:focus': {
            //     boxShadow: `${fade(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
            //     borderColor: theme.palette.primary.main,
            //   },
            // },
            iconButton: {
              padding: 10,
            },
            divider: {
              height: 28,
              margin: 4,
            },
            modal: {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              
            },
            
            
            menu: {
              //flexGrow: 1,
              //width: '100%',
              backgroundColor: theme.palette.background.paper,
              
              
            },
            toolbarSecondary: {
              
              overflowX: 'auto',
            },
            toolbarTitle: {
              padding: theme.spacing(1,0,0,3),
              
            },
            link: {
              display: 'flex',
            },
            icon: {
              marginRight: theme.spacing(0.5),
              width: 20,
              height: 20,
            },
            
          //// main
          mainGrid: {
            marginTop: theme.spacing(0),
            marginBottom: theme.spacing(2),
          },
          containerCategoria: {
            padding: theme.spacing(0),
            marginTop: theme.spacing(1),
            marginBottom: theme.spacing(2),
            //margin: theme.spacing(2, 4),
        //    background: 'red',
          },
          
        
          fontText1:{
            fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
            textAlign: "justify",
            fontSize: '18px',
            marginLeft: "8px",
            marginRight: "8px",
            color: "#000000",
           
          
          },
          Subtitle:{
            fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
            textAlign: "center",
            fontSize: '14px',
            marginLeft: "3px",
            marginRight: "3px",
            color: "#000",
            fontWeight: "bold" 
           
          
          },
          buttons: {
            display: 'flex',
            flexWrap: 'wrap',
            '& > *': {
              margin: theme.spacing(1),
              width: theme.spacing(16),
              height: theme.spacing(16),
            },
          },
          main: {
            //backgroundColor: theme.palette.background.paper,
            padding: theme.spacing(1, 0, 1),
          },
          heroButtons: {
            marginTop: theme.spacing(1),
          },
          cardGrid: {
            paddingTop: theme.spacing(1),
            paddingBottom: theme.spacing(1),
          },
          card: {
            //height: '100%',
            //display: 'flex',
            flexDirection: 'column',
            '&:hover': {
              transform:  'scale(1.1)'
              // color: fade(theme.palette.primary.contrastText, 0.25),#BDA569
              //color:theme.palette.primary.main,
              
            },
          //   '&:focus, &:visited, &:link, &:active': {
          //     color:theme.palette.primary.contrastText,
          // }
          },
          cardMedia: {
            paddingTop: '56.25%', // 16:9
          },
          cardContent: {
            flexGrow: 1,
          },
          cardHeader: {
            backgroundColor: theme.palette.primary.main,
              //theme.palette.type === 'light' ? theme.palette.grey[200] : theme.palette.grey[700],
          },
          cardPricing: {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'baseline',
            marginBottom: theme.spacing(2),
          },
      
      
          // DETALLE ALMACEN
          loginBtn:{
            color: "#BDA569"
        },
        logo: {
            width: 135,
            height: 68
          },
        paper: {
            position: 'relative',
            backgroundColor: theme.palette.background.paper,
            border: 'none',
            boxShadow: theme.shadows[0],
            padding: theme.spacing(2, 4, 3),
            outline: 'none',
          },
            tab:{
              color : "#fff"
            },
        margin: {
            margin:  theme.spacing(1)
        },
        padding: {
            padding:  theme.spacing(1)
        },
        paperInside:{
          boxShadow: theme.shadows[0],
          outline: 'none',
          marginTop: theme.spacing(1),
          flexDirection: 'column',
          alignItems: 'center',
        },
         form: {
          width: '100%', // Fix IE 11 issue.
          marginTop: theme.spacing(1),
          marginBottom: theme.spacing(1),
        },
        submit: {
          margin: theme.spacing(3, 0, 2),
        },
        textField: {
          padding:  theme.spacing(0,1,0,1)
        },
        textField2:{
          margin: theme.spacing(3, 1, 2,1),
          width: '95%'
          // padding:  theme.spacing(1)
        },
        buttons: {
          display: 'flex',
          justifyContent: 'flex-end',
        },
        button: {
          marginTop: theme.spacing(3),
          marginLeft: theme.spacing(1),
          marginBottom: theme.spacing(3),
          marginRight: theme.spacing(1),
        },
        formControl: {
          padding:  theme.spacing(1,2,0,1),
          margin: theme.spacing(1),
          minWidth: 120,
        },
        selectEmpty: {
          marginTop: theme.spacing(2),
        },
        table:{
          padding:  theme.spacing(0,2,0,2)
        },
        /* root informes */
      
        infroot: {
          flexShrink: 0,
          marginLeft: theme.spacing(2.5),
        },
      
         } ));
  

export default Styles;