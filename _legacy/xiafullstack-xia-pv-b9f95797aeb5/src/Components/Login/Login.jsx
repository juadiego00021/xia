import React from 'react';
import Avatar from '@material-ui/core/Avatar';
import Button from '@material-ui/core/Button';
import CssBaseline from '@material-ui/core/CssBaseline';
import TextField from '@material-ui/core/TextField';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Checkbox from '@material-ui/core/Checkbox';
// import Link from '@material-ui/core/Link';
import Grid from '@material-ui/core/Grid';
import Box from '@material-ui/core/Box';
import LockOutlinedIcon from '@material-ui/icons/LockOutlined';
import Typography from '@material-ui/core/Typography';
import { makeStyles, responsiveFontSizes } from '@material-ui/core/styles';
import Container from '@material-ui/core/Container';
import { mapStateToProps, mapDispatchToProps } from "./../../actions/clientes/LoginAction";
// import Copyright from "./../Genericos/Copyright";
import { Form, Formik } from 'formik';
import OutlinedInput from '@material-ui/core/OutlinedInput';
import InputAdornment from '@material-ui/core/InputAdornment';
import IconButton from '@material-ui/core/IconButton';
import Visibility from '@material-ui/icons/Visibility';
import VisibilityOff from '@material-ui/icons/VisibilityOff';
import FormHelperText from '@material-ui/core/FormHelperText';
import { useHistory } from 'react-router-dom';
import { config, BASERUL_IMG } from '../../data';
import {
    Link
  } from "react-router-dom";
import { _login } from "./../../services/user";
import { connect } from "react-redux"
import { get_all, get_alm_usr, get_all_alms } from "../../services/main";
import {  filterContain } from "./../../Utils/Utils";
import { almventa, almcontable, almmerma } from "../../data";


