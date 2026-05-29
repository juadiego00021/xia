import { Button, makeStyles } from "@material-ui/core";
import Container from '@material-ui/core/Container';
import Grid from "@material-ui/core/Grid";
import Paper from '@material-ui/core/Paper';
import Typography from '@material-ui/core/Typography';
import React from "react";
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../actions/Productos/ModalProductosAction";
import { useTheme } from '@material-ui/core/styles';
import MobileStepper from '@material-ui/core/MobileStepper';
// import Paper from '@material-ui/core/Paper';
// import Typography from '@material-ui/core/Typography';
// import Button from '@material-ui/core/Button';
import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';
import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';
import IconButton from '@material-ui/core/IconButton';
import DeleteIcon from '@material-ui/icons/Delete';
import Tooltip from '@material-ui/core/Tooltip';


 


const useStyles = makeStyles(theme => ({
 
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
  previewChip: {
    minWidth: 160,
    maxWidth: 210
  },
  img_root: {
    maxWidth: 400,
    flexGrow: 1,
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    //flexWrap: 'wrap',
    height: 50,
    paddingLeft: theme.spacing(2),
    backgroundColor: theme.palette.background.default,
  },
  img: {
    height: 255,
    maxWidth: 400,
    overflow: 'hidden',
    display: 'block',
    width: '100%',
  },
  header_img: {
    flexWrap: 'wrap',
  },
  grow: {
    flexGrow: 1,
  },
}));




//export default function AuthContent(props){
  const MImagenes =({ handleChange_productos, producto_selected, _deleteiTem, images_busqueda,close_modal_v_imagenes, _delete_imagen}) => {
    
      const classes = useStyles();
      const theme = useTheme();
      const [showPassword, setShowHide] = React.useState(false);
      
      const [activeStep, setActiveStep] = React.useState(0);
      const maxSteps = images_busqueda.length;
      const handleClickShowPassword = () => {
        //setValues({ ...values, showPassword: !values.showPassword });
        setShowHide(!showPassword);
      };
    
      const handleMouseDownPassword = (event) => {
        event.preventDefault();
      };

      const [age, setAge] = React.useState('');

      const handleClose = () => {
        handleChange_productos(false);
        close_modal_v_imagenes();
        //setTipo(0);
      };

      const _borrar = () => {
        //handleChange_productos(false);
        //setTipo(0);
        //_deleteiTem(producto_selected);
      };
  // const handleChange = (event) => {
  //   setAge(event.target.value);
  // };
      
  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const removeImage = (values) => {
    console.log(values)
    _delete_imagen(values);
    // this is the line that you are looking for
   // setPics((oldState) => oldState.filter((item) => item.id !== id));
  };
      return (
       <div>
           
           <Container  component="main" maxWidth="md">
          
          
          <Paper className={classes.paperInside}  >
            <div  >
                                        <Grid container justify="center" alignItems="center" >
                                        {/* <Typography component="h5" variant="h6"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                                              Imagenes del Producto {producto_selected.producDesccorta}
                                            </Typography> */}
                                        </Grid>
                                        
                                        <div>
                                          {maxSteps > 0   ?  <Grid  spacing={3} alignItems="center">
                                              <div className={classes.root}>
                                                <Paper square elevation={0} className={classes.header}>
                                                  <Typography>{images_busqueda[activeStep].descriptionSort}</Typography>
                                                  <p className={classes.grow}></p>
                                                  <Tooltip title="Eliminar" arrow>
                                                  <IconButton aria-label="delete" onClick={()=> removeImage(images_busqueda[activeStep])} >
                                                    <DeleteIcon style={{ color: '#d9534f' }} />
                                                  </IconButton>
                                                  </Tooltip>
                                                </Paper>
                                                <img
                                                  className={classes.img}
                                                  // src={images_busqueda[activeStep].imagenB64}
                                                  src={`data:image/*;base64,${images_busqueda[activeStep].imagenB64}`} 
                                                  width="100"
                                                  alt={images_busqueda[activeStep].descriptionSort}
                                                />
                                                 {/* <button onClick={() => removeImage(images_busqueda[activeStep].id)}>X</button> */}
                                                <MobileStepper
                                                  steps={maxSteps}
                                                  position="static"
                                                  variant="text"
                                                  activeStep={activeStep}
                                                  nextButton={
                                                    <Button size="small" onClick={handleNext} disabled={activeStep === maxSteps - 1}>
                                                      SIGUIENTE
                                                      {theme.direction === 'rtl' ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
                                                    </Button>
                                                  }
                                                  backButton={
                                                    <Button size="small" onClick={handleBack} disabled={activeStep === 0}>
                                                      {theme.direction === 'rtl' ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
                                                      ATRAS
                                                    </Button>
                                                  }
                                                />
                                              </div>
                                        </Grid> : <Grid container justify="center" alignItems="center" >
                                        <Typography component="h5" variant="h6"  style={{ color: '#191919',marginTop: '25px', marginBottom: '5px' }}>
                                              Sin Imagenes para mostrar
                                            </Typography>
                                        </Grid>  }
                                       

                                                   
                                               
                                                </div>
                                                <div className={classes.buttons}>
                                                    
                                                      <Button  variant="outlined" className={classes.button} 
                                                      type="button"
                                                      onClick={handleClose}
                                                      style={{ textTransform: "none", backgroundColor: '#d9534f' ,color: '#fff', width: '100%' }} 
                                                      >
                                                        Cancelar
                                                      </Button>
                                                    
                                                    <Button
                                                      variant="contained"
                                                      type="button"
                                                      onClick={handleClose}
                                                      style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff', width: '100%' }}
                                                      className={classes.button}
                                                    >
                                                      Aceptar
                                                    </Button>
                                                  </div>
                                                {/* <Grid container spacing={2} alignItems="center">
                                                <Grid item xs={12} sm={6} alignContent="center" alignItems="center">
                                                    <Button variant="contained"  type="button"   style={{ textTransform: "none", backgroundColor: '#d9534f' ,color: '#fff', width: '100%' }} >Cancelar</Button>    
                                                      
                                                </Grid >
                                                <Grid item xs={12} sm={6} alignContent="center" alignItems="center">
                                                    <Button variant="contained"  type="submit"    style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff', width: '100%' }} >Guardar</Button>  
                                                </Grid>
                                                </Grid> */}
                                                
                                      {/* <Grid container justify="center" style={{ marginTop: '20px', paddingBottom: '20px' }}>
                                      <Button variant="contained" type="submit" color="primary" size="large" style={{ textTransform: "none", color: '#fff' }} >Registrarse</Button>
                                        </Grid> */}
                                    
                         
            </div>   
            </Paper>  
                    
          
      </Container>
           
       </div>
  );
}


export default connect(mapStateToProps, mapDispatchToProps)(MImagenes)