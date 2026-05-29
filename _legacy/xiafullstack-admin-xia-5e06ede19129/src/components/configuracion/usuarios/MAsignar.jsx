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
import React, {useEffect} from "react";
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../../actions/Configuracion/usuarios/ModalUsuariosAction";
import Autocomplete from '@material-ui/lab/Autocomplete';
import { validaAlpha, validaNumeros } from "./../../../Utils/Validator";



 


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
  const MAsignar =({ handleChange_productos, asignar_alm, segmentos,
    marcas,
    presentacion,
    unidades,
    fabricantes,user, almacenes, get_almacenes, backdrop, _get_alm_usr, usuario_selected }) => {
    
      const classes = useStyles();
      const [showPassword, setShowHide] = React.useState(false);
      const [activeStep, setActiveStep] = React.useState(0);

      
    useEffect(() => {
      console.log("Entra modal");
      backdrop(true);
      get_almacenes();
    },  []);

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
           
           <Container >
          
           
          <Paper>
            <div  >
                                        <Grid container justify="center" alignItems="center" >
                                        <Typography component="h5" variant="h6"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                                              Asignar Almacen
                                            </Typography>
                                        </Grid>
                                        <Grid container justify="center" alignItems="center" >
                                        <Typography component="subtitle" variant="subtitle"   style={{ marginTop: '2px', marginBottom: '1px' }}>
                                        Usuario seleccionado: {usuario_selected.sUsuario}
                                            </Typography>
                                        </Grid>

                    
                <Formik
                initialValues={{ id:'', codigo: '', desccorta: '', grupo: ''}}
                    validate={values => {
                        const errors = {};
                        if (!values.desccorta) {
                          errors.desccorta = 'Campo Requerido.';
                        } 
                      //   if (!values.codigo) {
                      //     errors.codigo = 'Campo Requerido.';
                      //  } else if (!/^[A-Z0-9]{2,}$/i.test(values.codigo)) {
                      //    errors.codigo = 'Solo letras y Numeros.';
                      //    }
                      if (!values.grupo) {
                          errors.grupo = 'Campo Requerido.';
                      } 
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
                        //asignar_alm(values);
                        //props.closeModal();
                        //handleNext();
                       //openAlert("Registro Exitoso");
                        //close_modal_asignar_alm();
                      //  setTimeout(() => {
                        asignar_alm(values,usuario_selected);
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
                            setFieldValue
                        }) => (
                            <Form onSubmit={handleSubmit} className={classes.form} autoComplete="off">
                            
                                      <div>
                                      <Grid container >
                                         {/* {(() => { 
                                          // switch (activeStep) {
                                          // case 0:
                                          //     return (*/}
                                                {/* <React.Fragment> */}
                                               {/*  <Grid item xs={12} sm={6}>
                                                      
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
                                                                        label="Descripcion corta"
                                                                        name="desccorta"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        className={classes.textField}
                                                                        value={values.desccorta}
                                                                        onChange={handleChange}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.desccorta && touched.desccorta) && errors.desccorta}
                                                                        margin="normal"
                                                                        error={(errors.desccorta && touched.desccorta) && errors.desccorta}
                                                                     />
                                                </Grid> */}
                                                <Grid item xs={12}>
                                                <FormControl variant="outlined" className={classes.formControl} fullWidth>
                                                <Autocomplete
                                                                freeSolo
                                                                id="free-solo-2-demo"
                                                                disableClearable
                                                                options={almacenes.map((option) =>option.id_store+"-"+option.description)}
                                                                renderInput={(params) => (
                                                                  <TextField
                                                                    {...params}
                                                                    label="Almacenes"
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
                                                          {/* <InputLabel id="umedida-label">Almacen</InputLabel> */}
                                                          {/* <Select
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
                                                            {almacenes.map((row) => (
                                                              <MenuItem value={row.id_store}>{row.id_store +"-"+row.description}</MenuItem>  
                                                            ))}
                                                          </Select> */}
                                                        </FormControl>
                                                      {/* <TextField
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
                                                      /> */}
                                                    </Grid>
                                                    <Grid item xs={12}>
                                                    <FormControl variant="outlined" className={classes.formControl} fullWidth>
                                                       <TextField
                                                                        label="Grupo de Almacenes"
                                                                        name="grupo"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        className={classes.textField}
                                                                        value={values.grupo}
                                                                        onChange={handleChange}
                                                                        onKeyPress={(e) => validaNumeros(e)}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.grupo && touched.grupo) && errors.grupo}
                                                                        margin="normal"
                                                                        error={(errors.grupo && touched.grupo) && errors.grupo}
                                                                     />
                                                                     </FormControl>
                                                </Grid>
                                                   {/*  <Grid item xs={12} sm={6}>
                                                      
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
                                                      {/* <Grid item xs={12} sm={6}>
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
                                        {/*             </React.Fragment>);
                                          case 1:
                                              return (
                                                <React.Fragment> */}
                                                {/*   <Grid item xs={12} sm={6}>
                                                      <FormControl variant="outlined" className={classes.formControl} fullWidth>
                                                          <InputLabel id="fabricante-label">Fabricante</InputLabel>
                                                          <Select
                                                            labelId="fabricante-label"
                                                            // onChange={handleChange}
                                                            name="fabricante"
                                                            label="Fabricante"
                                                            value={values.fabricante}
                                                            onChange={handleChange}
                                                            onBlur={handleBlur}
                                                            helperText={(errors.fabricante && touched.fabricante) && errors.fabricante}
                                                            margin="normal"
                                                            error={(errors.fabricante && touched.fabricante) && errors.fabricante}
                                                          >
                                                            <MenuItem value="">
                                                              <em>Ninguno</em>
                                                            </MenuItem>
                                                            {fabricantes.map((row) => (
                                                              <MenuItem value={row.id}>{row.profteDescripcion}</MenuItem>  
                                                            ))}
                                                          </Select>
                                                        </FormControl>
                                                        </Grid>
                                                        <Grid item xs={12} sm={6}>
                                                      <FormControl variant="outlined" className={classes.formControl} fullWidth>
                                                          <InputLabel id="marca-label">Marca</InputLabel>
                                                          <Select
                                                            labelId="marca-label"
                                                            // onChange={handleChange}
                                                            name="marca"
                                                            label="Marca"
                                                            value={values.marca}
                                                            onChange={handleChange}
                                                            onBlur={handleBlur}
                                                            helperText={(errors.marca && touched.marca) && errors.marca}
                                                            margin="normal"
                                                            error={(errors.marca && touched.marca) && errors.marca}
                                                          >
                                                            <MenuItem value="">
                                                              <em>Ninguno</em>
                                                            </MenuItem>
                                                            {marcas.map((row) => (
                                                              <MenuItem value={row.id}>{row.promarDescripcion}</MenuItem>  
                                                            ))}
                                                          </Select>
                                                        </FormControl>
                                                        </Grid>
                                                        <Grid item xs={12} sm={6}>
                                                      <FormControl variant="outlined" className={classes.formControl} fullWidth>
                                                          <InputLabel id="presentacion-label">Presentacion</InputLabel>
                                                          <Select
                                                            labelId="presentacion-label"
                                                            // onChange={handleChange}
                                                            name="presentacion"
                                                            label="Presentacion"
                                                            value={values.presentacion}
                                                            onChange={handleChange}
                                                            onBlur={handleBlur}
                                                            helperText={(errors.presentacion && touched.presentacion) && errors.presentacion}
                                                            margin="normal"
                                                            error={(errors.presentacion && touched.presentacion) && errors.presentacion}
                                                          >
                                                            <MenuItem value="">
                                                              <em>Ninguno</em>
                                                            </MenuItem>
                                                            {presentacion.map((row) => (
                                                              <MenuItem value={row.id}>{row.propreDescripcion}</MenuItem>  
                                                            ))}
                                                          </Select>
                                                        </FormControl>
                                                        </Grid>
                                                        <Grid item xs={12} sm={6}>
                                                      <FormControl variant="outlined" className={classes.formControl} fullWidth>
                                                          <InputLabel id="segmento-label">Segmento</InputLabel>
                                                          <Select
                                                            labelId="segmento-label"
                                                            // onChange={handleChange}
                                                            name="segmento"
                                                            label="Segmento"
                                                            value={values.segmento}
                                                            onChange={handleChange}
                                                            onBlur={handleBlur}
                                                            helperText={(errors.segmento && touched.segmento) && errors.segmento}
                                                            margin="normal"
                                                            error={(errors.segmento && touched.segmento) && errors.segmento}
                                                          >
                                                            <MenuItem value="">
                                                              <em>Ninguno</em>
                                                            </MenuItem>
                                                            {segmentos.map((row) => (
                                                              <MenuItem value={row.id}>{row.prosegDescripcion}</MenuItem>  
                                                            ))}
                                                          </Select>
                                                        </FormControl>
                                                        </Grid> */}
                                    {/*           </React.Fragment>);
                                          // case 2:
                                          // return (
                                          //   <React.Fragment>
                                          // </React.Fragment>); */}

                                       {/*    default:
                                              throw new Error('Unknown step');
                                          }
                                      })()} */}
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
                                          {/*   {activeStep !== 0 && (
                                                  
                                                  <Button onClick={handleBack} className={classes.button}>
                                                    Atras
                                                  </Button>
                                                
                                              )}
                                              {activeStep === 0 && ( */}
                                               <Button  variant="outlined" className={classes.button} 
                                                      type="button"
                                                      onClick={handleClose}
                                                      style={{ textTransform: "none", backgroundColor: '#d9534f' ,color: '#fff', width: '100%' }} 
                                                      >
                                                        Cancelar
                                                      </Button>
                                                    {/*   )} */}
                                            </Grid>
                                            <Grid item>
                                          {/*   {activeStep  !== 1 && (
                                                  
                                                  <Button
                                                  variant="contained"
                                                  color="primary"
                                                  onClick={handleNext}
                                                  className={classes.button}
                                                  style={{ textTransform: "none", color: '#fff' }} 
                                                >
                                                  Siguiente
                                                </Button>
                                                
                                              )}
                                            {activeStep  === 1 && ( */}
                                                  
                                                  <Button 
                                                  variant="contained" 
                                                  type="submit" 
                                                  className={classes.button} 
                                                  style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff' }} 
                                                  disabled={isSubmitting}>GUARDAR</Button>
                                                
                                            {/*   )} */}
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


export default connect(mapStateToProps, mapDispatchToProps)(MAsignar)