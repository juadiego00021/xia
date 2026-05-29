import React from 'react';
import {TextField,Checkbox,FormControlLabel } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import Button from '@material-ui/core/Button';
import { Card } from '@material-ui/core';
import CardContent from "@material-ui/core/CardContent";
import Typography from "@material-ui/core/Typography";
import PersonAddIcon from '@material-ui/icons/PersonAdd';
import { Form, Formik } from 'formik';
import { connect } from "react-redux"
import axios from 'axios';
import { DUMMY_IMAGES,BASEURL_IMGS, BASEURL2 } from "../data";
import {ADD_CLIENTE} from '../actions/ActionMain';

//import { Button, TextField,FormControlLabel, Checkbox } from "@material-ui/core";
import Grid from "@material-ui/core/Grid";

const useStyles = makeStyles((theme) => ({
  root: {
    '& .MuiTextField-root': {
      margin: theme.spacing(1),
      width: '25ch',
      textAlign: 'center',
    },
  },
  card: {
    maxWidth: 600,
    margin: "auto",
    transition: "0.3s",
    boxShadow: "0 8px 40px -12px rgba(0,0,0,0.3)",
    "&:hover": {
      boxShadow: "0 16px 70px -12.125px rgba(0,0,0,0.3)"
    }
  },
  content: {
    textAlign: "center"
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
  width: '100%', // Fix IE 11 issue.
  marginTop: theme.spacing(1),
},
submit: {
  margin: theme.spacing(3, 0, 2),
},
  
}));

const FormClientes =({add_cliente}) => {
//export default function StateTextFields() {
  const classes = useStyles();
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState(0);
  //const [activeStep, setActiveStep] = React.useState(0);
  // const handleNext = () => {
  //   setActiveStep(activeStep + 1);
  // };

  // const handleBack = () => {
  //   setActiveStep(activeStep - 1);
  // };

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleClose = () => {
    setOpen(true);
  };


  return (
   <Card className={classes.card}>
       <CardContent className={classes.content}>  <PersonAddIcon style={{ fontSize: 30 }}/>
          <Typography
            className={"MuiTypography--heading"}
            variant={"h6"}
            gutterBottom
          >
           Agregar Cliente</Typography>
           <Formik
                initialValues={{ nombre:'', ape_pat:'', ape_mat:'', fecha_nac:'' ,email: '', telefono: '' }}
                    validate={values => {
                        const errors = {};
                        if (!values.nombre) {
                          errors.nombre = 'Campo Requerido.';
                       } 
                        if (!values.ape_pat) {
                            errors.ape_pat = 'Campo Requerido.';
                        } 
                        if (!values.ape_mat) {
                          errors.ape_mat = 'Campo Requerido.';
                         } 
                        if (!values.fecha_nac) {
                          errors.fecha_nac = 'Campo Requerido.';
                        } 
                        if (!values.email) {
                        errors.email = 'Campo Requerido';
                        } else if (
                        !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
                        ) {
                        errors.email = 'e-mail Invalido.';
                        }
                        if (!values.telefono) {
                            errors.telefono = 'Campo Requerido.';
                        } 
                        return errors;
                    }}
                    onSubmit={(values, { setSubmitting }) => {
                        // props.isAuth();
                        //sign_in();
                        //close_modal();
                        console.log(values)
                        console.log("submit")
                        add_cliente(values);
                        setTimeout(() => {
                        
                        setSubmitting(false);
                        }, 400);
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
                          
                            <Form onSubmit={handleSubmit} className={classes.root} noValidate autoComplete="off">
                            {/* <Grid container  alignItems="flex-end" style={{ marginTop: '5px' }}>
                                          
                                            <Grid item md={true} sm={true} xs={true}>
                                                 
                                            <TextField
                                                    label="email"
                                                    name="email"
                                                    variant="outlined"
                                                    fullWidth
                                                    autoFocus
                                                    className={classes.textField}
                                                    value={values.email}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    helperText={(errors.email && touched.email) && errors.email}
                                                    margin="normal"
                                                    
                                                    
                                                />
                                            </Grid>
                                        </Grid>
                            <Grid container alignItems="flex-end" style={{ marginTop: '5px' }}>
                                          
                                            <Grid item md={true} sm={true} xs={true}>
                                            <TextField
                                                    label="password"
                                                    name="password"
                                                    type="password"
                                                    variant="outlined"
                                                    fullWidth
                                                    className={classes.textField}
                                                    value={values.password}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    helperText={(errors.password && touched.password) && errors.password}
                                                    margin="normal"
                                                    
                                                />
                                                
                                            </Grid>
                                        </Grid>           
                            */}
                            <Grid container alignItems="center" justify="space-between" style={{ marginTop: '5px' }}>
                                            <Grid item>
                                            <TextField
                                                    label="nombre"
                                                    name="nombre"
                                                    variant="outlined"
                                                    fullWidth
                                                    autoFocus
                                                    className={classes.textField}
                                                    value={values.nombre}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    helperText={(errors.nombre && touched.nombre) && errors.nombre}
                                                    margin="normal"
                                                    
                                                    
                                                />
                                                {/* <FormControlLabel control={
                                                    <Checkbox
                                                        color="primary"
                                                    />
                                                } label="Recordarme" /> */}
                                            </Grid>
                                            <Grid item>
                                            <TextField
                                                    label="apellido paterno"
                                                    name="ape_pat"
                                                    type="text"
                                                    variant="outlined"
                                                    fullWidth
                                                    className={classes.textField}
                                                    value={values.ape_pat}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    helperText={(errors.ape_pat && touched.ape_pat) && errors.ape_pat}
                                                    margin="normal"
                                                    
                                                />
                                                {/* <Button disableFocusRipple disableRipple style={{ textTransform: "none" }} variant="text" color="primary">Olvide mi password</Button> */}
                                            </Grid>
                                        </Grid>
                            
                            
                                        <Grid container alignItems="center" justify="space-between" style={{ marginTop: '5px' }}>
                                            <Grid item>
                                            <TextField
                                                    label="apellido materno"
                                                    name="ape_mat"
                                                    variant="outlined"
                                                    fullWidth
                                                    className={classes.textField}
                                                    value={values.ape_mat}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    helperText={(errors.ape_mat && touched.ape_mat) && errors.ape_mat}
                                                    margin="normal"
                                                    
                                                    
                                                />
                                                {/* <FormControlLabel control={
                                                    <Checkbox
                                                        color="primary"
                                                    />
                                                } label="Recordarme" /> */}
                                            </Grid>
                                            <Grid item>
                                            <TextField
                                                    label="fecha nacimiento"
                                                    name="fecha_nac"
                                                    type="text"
                                                    variant="outlined"
                                                    fullWidth
                                                    className={classes.textField}
                                                    value={values.fecha_nac}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    helperText={(errors.fecha_nac && touched.fecha_nac) && errors.fecha_nac}
                                                    margin="normal"
                                                    
                                                />
                                                {/* <Button disableFocusRipple disableRipple style={{ textTransform: "none" }} variant="text" color="primary">Olvide mi password</Button> */}
                                            </Grid>
                                        </Grid>
                            

                                        <Grid container alignItems="center" justify="space-between" style={{ marginTop: '5px' }}>
                                            <Grid item>
                                            <TextField
                                                    label="correo"
                                                    name="email"
                                                    variant="outlined"
                                                    fullWidth
                                                    className={classes.textField}
                                                    value={values.email}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    helperText={(errors.email && touched.email) && errors.email}
                                                    margin="normal"
                                                    
                                                    
                                                />
                                                {/* <FormControlLabel control={
                                                    <Checkbox
                                                        color="primary"
                                                    />
                                                } label="Recordarme" /> */}
                                            </Grid>
                                            <Grid item>
                                            <TextField
                                                    label="telefono"
                                                    name="telefono"
                                                    type="text"
                                                    variant="outlined"
                                                    fullWidth
                                                    className={classes.textField}
                                                    value={values.telefono}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    helperText={(errors.telefono && touched.telefono) && errors.telefono}
                                                    margin="normal"
                                                    
                                                />
                                                {/* <Button disableFocusRipple disableRipple style={{ textTransform: "none" }} variant="text" color="primary">Olvide mi password</Button> */}
                                            </Grid>
                                        </Grid>
                            
                            
                            
                            
                            <Grid container justify="center" style={{ marginTop: '20px' }}>
                                            <Button type="submit" variant="contained" color="primary" size="large" style={{ textTransform: "none", color: '#fff' }} disabled={isSubmitting}>Guardar</Button>
                                        </Grid>
                           </Form>
                        )}
               
                </Formik>   
           {/* <form className={classes.root} noValidate autoComplete="off">
     
     <div>
       <TextField
         id=""
         label="Nombre"
         variant="outlined"
       />
       <TextField
         id=""
         label="Apellido"
 
         variant="outlined"
       />
      
     </div>
     <div>
       <TextField
         id=""
         label="Correo"
         variant="outlined"
       />
       <TextField
         id=""
         label="Direccion"
 
         variant="outlined"
       />
      
     </div>
     <div>
    
     <Button type="submit" variant="contained">
                Guardar
      </Button>
     
     </div>
     
   </form> */}
          </CardContent>
   
    </Card>
  );
}

