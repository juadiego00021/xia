import { Button, makeStyles, TextField } from "@material-ui/core";
import Container from '@material-ui/core/Container';
import Grid from "@material-ui/core/Grid";
import Paper from '@material-ui/core/Paper';
import Typography from '@material-ui/core/Typography';
import { Form, Formik } from 'formik';
import React, { Fragment, useState } from "react";
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../actions/Almacenes/ModalAlmacenesAction";
import { _today2, _today } from "../../Utils/Fecha";
import { validaAlpha, validaNumeros } from "./../../Utils/Validator";
import FormControl from '@material-ui/core/FormControl';
import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import Select from '@material-ui/core/Select';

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



 const MAgregar =({ handleChange_almacenes, register}) => {
    
      const classes = useStyles();
      const [showPassword, setShowHide] = React.useState(false);
      const [selectedDate, handleDateChange] = useState(new Date());
      
      const handleClickShowPassword = () => {
        setShowHide(!showPassword);
      };
    
      const handleMouseDownPassword = (event) => {
        event.preventDefault();
      };

      const [age, setAge] = React.useState('');

      const handleClose = () => {
        handleChange_almacenes(false);
      };

     
    
  
    
      
      return (
       <div>
           
           <Container  component="main" maxWidth="sm">
          
          
          <Paper className={classes.paperInside}  >
            <div  >
                                        <Grid container justify="center" alignItems="center" >
                                        <Typography component="h5" variant="h6"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                                              Registrar
                                            </Typography>
                                        </Grid>
                                       
                <Formik
                initialValues={{ codigo: '',nombre: '', tipo: '',direccion: '', cp: '', colonia: ''}}
                    validate={values => {
                        const errors = {};
                        if (!values.codigo) {
                          errors.codigo = 'Campo Requerido.';
                       } else if (!/^[A-Z0-9]{2,}$/i.test(values.codigo)) {
                         errors.codigo = 'Solo letras y Numeros.';
                         }

                        if (!values.nombre) {
                            errors.nombre = 'Campo Requerido.';
                        } 
                        if (!values.tipo) {
                            errors.tipo = 'Campo Requerido.';
                        } 
                        if (!values.direccion) {
                            errors.direccion = 'Campo Requerido.';
                        } 
                        if (!values.cp) {
                          errors.cp = 'Campo Requerido.';
                      } else if (!/^[0-9]{4,}$/i.test(values.cp)) {
                        errors.cp = 'Solo Numeros o codigo Incorrecto';
                        }
                      if (!values.colonia) {
                          errors.colonia = 'Campo Requerido.';
                      } 

                     
                        
                        

                        return errors;
                    }}
                    onSubmit={(values, { setSubmitting }) => {
                     
                        register(values);
                        console.log(values)
                       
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
                            <Form onSubmit={handleSubmit} className={classes.form}  autoComplete="off">
                            
                                      <div>
                                                <Grid container >
                                                <Grid item xs={12} >
                                                      
                                                      <TextField
                                                                       label="Codigo"
                                                                       name="codigo"
                                                                       variant="outlined"
                                                                       fullWidth
                                                                       autoFocus
                                                                       className={classes.textField}
                                                                       value={values.codigo}
                                                                       onChange={handleChange}
                                                                       onKeyPress={(e) => validaAlpha(e)}
                                                                       onBlur={handleBlur}
                                                                       helperText={(errors.codigo && touched.codigo) && errors.codigo}
                                                                       margin="normal"
                                                                       error={(errors.codigo && touched.codigo) && errors.codigo}
                                                                    />
                                               </Grid>
                                                <Grid item xs={12} sm={6}>
                                                      
                                                       <TextField
                                                                        label="Descripcion"
                                                                        name="nombre"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        className={classes.textField}
                                                                        value={values.nombre}
                                                                        onChange={handleChange}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.nombre && touched.nombre) && errors.nombre}
                                                                        margin="normal"
                                                                        error={(errors.nombre && touched.nombre) && errors.nombre}
                                                                     />
                                                </Grid>
                                                <Grid item xs={12} sm={6}>
                                                      
                                                       <TextField
                                                                        label="Codigo Postal"
                                                                        name="cp"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        className={classes.textField}
                                                                        value={values.cp}
                                                                        onChange={handleChange}
                                                                        onKeyPress={(e) => validaNumeros(e)}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.cp && touched.cp) && errors.cp}
                                                                        margin="normal"
                                                                        error={(errors.cp && touched.cp) && errors.cp}
                                                                     />
                                                </Grid>
                                                <Grid item xs={12} sm={6}>
                                                      
                                                       <TextField
                                                                        label="Colonia"
                                                                        name="colonia"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        className={classes.textField}
                                                                        value={values.colonia}
                                                                        onChange={handleChange}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.colonia && touched.colonia) && errors.colonia}
                                                                        margin="normal"
                                                                        error={(errors.colonia && touched.colonia) && errors.colonia}
                                                                     />
                                                </Grid>
                                                <Grid item xs={12}>
                                                      <TextField
                                                        name="direccion"
                                                        label="Direccion"
                                                        variant="outlined"
                                                        fullWidth
                                                        className={classes.textField}
                                                        value={values.direccion}
                                                        onChange={handleChange}
                                                        onBlur={handleBlur}
                                                        helperText={(errors.direccion && touched.direccion) && errors.direccion}
                                                        margin="normal"
                                                        error={(errors.direccion && touched.direccion) && errors.direccion}
                                                      />
                                                    </Grid>
                                                    <Grid item xs={12}  sm={6}>
                                                      {/* <TextField
                                                        name="tipo"
                                                        label="Tipo Almacen"
                                                        variant="outlined"
                                                        fullWidth
                                                        className={classes.textField}
                                                        value={values.tipo}
                                                        onChange={handleChange}
                                                        onBlur={handleBlur}
                                                        helperText={(errors.tipo && touched.tipo) && errors.tipo}
                                                        margin="normal"
                                                        error={(errors.tipo && touched.tipo) && errors.tipo}
                                                      /> */}
                                                      <FormControl variant="outlined" className={classes.formControl} fullWidth>
                                                          <InputLabel id="tipo-label">Tipo Almacen</InputLabel>
                                                          <Select
                                                            labelId="tipo-label"
                                                            // onChange={handleChange}
                                                            name="tipo"
                                                            label="Tipo Almacen"
                                                            value={values.tipo}
                                                            onChange={handleChange}
                                                            onBlur={handleBlur}
                                                            helperText={(errors.tipo && touched.tipo) && errors.tipo}
                                                            margin="normal"
                                                            error={(errors.tipo && touched.tipo) && errors.tipo}
                                                          >
                                                            <MenuItem value="">
                                                              <em>Ninguno</em>
                                                            </MenuItem>
                                                            
                                                              <MenuItem value={"TIENDA"}>TIENDA</MenuItem>  
                                                              <MenuItem value={"VENTA"}>VENTA</MenuItem>  
                                                              <MenuItem value={"MERMAS"}>MERMA</MenuItem>  
                                                          </Select>
                                                        </FormControl>
                                                    </Grid>
                                              
                                                    <Grid item xs={12}  sm={6}>
                                                  
                                                      <TextField
                                                        name="fecha"
                                                        label="Fecha Creacion"
                                                        variant="outlined"
                                                        fullWidth
                                                        disabled
                                                        className={classes.textField}
                                                        defaultValue={_today()}
                                                        type="date"
                                                        onChange={handleChange}
                                                        onBlur={handleBlur}
                                                        helperText={(errors.fecha && touched.fecha) && errors.fecha}
                                                        margin="normal"
                                                        error={(errors.fecha && touched.fecha) && errors.fecha}
                                                      />
                                                    </Grid>
                                                   
                                                   
                                                    
                                                    </Grid>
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
                                                      type="submit"
                                                      style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff', width: '100%' }}
                                                      className={classes.button}
                                                    >
                                                      Guardar
                                                    </Button>
                                                  </div>
                                               
                                    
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