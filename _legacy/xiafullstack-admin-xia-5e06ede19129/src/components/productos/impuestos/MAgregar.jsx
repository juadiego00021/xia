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
import { mapDispatchToProps, mapStateToProps } from "../../../actions/Productos/impuestos/ImpuestosAction";
import Divider from '@material-ui/core/Divider';
import Autocomplete from '@material-ui/lab/Autocomplete';
import { valida2Decimales, validaAlpha, validaFloats } from "../../../Utils/Validator";

import { tipo_impuestos } from '../../../data';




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
    width: '70vh', // Fix IE 11 issue.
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
  const MAgregar =({ handleChange_impuesto, register,user, productos }) => {
    
      const classes = useStyles();
      const [showPassword, setShowHide] = React.useState(false);
      const [activeStep, setActiveStep] = React.useState(0);
      const [product_selected, setProductSelected] = React.useState();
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
        handleChange_impuesto(false);
        //setTipo(0);
      };
  // const handleChange = (event) => {
  //   setAge(event.target.value);
  // };

  // const busqueda = (e) => {
  //   //setBusqueda(e.target.value)
  //   //console.log('Busqueda:'+e.target.value);
  //   //  console.log(valBusqueda)
  //   if (e.key === 'Enter') {
  //     console.log('Busqueda:'+e.target.value);
  //     //console.log(valBusqueda)
  //     //get_Articulos_by_desc(e.target.value)
  //     //history.push('/busqueda');
  //   }
  // }

  const getInput = (event,val) => {
    console.log(val);
    setProductSelected(val)
}
      
      return (
       <div>
           
           <Container >
          
          
          <Paper>
            <div  >
                                        <Grid container justify="center" alignItems="center" >
                                        <Typography component="h5" variant="h6"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                                              Agregar Impuesto
                                            </Typography>
                                        </Grid>

                    
                <Formik
                initialValues={{ tipoImpuesto:'', descripcion: '', claveImpuesto: '',porcentaje: '', aplicacion: '' }}
                    validate={values => {
                        const errors = {};
                      
                      if (!values.tipoImpuesto) {
                        errors.tipoImpuesto = 'Campo Requerido.';
                      } 
                        if (!values.descripcion) {
                          errors.descripcion = 'Campo Requerido.';
                       } 
                         if (!values.claveImpuesto) {
                          errors.claveImpuesto = 'Campo Requerido.';
                       } 
                       

                         if (!values.porcentaje) {
                          errors.porcentaje = 'Campo Requerido.';
                       } 

                         if (!values.aplicacion) {
                          errors.aplicacion = 'Campo Requerido.';
                       } 
                        
                        
                        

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
                      //  setTimeout(() => {
                        register(values,user);
                        //console.log(values)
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
                            setFieldValue
                        }) => (
                            <Form onSubmit={handleSubmit} className={classes.form} autoComplete="off">
                            
                                      <div>
                                      <Grid container >
                                      
                                                <React.Fragment>

                                              <Grid item xs={12} sm={6}>
                                                      
                                              <FormControl variant="outlined" className={classes.formControl} fullWidth>
                                                          <InputLabel id="tipoImpuesto-label">Tipo Impuesto</InputLabel>
                                                          <Select
                                                            labelId="tipoImpuesto-label"
                                                            // onChange={handleChange}
                                                            name="tipoImpuesto"
                                                            label="Tipo Impuesto"
                                                            value={values.tipoImpuesto}
                                                            onChange={handleChange}
                                                            onBlur={handleBlur}
                                                            helperText={(errors.tipoImpuesto && touched.tipoImpuesto) && errors.tipoImpuesto}
                                                            margin="normal"
                                                            error={(errors.tipoImpuesto && touched.tipoImpuesto) && errors.tipoImpuesto}
                                                          >
                                                            <MenuItem value="">
                                                              <em>Ninguno</em>
                                                            </MenuItem>
                                                            {tipo_impuestos.map((row) => (
                                                              <MenuItem value={row.clave}>{row.valor}</MenuItem>  
                                                            ))}
                                                          </Select>
                                                        </FormControl>
                                                      {/*  <TextField
                                                                        label="Tipo Impuesto"
                                                                        name="tipoImpuesto"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        className={classes.textField}
                                                                        value={values.tipoImpuesto}
                                                                        //onKeyPress={(e) => validaAlpha(e)}
                                                                        onChange={handleChange}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.tipoImpuesto && touched.tipoImpuesto) && errors.tipoImpuesto}
                                                                        margin="normal"
                                                                        error={(errors.tipoImpuesto && touched.tipoImpuesto) && errors.tipoImpuesto}
                                                                     /> */}
                                                </Grid>
                                                <Grid item xs={12} sm={6}>
                                                      
                                                       <TextField
                                                                        label="Clave Impuesto"
                                                                        name="claveImpuesto"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        onKeyPress={(e) => validaAlpha(e)}
                                                                        className={classes.textField}
                                                                        value={values.claveImpuesto}
                                                                        onChange={handleChange}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.claveImpuesto && touched.claveImpuesto) && errors.claveImpuesto}
                                                                        margin="normal"
                                                                        error={(errors.claveImpuesto && touched.claveImpuesto) && errors.claveImpuesto}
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
                                                                       onKeyPress={(e) => validaAlpha(e)}
                                                                       onChange={handleChange}
                                                                       onBlur={handleBlur}
                                                                       helperText={(errors.descripcion && touched.descripcion) && errors.descripcion}
                                                                       margin="normal"
                                                                       error={(errors.descripcion && touched.descripcion) && errors.descripcion}
                                                                    />
                                               </Grid>
                                                
                                                <Grid item xs={12} sm={6}>
                                                      
                                                      <TextField
                                                                       label="Porcentaje"
                                                                       name="porcentaje"
                                                                       variant="outlined"
                                                                       fullWidth
                                                                       className={classes.textField}
                                                                       value={values.porcentaje}
                                                                       onKeyPress={(e) => validaFloats(e)}
                                                                       onChange={handleChange}
                                                                       onBlur={handleBlur}
                                                                       helperText={(errors.porcentaje && touched.porcentaje) && errors.porcentaje}
                                                                       margin="normal"
                                                                       error={(errors.porcentaje && touched.porcentaje) && errors.porcentaje}
                                                                    />
                                               </Grid>
                                               <Grid item xs={12} sm={6}>
                                                      
                                                      <TextField
                                                                       label="Aplicacion"
                                                                       name="aplicacion"
                                                                       variant="outlined"
                                                                       fullWidth
                                                                       
                                                                       className={classes.textField}
                                                                       value={values.aplicacion}
                                                                       onKeyPress={(e) => validaAlpha(e)}
                                                                       onChange={handleChange}
                                                                       onBlur={handleBlur}
                                                                       helperText={(errors.aplicacion && touched.aplicacion) && errors.aplicacion}
                                                                       margin="normal"
                                                                       error={(errors.aplicacion && touched.aplicacion) && errors.aplicacion}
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
                                                {/* <div className={classes.buttons}>
                                                    
                                                      <Button  variant="outlined" className={classes.button} 
                                                      type="button"
                                                      onClick={handleClose}
                                                      style={{ textTransform: "none", backgroundColor: '#d9534f' ,color: '#fff', width: '100%' }} 
                                                      >
                                                        Cancelar
                                                      </Button>
                                                    
                                                    <Button
                                                      variant="contained"
                                                      type="submit"
                                                      style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff', width: '100%' }}
                                                      className={classes.button}
                                                    >
                                                      Guardar
                                                    </Button>
                                                  </div> */}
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
                                    
                           </Form>
                        )}
               
                </Formik>   
            </div>   
            </Paper>  
                    
          
      </Container>
           
       </div>
  );
}


export default connect(mapStateToProps, mapDispatchToProps)(MAgregar)