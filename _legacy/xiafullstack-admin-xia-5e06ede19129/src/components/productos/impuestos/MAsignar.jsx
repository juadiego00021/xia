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
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../../actions/Productos/impuestos/ImpuestosAction";
import Divider from '@material-ui/core/Divider';
import Autocomplete from '@material-ui/lab/Autocomplete';
import { valida2Decimales, validaAlpha } from "../../../Utils/Validator";
import Checkbox from '@material-ui/core/Checkbox';
import FormGroup from '@material-ui/core/FormGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
//import FormControl from '@material-ui/core/FormControl';
import FormLabel from '@material-ui/core/FormLabel';


 


const useStyles = makeStyles(theme => ({
  formControl: {
    margin: theme.spacing(3),
  },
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
  const MAgregar =({ handleChange_impuesto, backdrop, _get_Gpo_Impuesto, register,user, productos, asignar,impuestos_selected,gpoimpuestos }) => {
    
      const classes = useStyles();
      const [showPassword, setShowHide] = React.useState(false);
      const [activeStep, setActiveStep] = React.useState(0);
      const [product_selected, setProductSelected] = React.useState();

      useEffect(() => {
        backdrop(true);
        _get_Gpo_Impuesto();
      }, []);
      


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
                                              Asignar Impuesto-Grupo
                                            </Typography>
                                        </Grid>

                    
                <Formik
                initialValues={{ idImpuestoGpo:'', idImpuesto: impuestos_selected.idImpuesto, flag: true, claveImpuesto: impuestos_selected.claveImpuesto,idImpuestoGpo: '', nombreGpo: '' }}
                    validate={values => {
                        const errors = {};
                      
                      if (!values.idImpuestoGpo) {
                        errors.idImpuestoGpo = 'Campo Requerido.';
                      } 
                      //   if (!values.idImpuesto) {
                      //     errors.idImpuesto = 'Campo Requerido.';
                      //  } 
                        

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
                        //console.log("entra");
                        asignar(values,user);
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

                                              <Grid item xs={12} sm={12}>
                                              <TextField
                                                                        label="Clave Impuesto"
                                                                        name="claveImpuesto"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        disabled
                                                                        //onKeyPress={(e) => validaAlpha(e)}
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
                                                <Autocomplete
                                                                freeSolo
                                                                id="free-solo-2-demo"
                                                                disableClearable
                                                                options={gpoimpuestos.map((option) =>option.id+"-"+option.nombreGpo)}
                                                                renderInput={(params) => (
                                                                  <TextField
                                                                    {...params}
                                                                    label="Grupo Impuesto"
                                                                    name="idImpuestoGpo"
                                                                    margin="normal"
                                                                    variant="outlined"
                                                                    className={classes.textField}
                                                                    InputProps={{ ...params.InputProps, type: 'search' }}
                                                                    helperText={(errors.idImpuestoGpo && touched.idImpuestoGpo) && errors.idImpuestoGpo}
                                                                    error={(errors.idImpuestoGpo && touched.idImpuestoGpo) && errors.idImpuestoGpo}
                                                                  />
                                                                )}
                                                                onChange={(event,val) =>{ 
                                                                  const listValues = val.split('-')
                                                                  setFieldValue("idImpuestoGpo", listValues.length > 0 ?listValues[0] : '');
                                                                  setFieldValue("nombreGpo", listValues.length > 0 ?listValues[1] : '');}}
                                                              />
                                                {/* <TextField
                                                                        label="Id Impuesto Grupo"
                                                                        name="idImpuestoGpo"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        className={classes.textField}
                                                                        value={values.idImpuestoGpo}
                                                                        //onKeyPress={(e) => validaAlpha(e)}
                                                                        onChange={handleChange}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.idImpuestoGpo && touched.idImpuestoGpo) && errors.idImpuestoGpo}
                                                                        margin="normal"
                                                                        error={(errors.idImpuestoGpo && touched.idImpuestoGpo) && errors.idImpuestoGpo}
                                                                     /> */}
                                                       
                                                </Grid>
                                                <Grid item xs={12} sm={6}>
                                                <FormControl required error={errors.flag } component="fieldset" className={classes.formControl}>
                                                  <FormLabel component="legend">Estatus</FormLabel>
                                                  <FormGroup>
                                                  
                                                    <FormControlLabel
                                                      control={<Checkbox checked={values.flag} onChange={handleChange} name="flag" />}
                                                      label="Activo"
                                                    />
                                                  </FormGroup>
                                                  {/* <FormHelperText>You can display an error</FormHelperText> */}
                                                </FormControl>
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