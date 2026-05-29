import { Button, makeStyles, TextField } from "@material-ui/core";
import Container from '@material-ui/core/Container';
import FormControl from '@material-ui/core/FormControl';
import Grid from "@material-ui/core/Grid";
import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import Paper from '@material-ui/core/Paper';
import Select from '@material-ui/core/Select';
import InputAdornment from '@material-ui/core/InputAdornment';
import Typography from '@material-ui/core/Typography';
import { Form, Formik } from 'formik';
import React from "react";
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../../actions/Productos/impuestos/GpoImpuestosAction";




 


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
}));



//export default function AuthContent(props){
  const MEditar =({ handleChange_gpoimpuesto, gpoimpuestos_selected, _update,user }) => {
    
      const classes = useStyles();
      const [showPassword, setShowHide] = React.useState(false);
      const [activeStep, setActiveStep] = React.useState(0);

      const handleNext = () => {
        setActiveStep(activeStep + 1);
      };
    
      const handleBack = () => {
        setActiveStep(activeStep - 1);
      };
      const handleClickShowPassword = () => {
        //setValues({ ...values, showPassword: !values.showPassword });
        setShowHide(!showPassword);
      };
    
      const handleMouseDownPassword = (event) => {
        event.preventDefault();
      };

      const [age, setAge] = React.useState('');

      const handleClose = () => {
        handleChange_gpoimpuesto(false);
        //setTipo(0);
      };

  // const handleChange = (event) => {
  //   setAge(event.target.value);
  // };
      
      return (
       <div>
           
           <Container  component="main" maxWidth="sm">
          
          
          <Paper className={classes.paperInside}  >
            <div  >
                                        <Grid container justify="center" alignItems="center" >
                                        <Typography component="h5" variant="h6"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                                              Editar Grupo Impuesto {gpoimpuestos_selected.nombreGpo}
                                            </Typography>
                                        </Grid>
                                       
                <Formik
                 initialValues={{ nombreGpo: gpoimpuestos_selected.nombreGpo, descripcion: gpoimpuestos_selected.descripcion, id: gpoimpuestos_selected.id}}
                    validate={values => {
                     const errors = {};
                    //  if (!values.codigo) {
                    //    errors.codigo = 'Campo Requerido.';
                    // } else if (!/^[A-Z0-9]{2,}$/i.test(values.codigo)) {
                    //   errors.codigo = 'Solo letras y Numeros.';
                    //   }
                    if (!values.nombreGpo) {
                      errors.nombreGpo = 'Campo Requerido.';
                    } 
                      if (!values.descripcion) {
                        errors.descripcion = 'Campo Requerido.';
                     } 
                  //   if (!values.precio) {
                  //     errors.precio = 'Campo Requerido.';
                  //  } else if (!/^[0-9.]{2,}$/i.test(values.precio)) {
                  //    errors.precio = 'Solo Numeros.';
                  //    }
                  //  if (!values.desccorta) {
                  //      errors.desccorta = 'Campo Requerido.';
                  //  } 
                  //    if (!values.descripcion) {
                  //        errors.descripcion = 'Campo Requerido.';
                  //    } 
                    //  if (!values.umedida) {
                    //      errors.umedida = 'Campo Requerido.';
                    //  } 
                    //  if (!values.fabricante) {
                    //      errors.fabricante = 'Campo Requerido.';
                    //  } 
                    //  if (!values.marca) {
                    //    errors.marca = 'Campo Requerido.';
                    //  }
                   // } else if (!/^[0-9]{4,}$/i.test(values.cp)) {
                   //   errors.cp = 'Solo Numeros o codigo Incorrecto';
                   //   }
                    //  if (!values.presentacion) {
                    //        errors.presentacion = 'Campo Requerido.';
                    //  } 
                    //  if (!values.segmento) {
                    //      errors.segmento = 'Campo Requerido.';
                    //  } 
                   
                     // if (!values.email) {
                     // errors.email = 'Campo Requerido';
                     // } else if (
                     // !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
                     // ) {
                     // errors.email = 'e-mail Invalido.';
                     // }
                     // if (!values.password) {
                     //     errors.password = 'Campo Requerido.';
                     // } 
                     // if (!values.confirmpassword) {
                     //   errors.confirmpassword = 'Campo Requerido.';
                     // } else if ( values.password !== values.confirmpassword){
                     //   errors.confirmpassword = 'Password no coincidente.';
                     // }
                     
                     

                     return errors;
                 }}
                    onSubmit={(values, { setSubmitting }) => {
                        //props.isAuth();
                        //sign_in();}
                        //console.log(values)
                        //register(values);
                        //props.closeModal();
                        //handleNext();
                       //openAlert("Registro Exitoso");
                        //close_modal_register();
                        _update(values,user);
                      //  setTimeout(() => {
                        console.log(values)
                       // setSubmitting(false);
                       // }, 400);
                    }}
                    >
                    {({
                            values,
                            errors,
                            touched,
                            handleChange,
                            handleBlur,
                            handleSubmit,
                            isSubmitting,
                        }) => (
                            <Form onSubmit={handleSubmit} className={classes.form} autoComplete="off">
                                 <div>
                                 <Grid container >
                                      
                                      <React.Fragment>
                                      <Grid item xs={12} sm={12}>
                                            
                                            <TextField
                                                             label="Nombre Grupo"
                                                             name="nombreGpo"
                                                             variant="outlined"
                                                             fullWidth
                                                             className={classes.textField}
                                                             value={values.nombreGpo}
                                                             //onKeyPress={(e) => valida2Decimales(e)}
                                                             onChange={handleChange}
                                                             onBlur={handleBlur}
                                                             helperText={(errors.nombreGpo && touched.nombreGpo) && errors.nombreGpo}
                                                             margin="normal"
                                                             error={(errors.nombreGpo && touched.nombreGpo) && errors.nombreGpo}
                                                          />
                                     </Grid>


                                      <Grid item xs={12} sm={12}>
                                            
                                            <TextField
                                                             label="Descripcion"
                                                             name="descripcion"
                                                             variant="outlined"
                                                             fullWidth
                                                             className={classes.textField}
                                                             value={values.descripcion}
                                                             //onKeyPress={(e) => validaAlpha(e)}
                                                             onChange={handleChange}
                                                             onBlur={handleBlur}
                                                             helperText={(errors.descripcion && touched.descripcion) && errors.descripcion}
                                                             margin="normal"
                                                             error={(errors.descripcion && touched.descripcion) && errors.descripcion}
                                                          />
                                     </Grid>
                                      
                                     
                                  
                                          </React.Fragment>

                            </Grid>
                                               
                                                 </div>
                                                <Grid container alignItems="center" justify="space-between" style={{ marginTop: '20px' }}>
                                            <Grid item>
                                           
                                               <Button  variant="outlined" className={classes.button} 
                                                      type="button"
                                                      onClick={handleClose}
                                                      style={{ textTransform: "none", backgroundColor: '#d9534f' ,color: '#fff', width: '100%' }} 
                                                      >
                                                        CANCELAR
                                                      </Button>
                                            </Grid>
                                            <Grid item>
                                            
                                                  
                                                  <Button 
                                                  variant="contained" 
                                                  type="submit" 
                                                  className={classes.button} 
                                                  style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff' }} 
                                                  disabled={isSubmitting}>GUARDAR</Button>
                                                
                                             
                                           </Grid>
                                        </Grid>
                                    
                           </Form>
                        )}
               
                </Formik>   
            </div>   
            </Paper>  
                    
          
      </Container>
           
       </div>
  );
}


export default connect(mapStateToProps, mapDispatchToProps)(MEditar)