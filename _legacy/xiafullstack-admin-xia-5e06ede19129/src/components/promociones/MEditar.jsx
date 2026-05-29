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
import { mapDispatchToProps, mapStateToProps } from "../../actions/Productos/promociones/ModalProductosAction";

import FormLabel from '@material-ui/core/FormLabel';
import FormGroup from '@material-ui/core/FormGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import FormHelperText from '@material-ui/core/FormHelperText';
import Switch from '@material-ui/core/Switch';


 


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
  const MEditar =({ handleChange_productos, producto_selected, _update, backdrop,
    user, usuario_selected }) => {
    
      const classes = useStyles();
      const [showPassword, setShowHide] = React.useState(false);
      const [activeStep, setActiveStep] = React.useState(0);
      const [tipo, setTipo] = React.useState([{id:1,nombre: 'Descuento'},{id:2,nombre: 'Regalo'}]);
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
        handleChange_productos(false);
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
                                              Duplicar Promocion
                                            </Typography>
                                        </Grid>
                                       
                <Formik
                 initialValues={{ tipo: 1,descripcion: producto_selected.descripcion,vigenciaini: producto_selected.vigenciaini,
                   vigenciafin: producto_selected.vigenciafin, plataforma: producto_selected.plataforma, pv: producto_selected.pv
                  }}
                 validate={values => {
                     const errors = {};
                    /*  if (!values.codigo) {
                       errors.codigo = 'Campo Requerido.';
                    } else if (!/^[A-Z0-9]{2,}$/i.test(values.codigo)) {
                      errors.codigo = 'Solo letras y Numeros.';
                      }
                   if (!values.nombre) {
                       errors.nombre = 'Campo Requerido.';
                   } 
                    //  if (!values.password) {
                    //      errors.password = 'Campo Requerido.';
                    //  } 
                   
                     if (!values.user) {
                      errors.user = 'Campo Requerido.';
                  }  */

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
                        backdrop(true);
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
                                                <Grid item xs={12} >
                                                      
                                                <FormControl variant="outlined" className={classes.formControl} fullWidth>
                                                          <InputLabel id="tipo-label">Tipo</InputLabel>
                                                          <Select
                                                            labelId="tipo-label"
                                                            // onChange={handleChange}
                                                            className={classes.textField}
                                                            name="tipo"
                                                            label="Tipo"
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
                                                            {tipo.map((row) => (
                                                              <MenuItem value={row.id}>{row.nombre}</MenuItem>  
                                                            ))}
                                                          </Select>
                                                        </FormControl>
                                                        
                                               </Grid>
                                                <Grid item xs={12} >
                                                      
                                                       <TextField
                                                                        label="Descripcion"
                                                                        name="descripcion"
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
                                                <Grid item xs={6} >
                                                <TextField
                                                    id="vigenciaini"
                                                    label="Vigencia Inicio"
                                                    type="date"
                                                    name="vigenciaini"
                                                    value={values.vigenciaini}
                                                    defaultValue="2022-05-17"
                                                    className={classes.textField}
                                                    InputLabelProps={{
                                                      shrink: true,
                                                    }}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    helperText={(errors.vigenciaini && touched.vigenciaini) && errors.vigenciaini}
                                                    margin="normal"
                                                    error={(errors.vigenciaini && touched.vigenciaini) && errors.vigenciaini}
                                                  />
                                                      {/*  <TextField
                                                                        label="User Name"
                                                                        name="user"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        className={classes.textField}
                                                                        value={values.user}
                                                                        onChange={handleChange}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.user && touched.user) && errors.user}
                                                                        margin="normal"
                                                                        error={(errors.user && touched.user) && errors.user}
                                                                     /> */}
                                                </Grid>
                                                <Grid item xs={6}>
                                                <TextField
                                                    id="vigenciafin"
                                                    label="Vigencia Fin"
                                                    name="vigenciafin"
                                                    value={values.vigenciafin}
                                                    type="date"
                                                    defaultValue="2022-05-17"
                                                    className={classes.textField}
                                                    InputLabelProps={{
                                                      shrink: true,
                                                    }}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    helperText={(errors.vigenciafin && touched.vigenciafin) && errors.vigenciafin}
                                                    margin="normal"
                                                    error={(errors.vigenciafin && touched.vigenciafin) && errors.vigenciafin}
                                                  />
                                                    {/*   <TextField
                                                        name="password"
                                                        label="Password"
                                                        variant="outlined"
                                                        fullWidth
                                                        className={classes.textField}
                                                        value={values.password}
                                                        onChange={handleChange}
                                                        onBlur={handleBlur}
                                                        helperText={(errors.password && touched.password) && errors.password}
                                                        margin="normal"
                                                        error={(errors.password && touched.password) && errors.password}
                                                      /> */}
                                                    </Grid>
                                                    <Grid item xs={6}>
                                               
                                                    <FormControl component="fieldset" paddingTop='20px'>
                                                        <FormLabel component="legend">Visible:</FormLabel>
                                                        <FormGroup>
                                                          <FormControlLabel
                                                            control={<Switch checked={values.plataforma} onChange={handleChange} name="plataforma" />}
                                                            label="Plataforma"
                                                          />
                                                          <FormControlLabel
                                                            control={<Switch checked={values.pv} onChange={handleChange} name="pv" />}
                                                            label="Punto de Venta"
                                                          />
                                                        {/*   <FormControlLabel
                                                            control={<Switch checked={state.antoine} onChange={handleChange} name="antoine" />}
                                                            label="Antoine Llorca"
                                                          /> */}
                                                        </FormGroup>
                                                        {/* <FormHelperText>Be careful</FormHelperText> */}
                                                      </FormControl>
                                                    </Grid>
                                                 
                                                    {/* <Grid item xs={12} sm={6}>
                                                      
                                                       <TextField
                                                                        label="Codigo de Barras"
                                                                        name="codbarras"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        className={classes.textField}
                                                                        value={values.codbarras}
                                                                        onChange={handleChange}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.codbarras && touched.codbarras) && errors.codbarras}
                                                                        margin="normal"
                                                                        error={(errors.codbarras && touched.codbarras) && errors.codbarras}
                                                                     />
                                                      </Grid> */}
                                                    {/*   <Grid item xs={12} sm={6}>
                                                      <FormControl variant="outlined" className={classes.formControl} fullWidth>
                                                          <InputLabel id="umedida-label">Unidad de Medida</InputLabel>
                                                          <Select
                                                            labelId="umedida-label"
                                                            // onChange={handleChange}
                                                            name="umedida"
                                                            label="Unidad de Medida"
                                                            value={values.umedida}
                                                            onChange={handleChange}
                                                            onBlur={handleBlur}
                                                            helperText={(errors.umedida && touched.umedida) && errors.umedida}
                                                            margin="normal"
                                                            error={(errors.umedida && touched.umedida) && errors.umedida}
                                                          >
                                                            <MenuItem value="">
                                                              <em>Ninguno</em>
                                                            </MenuItem>
                                                            {unidades.map((row) => (
                                                              <MenuItem value={row.id}>{row.proundDescripcion}</MenuItem>  
                                                            ))}
                                                          </Select>
                                                        </FormControl>
                                                        </Grid> */}
                                                    </React.Fragment>
                                               {/*  <Grid item xs={12} >
                                                      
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
                                                <Grid item xs={12} >
                                                      
                                                       <TextField
                                                                        label="Nombre"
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
                                                <Grid item xs={12} >
                                                      
                                                       <TextField
                                                                        label="User Name"
                                                                        name="user"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        className={classes.textField}
                                                                        value={values.user}
                                                                        onChange={handleChange}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.user && touched.user) && errors.user}
                                                                        margin="normal"
                                                                        error={(errors.user && touched.user) && errors.user}
                                                                     />
                                                </Grid>
                                                <Grid item xs={12}>
                                                      <TextField
                                                        name="password"
                                                        label="Password"
                                                        variant="outlined"
                                                        fullWidth
                                                        className={classes.textField}
                                                        value={values.password}
                                                        onChange={handleChange}
                                                        onBlur={handleBlur}
                                                        helperText={(errors.password && touched.password) && errors.password}
                                                        margin="normal"
                                                        error={(errors.password && touched.password) && errors.password}
                                                      />
                                                    </Grid> */}
                                                   
                                                     
                                        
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