const useStyles = makeStyles((theme) => ({
  paper: {
    marginTop: theme.spacing(4),
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  avatar: {
    margin: theme.spacing(4),
    backgroundColor: theme.palette.secondary.main,
  },
  form: {
    width: '100%', // Fix IE 11 issue.
    marginTop: theme.spacing(1),
  },
  submit: {
    margin: theme.spacing(3, 0, 2),
    color: "#fff"
  },
  logo: {
    width: 113,
    height: 68
  },
  helperText:{
    color: "red",
    padding:  theme.spacing(0, 2, 0),
  }
}));

//export default function Login() {
function Login({ user, isLogged, props, sign_in,errorlogin,seterrorlg, backdrop, set_mensage }) {
  const classes = useStyles();
  const history = useHistory();

  const [value, setValue] = React.useState(0);
      const [showPassword, setShowHide] = React.useState(false);
      
      const handleClickShowPassword = () => {
        //setValues({ ...values, showPassword: !values.showPassword });
        setShowHide(!showPassword);
      };
    
      const handleMouseDownPassword = (event) => {
        event.preventDefault();
      };

      const inicio= () => {
        //ver_articulo(art_busqueda)
        console.log(isLogged)
        history.push('/inicio');
      }


  return (
    <Container component="main" maxWidth="xs" >
      <CssBaseline />
      <div className={classes.paper}>
        {/* <Avatar className={classes.avatar}>
        <img
                                                className={classes.logo}
                                                src={
                                                "https://e-commers-xia.s3-us-west-2.amazonaws.com/logo_beubelle2.png"
                                                }
                                                alt="xia Logo"
                                            />
        </Avatar> */}
         <Grid  className="logo_grid" justify="center" alignItems="center" style={{ marginTop: '5px' }}>
                                            <img
                                                className={classes.logo}
                                                style={{ marginTop: '32px' }}
                                                src={
                                                  BASERUL_IMG +config.logo_url
                                                }
                                                alt="xia Logo"
                                            />
        </Grid>
        <Typography component="h1" variant="h5" style={{ marginTop: '10px' }}>
          Acceder
        </Typography>
        <Formik
                initialValues={{ email: '', password: '' }}
                    validate={values => {
                        const errors = {};
                        if (!values.email) {
                        errors.email = 'Campo Requerido';
                        }
                        // else if (
                        // !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
                        // ) {
                        // errors.email = 'e-mail Invalido.';
                        // }
                        if (!values.password) {
                            errors.password = 'Campo Requerido.';
                        }else if (
                            !/^[a-zA-Z0-9#%]{2,}$/i.test(values.password)
                            ) {
                            errors.password = 'Caracter Invalido';
                        } 
                        return errors;
                    }}
                    onSubmit={(values, { setSubmitting }) => {
                        // props.isAuth();

                        var data = JSON.stringify({
                          "sUsuario":values.email,
                          "sysusrPassword":values.password
                        }); 

                        backdrop(true);
                        _login(data).then(response => {
                                console.log("loginData ==>",response);
                                 if(response.tipo === "success"){

                                  
                                      get_alm_usr(response.value.XiaUserVO.id).then(data => {
                                        console.log("loginData ==>",data);
                                        if(data.tipo === "success"){
                                          
                                            //"almacenes": data.value.lisUserAlmacenVO,
                                            console.log("almacenes ==>", data.value.lisUserAlmacenVO)
                                            if(data.value.lisUserAlmacenVO.length !== 0){

                                              // get_all_alms().then(alms => {
                                              //     console.log("alms==>",alms)
                                              // })
                                              // .catch(err => {
                                              //   console.log(err)
                                              // })

                                              //console.log("almventa",filterContain(data.value.lisUserAlmacenVO,"typeAlm", almventa));
                                             if(filterContain(data.value.lisUserAlmacenVO,"typeAlm", almventa).length > 0 && filterContain(data.value.lisUserAlmacenVO,"typeAlm", almcontable).length > 0){
                                                sign_in(response.value.XiaUserVO, data.value.lisUserAlmacenVO);   
                                                console.log("Is Logged!")
                                                inicio();

                                               }else{
                                                 set_mensage("Error: No tiene almacenes Asignados.","error");
                                                 backdrop(false);
                                               }

                                             
                                              //backdrop(false);
                                            }else{
                                              //alertas('Cancelacion Invalida, No tiene asignado almacen correspondiente.','error');
                                              set_mensage("Error: No tiene almacenes Asignados.","error");
                                              backdrop(false);
                                            }
                                               
                                    
                                      
                                          }else{
                                            
                                            set_mensage("Error:"+data.value.message,"error");
                                          
                                              backdrop(false);
                                          
                                          }

                                            
                                        })
                                        .catch(err => {
                                          set_mensage("Error desconocido Intentelo mas tarde", "error");
                                          backdrop(false);
                                          console.log(err)
                                        });


                                 }else{
                                   //console.log(response.value.message); 
                                  backdrop(false);
                                  set_mensage("Error:"+response.value.message,"error")
                                 }

                                
                                
                          })
                          .catch(err => {
                            seterrorlg("Error desconocido, Intentelo mas tarde.")
                            console.log(err)
                          });
                      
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
                            <Grid container  alignItems="flex-end" style={{ marginTop: '5px' }}>
                                          
                                            <Grid item md={true} sm={true} xs={true}>
                                                 
                                            <TextField
                                                    name="email"
                                                    variant="outlined"
                                                    placeholder ="Usuario"
                                                    fullWidth
                                                    autoFocus
                                                    className={classes.textField}
                                                    value={values.email}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    helperText={(errors.email && touched.email) && errors.email}
                                                    margin="normal"
                                                    error={(errors.email && touched.email) && errors.email}
                                                />
                                            </Grid>
                                        </Grid>
                            <Grid container alignItems="flex-end" style={{ marginTop: '5px' }}>
                                          
                                            <Grid item md={true} sm={true} xs={true}>
                                            {/* <TextField
                                                    label="contraseña"
                                                    name="password"
                                                
                                                    type={showPassword ? 'text' : 'password'}
                                                    variant="outlined"
                                                    fullWidth
                                                    className={classes.textField}
                                                    value={values.password}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    helperText={(errors.password && touched.password) && errors.password}
                                                    margin="normal"
                                                    error={(errors.password && touched.password) && errors.password}
                                                    endAdornment={
                                                        <InputAdornment position="end">
                                                          <IconButton
                                                            aria-label="toggle password visibility"
                                                            onClick={handleClickShowPassword}
                                                            onMouseDown={handleMouseDownPassword}
                                                          >
                                                               <Visibility />
                                                            {/* {showPassword ? <Visibility /> : <VisibilityOff />} */}
                                                         {/* </IconButton>
                                                        </InputAdornment>
                                                      }
                                                /> */}
                                              
                                              {/* <InputLabel htmlFor="formHelperText-password">Password</InputLabel> */}
                                              <OutlinedInput
                                                id="formHelperText-password"
                                                name="password"
                                                type={showPassword ? 'text' : 'password'}
                                                variant="outlined"
                                                fullWidth
                                                placeholder="Contraseña"
                                                
                                                value={values.password}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                helperText={(errors.password && touched.password) && errors.password}
                                                margin="normal"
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
                                            </Grid>
                                        </Grid>    
                            {errorlogin.lenght !== "" ? 
                                    <Grid container alignItems="flex-end" style={{ marginTop: '5px' }}>
                                           <Grid item md={true} sm={true} xs={true}>
                                                <p style={{ color: 'red' }}>{errorlogin}</p>
                                            </Grid>
                                    </Grid>  : <div></div>}
                                   
                            <Grid container alignItems="center" justify="space-between" style={{ marginTop: '5px' }}>
                                            <Grid item>
                                                <FormControlLabel control={
                                                    <Checkbox
                                                        color="primary"
                                                    />
                                                } label="Recordarme" />
                                            </Grid>
                                            <Grid item>
                                                <Button disableFocusRipple disableRipple style={{ textTransform: "none" }} variant="text" color="primary">Olvide mi contraseña</Button>
                                            </Grid>
                                        </Grid>
                            <Grid container justify="center" style={{ marginTop: '20px' }}>
                                            <Button variant="contained" type="submit" color="primary" size="large" style={{ textTransform: "none", color: '#fff' }} >Iniciar Sesion</Button>
                                        </Grid>
                           </Form>
                        )}
               
                </Formik> 
        {/* <form className={classes.form} noValidate>
          <TextField
            variant="outlined"
            margin="normal"
            required
            fullWidth
            id="email"
            label="Correo"
            name="email"
            autoComplete="email"
            autoFocus
          />
          <TextField
            variant="outlined"
            margin="normal"
            required
            fullWidth
            name="password"
            label="Password"
            type="password"
            id="password"
            autoComplete="current-password"
          />
          <FormControlLabel
            control={<Checkbox value="remember" color="primary" />}
            label="Recordarme"
          />
         
              <Link  to={'/incio'}>
                    <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            color="primary"
                            className={classes.submit}
                        >
                    Iniciar Sesion
                    </Button>
                </Link>
          
          <Grid container>
            <Grid item xs>
              <Link href="#" variant="body2">
                ¿Olvidaste tu contraseña?
              </Link>
            </Grid> */}
            {/* <Grid item>
              <Link href="#" variant="body2">
                {"Don't have an account? Sign Up"}
              </Link>
            </Grid> */}
          {/* </Grid>
        </form> */}
      </div>
      {/* <Box mt={8}>
        <Copyright />
      </Box> */}
    </Container>
  );
}

export default connect(mapStateToProps, mapDispatchToProps)(Login)