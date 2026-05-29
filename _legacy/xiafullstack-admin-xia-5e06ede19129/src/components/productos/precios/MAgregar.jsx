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
import React, { useEffect } from 'react';
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../../actions/Productos/precios/ModalPreciosAction";
import Divider from '@material-ui/core/Divider';
import Autocomplete from '@material-ui/lab/Autocomplete';



 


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
  const MAgregar =({ handleChange_precios, register,user, productos,productos_precio_selected, backdrop }) => {
    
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

      useEffect(() => {
        backdrop(false);
        //_get_productos_precio();
        //backdrop(false);
      }, []);
      
      const handleClickShowPassword = () => {
        //setValues({ ...values, showPassword: !values.showPassword });
        setShowHide(!showPassword);
      };
    
      const handleMouseDownPassword = (event) => {
        event.preventDefault();
      };

      const [age, setAge] = React.useState('');

      const handleClose = () => {
        handleChange_precios(false);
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
                                               Registrar Precio de Articulo {productos_precio_selected.producCodigo } 
                                            </Typography>
                                        </Grid>

                    
                <Formik
                initialValues={{ id:'', codigo: '', desccorta: '',pcosto: '', pventa: '',pdesc:'',impdesc:'', item: productos_precio_selected }}
                    validate={values => {
                        const errors = {};
                      //   if (!values.codigo) {
                      //     errors.codigo = 'Campo Requerido.';
                      // }
                      // if (!values.desccorta) {
                      //   errors.desccorta = 'Campo Requerido.';
                      // } 
                        if (!values.pcosto) {
                          errors.pcosto = 'Campo Requerido.';
                       } else if (!/^[0-9.]{1,}$/i.test(values.pcosto)) {
                         errors.pcosto = 'Solo Numeros.';
                         }
                         if (!values.pventa) {
                          errors.pventa = 'Campo Requerido.';
                       } else if (!/^[0-9.]{1,}$/i.test(values.pventa)) {
                         errors.pventa = 'Solo Numeros.';
                         }

                         if (!values.pdesc) {
                          errors.pdesc = 'Campo Requerido.';
                       } else if (!/^[0-9.]{1,}$/i.test(values.pdesc)) {
                         errors.pdesc = 'Solo Numeros.';
                         }

                         if (!values.impdesc) {
                          errors.impdesc = 'Campo Requerido.';
                       } else if (!/^[0-9.]{1,}$/i.test(values.impdesc)) {
                         errors.impdesc = 'Solo Numeros.';
                         }
                        //  {
                        //   "idListaPrecio":values.idListaPrecio,
                        //   "precioCosto":values.pcosto,
                        //   "precioVta":values.pventa,
                        //   "porcentajeDescuento":values.pdesc,
                        //   "importeDescuento":values.impdesc,
                        //   "sControl":"1",
                        //   "sUsuario":user.sysusrNombre
                        //   }
                      //   if (!values.descripcion) {
                      //       errors.descripcion = 'Campo Requerido.';
                      //   } 
                      //   if (!values.umedida) {
                      //       errors.umedida = 'Campo Requerido.';
                      //   } 
                      //   if (!values.fabricante) {
                      //       errors.fabricante = 'Campo Requerido.';
                      //   } 
                      //   if (!values.marca) {
                      //     errors.marca = 'Campo Requerido.';
                      //   }
                      // } else if (!/^[0-9]{4,}$/i.test(values.cp)) {
                      //   errors.cp = 'Solo Numeros o codigo Incorrecto';
                      //   }
                        // if (!values.presentacion) {
                        //       errors.presentacion = 'Campo Requerido.';
                        // } 
                        // if (!values.segmento) {
                        //     errors.segmento = 'Campo Requerido.';
                        // } 
                      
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



                                              {/*    <Grid item xs={12}  >
                                                   
                                                      <Autocomplete
                                                                freeSolo
                                                                id="free-solo-2-demo"
                                                                disableClearable
                                                                options={productos.map((option) =>option.id+"-"+option.producDesccorta)}
                                                                renderInput={(params) => (
                                                                  <TextField
                                                                    {...params}
                                                                    label="Articulos"
                                                                    name="desccorta"
                                                                    margin="normal"
                                                                    variant="outlined"
                                                                    className={classes.textField}
                                                                    InputProps={{ ...params.InputProps, type: 'search' }}
                                                                    helperText={(errors.desccorta && touched.desccorta) && errors.desccorta}
                                                                    error={(errors.desccorta && touched.desccorta) && errors.desccorta}
                                                                  />
                                                                )}
                                                                onChange={(event,val) =>{ 
                                                                  const listValues = val.split('-')
                                                                  setFieldValue("id", listValues.length > 0 ?listValues[0] : '');
                                                                  setFieldValue("desccorta", listValues.length > 0 ?listValues[1] : '');}}
                                                              />
                                                              
                                                              </Grid> */}
                                    {/* <Grid container justify="center" alignItems="center" >
                                        <Typography component="h5" variant="h6"   style={{ marginTop: '25px', marginBottom: '5px' }}>
                                              Registrar Precios
                                            </Typography>
                                        </Grid> */}
                                                              <Divider />
      {/*
                                                      <TextField
                                                                       label="Busqueda por id"
                                                                       name="busqueda"
                                                                       variant="outlined"
                                                                       fullWidth
                                                                       autoFocus
                                                                       className={classes.textField}
                                                                       value={values.codbarras}
                                                                       onChange={handleChange}
                                                                       onBlur={handleBlur}
                                                                       helperText={(errors.codbarras && touched.codbarras) && errors.codbarras}
                                                                       margin="normal"
                                                                       error={(errors.codbarras && touched.codbarras) && errors.codbarras}
                                                                    />
                                                     </Grid>
                                                <Grid item xs={12} sm={6}>
                                                      
                                                      <TextField
                                                                       label="Codigo"
                                                                       name="codigo"
                                                                       variant="outlined"
                                                                       fullWidth
                                                                       disabled
                                                                       className={classes.textField}
                                                                       value={values.codigo}
                                                                       onChange={handleChange}
                                                                       onBlur={handleBlur}
                                                                       helperText={(errors.codigo && touched.codigo) && errors.codigo}
                                                                       margin="normal"
                                                                       error={(errors.codigo && touched.codigo) && errors.codigo}
                                                                    />
                                               </Grid>
                                                <Grid item xs={12} sm={6}>
                                                      
                                                       <TextField
                                                                        label="Descripcion corta"
                                                                        name="desccorta"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        disabled
                                                                        className={classes.textField}
                                                                        value={values.desccorta}
                                                                        onChange={handleChange}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.desccorta && touched.desccorta) && errors.desccorta}
                                                                        margin="normal"
                                                                        error={(errors.desccorta && touched.desccorta) && errors.desccorta}
                                                                     />
                                                </Grid> */}
                                                <Grid item xs={12} sm={6}>
                                                      
                                                      <TextField
                                                                       label="Precio Costo"
                                                                       name="pcosto"
                                                                       variant="outlined"
                                                                       fullWidth
                                                                       
                                                                       className={classes.textField}
                                                                       value={values.pcosto}
                                                                       onChange={handleChange}
                                                                       onBlur={handleBlur}
                                                                       helperText={(errors.pcosto && touched.pcosto) && errors.pcosto}
                                                                       margin="normal"
                                                                       error={(errors.pcosto && touched.pcosto) && errors.pcosto}
                                                                    />
                                               </Grid>
                                                <Grid item xs={12} sm={6}>
                                                      
                                                       <TextField
                                                                        label="Precio Venta"
                                                                        name="pventa"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        
                                                                        className={classes.textField}
                                                                        value={values.pventa}
                                                                        onChange={handleChange}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.pventa && touched.pventa) && errors.pventa}
                                                                        margin="normal"
                                                                        error={(errors.pventa && touched.pventa) && errors.pventa}
                                                                     />
                                                </Grid>
                                                <Grid item xs={12} sm={6}>
                                                      
                                                      <TextField
                                                                       label="Porcentaje Descuento"
                                                                       name="pdesc"
                                                                       variant="outlined"
                                                                       fullWidth
                                                                       
                                                                       className={classes.textField}
                                                                       value={values.pdesc}
                                                                       onChange={handleChange}
                                                                       onBlur={handleBlur}
                                                                       helperText={(errors.pdesc && touched.pdesc) && errors.pdesc}
                                                                       margin="normal"
                                                                       error={(errors.pdesc && touched.pdesc) && errors.pdesc}
                                                                    />
                                               </Grid>
                                                <Grid item xs={12} sm={6}>
                                                      
                                                       <TextField
                                                                        label="Importe Descuento"
                                                                        name="impdesc"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        
                                                                        className={classes.textField}
                                                                        value={values.impdesc}
                                                                        onChange={handleChange}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.impdesc && touched.impdesc) && errors.impdesc}
                                                                        margin="normal"
                                                                        error={(errors.impdesc && touched.impdesc) && errors.impdesc}
                                                                     />
                                                </Grid>
                                                    {/* <Grid item xs={12} >
                                                      
                                                       <TextField
                                                                        label="Precio"
                                                                        name="precio"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        className={classes.textField}
                                                                        value={values.precio}
                                                                        onChange={handleChange}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.precio && touched.precio) && errors.precio}
                                                                        margin="normal"
                                                                        error={(errors.precio && touched.precio) && errors.precio}
                                                                        InputProps={{
                                                                          startAdornment: <InputAdornment position="start">$</InputAdornment>,
                                                                        }}
                                                                     />
                                                      </Grid> */}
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
                                                                     /> */}
                                                      {/* <FormControl variant="outlined" className={classes.formControl} fullWidth>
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
                                                        </FormControl> */}
                                                        {/* </Grid> */}
                                                    </React.Fragment>

                                      </Grid>

                                                {/* <Grid container spacing={2} >
                                                <Grid item xs={12} sm={6}>
                                                      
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
                                                    <Grid item xs={12}>
                                                      <TextField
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
                                                      />
                                                    </Grid>
                                             
                                              */}
                                                {/* <Grid item xs={12}>
                                                      <FormControl variant="outlined" className={classes.formControl} fullWidth>
                                                          <InputLabel id="demo-simple-select-outlined-label">Tipo</InputLabel>
                                                          <Select
                                                            labelId="demo-simple-select-outlined-label"
                                                            // onChange={handleChange}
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
                                                            <MenuItem value={1}>Cedis</MenuItem>
                                                            <MenuItem value={2}>Principal</MenuItem>
                                                            <MenuItem value={3}>POS</MenuItem>
                                                          </Select>
                                                        </FormControl> */}
                                                    {/* <TextField
                                                      label="Apellido Paterno"
                                                      name="apepat"
                                                      variant="outlined"
                                                      fullWidth
                                                      className={classes.textField}
                                                      value={values.apepat}
                                                      onChange={handleChange}
                                                      onBlur={handleBlur}
                                                      helperText={(errors.apepat && touched.apepat) && errors.apepat}
                                                      margin="normal"
                                                      error={(errors.apepat && touched.apepat) && errors.apepat}
                                                        /> */}
                                                {/* </Grid> */}

                                                   
                                                      {/* <Grid item xs={12} sm={6}>
                                                      <TextField
                                                      label="Apellido Materno"
                                                      name="apemat"
                                                      variant="outlined"
                                                      fullWidth
                                                      className={classes.textField}
                                                      value={values.apemat}
                                                      onChange={handleChange}
                                                      onBlur={handleBlur}
                                                      helperText={(errors.apemat && touched.apemat) && errors.apemat}
                                                      error={(errors.apemat && touched.apemat) && errors.apemat}
                                                      margin="normal"
                                                  />
                                                  
                                                </Grid> */}
                                                      {/* <Grid item xs={12} sm={6} >
                                                <TextField
                                                                        label="email"
                                                                        name="email"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        
                                                                        className={classes.textField}
                                                                        value={values.email}
                                                                        onChange={handleChange}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.email && touched.email) && errors.email}
                                                                        error={(errors.email && touched.email) && errors.email}
                                                                        margin="normal"
                                                                        
                                                                        
                                                                    />
                                                   
                                                  
                                                </Grid> */}
                                                      {/* <Grid item xs={12} sm={6} > */}
                                                {/* <TextField
                                                  label="Contraseña"
                                                  name="password"
                                                  type="password"
                                                  variant="outlined"
                                                  fullWidth
                                                  className={classes.textField}
                                                  value={values.password}
                                                  onChange={handleChange}
                                                  onBlur={handleBlur}
                                                  helperText={(errors.password && touched.password) && errors.password}
                                                  error={(errors.password && touched.password) && errors.password}
                                                  margin="normal"
                                                  
                                              /> */}
                                                   {/* <OutlinedInput
                                                id="formHelperText-password"
                                                name="password"
                                                type={showPassword ? 'text' : 'password'}
                                                variant="outlined"
                                                
                                                placeholder="Contraseña"
                                                className={classes.textField2}
                                                value={values.password}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                helperText={(errors.password && touched.password) && errors.password}
                                                
                                                error={(errors.password && touched.password) && errors.password}
                                                endAdornment={
                                                <InputAdornment position="end">
                                                    <IconButton
                                                    aria-label="toggle password visibility"
                                                    onClick={handleClickShowPassword}
                                                    onMouseDown={handleMouseDownPassword}
                                                    edge="end"
                                                    >
                                                    {showPassword ? <Visibility /> : <VisibilityOff />}
                                                    </IconButton>
                                                </InputAdornment>
                                                }
                                                
                                            />
                                            <FormHelperText id="formHelperText-password" className={classes.helperText}>{(errors.password && touched.password) && errors.password}</FormHelperText>
                                                  
                                                </Grid> */}
                                                      {/* <Grid item xs={12} sm={6} >
                                                
                                                <TextField
                                                label="Confirmar Contraseña"
                                                name="confirmpassword"
                                                type="password"
                                                variant="outlined"
                                                fullWidth
                                                className={classes.textField}
                                                value={values.confirmpassword}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                helperText={(errors.confirmpassword && touched.confirmpassword) && errors.confirmpassword}
                                                error={(errors.confirmpassword && touched.confirmpassword) && errors.confirmpassword}
                                                margin="normal"
                                                
                                            />
                                                </Grid> */}
                                                    
                                                    {/* </Grid> */}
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