const mapStateToProps = ({reducer}) => {
  //favoritos: state.favoritos,
  //carrito: state.carrito,
  //cartItems: 0,
//favItems:
  console.log(reducer);
  return { 
      // cartItems: reducer.cartItems,
      // favItems: reducer.favItems,
      // user: reducer.user,
      // isLogged: reducer.isLogged,
      // isOpen: reducer.isOpen
  }
}
const mapDispatchToProps = dispatch =>({

  //   add_cliente:(cliente)=> dispatch({ 
  //   type: ADD_CLIENTE,
  //   cliente: cliente
  // }),
  add_cliente(cliente){
    //console.log("buscar:"+id)
    //get clientes
    axios.post(BASEURL2 + "/clientes/guardarCliente",{
      
        "clienteCodigo": "21",
        "clienteNombre": cliente.nombre,
        "clienteApPat": cliente.ape_pat,
        "clienteApMat": cliente.ape_mat,
        "clienteCorreo": cliente.email,
        "clienteTelefono": cliente.telefono,
        "clienteFechaNac": "2013-06-01T05:00:00.000+00:00",
        "clienteTipo": 1,
        "clienteEstatus": true,
        "sControl": 1,
        "sFecha": "2013-06-01T05:00:00.000+00:00",
        "sUsuario": "A"
      
    })
    .then(res => {
      //console.log(res.data.ClientVO);
      //const clientes = res.data.ClientVO;
      console.log(res);
          //   dispatch({
          //   type:"ADD_CLIENTE",
          //     cliente: cliente
          //  });
       })
  }
  
  // sign_in:()=> dispatch({ 
  //   type: SIGN_IN
  // }),
  // close_modal:()=> dispatch({ 
  //   type: CLOSE_MODAL
  // })
  
})

export default connect(mapStateToProps, mapDispatchToProps)(FormClientes)