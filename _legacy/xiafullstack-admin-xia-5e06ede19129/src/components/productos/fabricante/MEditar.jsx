import { Button, makeStyles, TextField } from "@material-ui/core";
import Container from '@material-ui/core/Container';
import FormControl from '@material-ui/core/FormControl';
import Grid from "@material-ui/core/Grid";
import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import Paper from '@material-ui/core/Paper';
import Select from '@material-ui/core/Select';
import Typography from '@material-ui/core/Typography';
import { Form, Formik } from 'formik';
import React from "react";
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../../actions/Productos/fabricante/ModalFabricanteAction";




 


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
  const MEditar =({ handleChange_fabricantes, fabricante_selected, _update,segmentos,
    marcas,
    presentacion,
    unidades,
    fabricantes,user }) => {
    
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
        handleChange_fabricantes(false);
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
                                              Editar Fabricante
                                            </Typography>
                                        </Grid>
                                       
                <Formik
                 initialValues={{ codigo: fabricante_selected.profteCodigo,
                  descripcion: fabricante_selected.profteDescripcion,
                  item: fabricante_selected}}
                 validate={values => {
                     const errors = {};
                     if (!values.codigo) {
                       errors.codigo = 'Campo Requerido.';
                    } else if (!/^[A-Z0-9]{2,}$/i.test(values.codigo)) {
                      errors.codigo = 'Solo letras y Numeros.';
                      }
                   
                     if (!values.descripcion) {
                         errors.descripcion = 'Campo Requerido.';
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
                                        
                                                <Grid item xs={12}>
                                                      
                                                      <TextField
                                                                       label="Codigo"
                                                                       name="codigo"
                                                                       variant="outlined"
                                                                       fullWidth
                                                                       autoFocus
                                                                       className={classes.textField}
                                                                       value={values.codigo}
                                                                       onChange={handleChange}
                                                                       onBlur={handleBlur}
                                                                       helperText={(errors.codigo && touched.codigo) && errors.codigo}
                                                                       margin="normal"
                                                                       error={(errors.codigo && touched.codigo) && errors.codigo}
                                                                    />
                                               </Grid>
                                              
                                                <Grid item xs={12}>
                                                      <TextField
                                                        name="descripcion"
                                                        label="Descripcion"
                                                        variant="outlined"
                                                        fullWidth
                                                        className={classes.textField}
                                                        value={values.descripcion}
                                                        onChange={handleChange}
                                                        onBlur={handleBlur}
                                                        helperText={(errors.descripcion && touched.descripcion) && errors.descripcion}
                                                        margin="normal"
                                                        error={(errors.descripcion && touched.descripcion) && errors.descripcion}
                                                      />
                                                    </Grid>
                                                    
                                      </Grid>
                                               
                                                 </div>
                                                <Grid container alignItems="center" justify="space-between" style={{ marginTop: '20px' }}>
                                            <Grid item>
                                            
                                               <Button  variant="outlined" className={classes.button} 
                                                      type="button"
                                                      onClick={handleClose}
                                                      style={{ textTransform: "none", backgroundColor: '#d9534f' ,color: '#fff', width: '100%' }} 
                                                      >
                                                        Cancelar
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