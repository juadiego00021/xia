import React, {useEffect} from "react";
import Backdrop from '@material-ui/core/Backdrop';
import CircularProgress from '@material-ui/core/CircularProgress';
import CssBaseline from '@material-ui/core/CssBaseline';
import Snackbar from '@material-ui/core/Snackbar';
import { makeStyles, ThemeProvider } from "@material-ui/core/styles";
import MuiAlert from '@material-ui/lab/Alert';

import { connect } from "react-redux";
import {
  BrowserRouter as Router, Route, Switch
} from 'react-router-dom';
import { overrideThemeVariables } from 'ui-neumorphism';
import 'ui-neumorphism/dist/index.css';
import { mapDispatchToProps, mapStateToProps } from "./actions/AppAction";
import './App.css';
import Almacenes from "./components/almacenes/Almacenes";
import Entradas from "./components/almacenes/entradas/Entradas";
import GestionAlmacen from './components/almacenes/GestionAlmacen';
import ScrollToTop from './components/Genericos/ScrollToTop';
import Header from "./components/Header/Header";
import Login from './components/Login/Login';
import Main from './components/Main/Main';
import PageNotFound from "./components/NotFound/PageNotFound";
import Fabricante from "./components/productos/fabricante/Fabricante";
import Marca from "./components/productos/marca/Marca";
import Precios from "./components/productos/precios/Precios";
import Presentacion from "./components/productos/presentacion/Presentacion";
import Productos from "./components/productos/Productos";
import Segmento from "./components/productos/segmento/Segmento";
import UMedidas from './components/productos/umedidas/UMedidas';
import SubUMedidas from './components/productos/subunidades/SubUMedidas';
import MainConfiguracion from './components/configuracion/MainConfiguracion';
import MainPromociones from './components/promociones/MainPromociones';
import MainPresupuesto from './components/promociones/MainPresupuesto';
import Descuentos from './components/promociones/descuentos/Descuentos';
import Usuarios from './components/configuracion/usuarios/Usuarios';
 import Impuestos from './components/productos/impuestos/Impuestos';
 import GrupoImpuestos from './components/productos/grupoimpuestos/GrupoImpuestos';

import GuardedRoute from './GuardedRoute';
import theme from './Styles/ThemeConfig';

import { useHistory } from 'react-router-dom';

import { set_storage, get_storage, clear_storage} from './store/storage';




const useStyles = makeStyles((theme) => ({
  backdrop: {
    zIndex: theme.zIndex.drawer + 1,
    color: '#fff',
  },
}));


function App({ closeAlert, backdrop, snack, closeSnack,isLogged, darkMode, reload, _logout}) {
  const classes = useStyles();
  const history = useHistory();
//console.log("data:", get_storage('isAuth'));
//console.log("data 2:", JSON.parse(get_storage('uid')));
//console.log("is logged:", isLogged);

useEffect(() => {
  
  if(get_storage('isAuth') !== null){
   if(get_storage('uid') !== null ){
        //console.log("encontro sesion");
        reload(JSON.parse(get_storage('uid')))
    }else{
      //console.log("no encontro sesion")
      //clear_storage();
      _logout();
      //history.push('/');
    }
    
 }
   if (performance.navigation.type === 1) {
       console.log("This page is reloaded");
       if(get_storage('isAuth') !== null && get_storage('uid') !== null ){
          reload(JSON.parse(get_storage('uid')))
       }
       
   }
});

//desarrollo beubelle
/*   overrideThemeVariables({
    '--light-bg': '#fff',//ffa76e
    '--light-bg-dark-shadow': '#B6B6B6', //ba9294 //BORDE IZQUIERDO
    '--light-bg-light-shadow': '#000000',//ffdcde //DERECHO
    '--dark-bg': '#292E35',
    '--dark-bg-dark-shadow': '#fff',
    '--dark-bg-light-shadow': '#fff',
    '--primary': '#000000', //MIGAJAS
    '--primary-dark': '#fff',
    '--primary-light': '#c7befd'
  }) */

  //produccion beubelle
/*   overrideThemeVariables({
    '--light-bg': '#fff',//ffa76e
    '--light-bg-dark-shadow': '#C1AD85', //ba9294 //BORDE IZQUIERDO
    '--light-bg-light-shadow': '#C1AD85',//ffdcde //DERECHO
    '--dark-bg': '#292E35',
    '--dark-bg-dark-shadow': '#C1AD85',
    '--dark-bg-light-shadow': '#C1AD85',
    '--primary': '#C1AD85', //MIGAJAS
    '--primary-dark': '#fff',
    '--primary-light': '#c7befd'
  }) */

//produccion subzero
/*   overrideThemeVariables({
    '--light-bg': '#fff',//ffa76e
    '--light-bg-dark-shadow': '#c4c0f2',// '#B6B6B6', //ba9294 //BORDE IZQUIERDO
    '--light-bg-light-shadow': '#1b1464',//'#000000',//ffdcde //DERECHO
    '--dark-bg': '#292E35',
    '--dark-bg-dark-shadow': '#fff',
    '--dark-bg-light-shadow': '#fff',
    '--primary': '#000000', //MIGAJAS
    '--primary-dark': '#fff',
    '--primary-light': '#c7befd'
  }) */
 //desarrollo materias primas
/*   overrideThemeVariables({
    '--light-bg': '#fff',//ffa76e
    '--light-bg-dark-shadow': '#B6B6B6', //ba9294 //BORDE IZQUIERDO
    '--light-bg-light-shadow': '#992b16',//ffdcde //DERECHO
    '--dark-bg': '#992b16',
    '--dark-bg-dark-shadow': '#fff',
    '--dark-bg-light-shadow': '#fff',
    '--primary': '#992b16', //MIGAJAS
    '--primary-dark': '#fff',
    '--primary-light': '#c7befd'
  }) */

    //desarrollo candy
    overrideThemeVariables({
      '--light-bg': '#fff',//ffa76e
      '--light-bg-dark-shadow': '#B6B6B6', //ba9294 //BORDE IZQUIERDO
      '--light-bg-light-shadow': '#e6087f',//ffdcde //DERECHO
      '--dark-bg': '#e6087f',
      '--dark-bg-dark-shadow': '#fff',
      '--dark-bg-light-shadow': '#fff',
      '--primary': '#e6087f', //MIGAJAS
      '--primary-dark': '#fff',
      '--primary-light': '#c7befd'
    })

  const handleCloseSnack = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    closeSnack(snack);
    
  };


  
  return (
    <ThemeProvider theme={theme(darkMode)}>
      <CssBaseline />
    <div className="app container wrapper"> 
      
        <Router>
          
            <div className="App">
            <ScrollToTop>
            <Header />
              <Switch>
              <Route exact path="/" component={get_storage('isAuth') !== null ? Main :Login} />
               <GuardedRoute path='/inicio' component={Main} auth={isLogged} />
               <GuardedRoute path='/almacenes' component={Almacenes} auth={isLogged} />
               <GuardedRoute path='/entradas' component={Entradas} auth={isLogged} />
               <GuardedRoute path='/productos' component={Productos} auth={isLogged} />
               <GuardedRoute path='/fabricante' component={Fabricante} auth={isLogged} />
               <GuardedRoute path='/marca' component={Marca} auth={isLogged} />
               <GuardedRoute path='/presentacion' component={Presentacion} auth={isLogged} />
               <GuardedRoute path='/segmento' component={Segmento} auth={isLogged} />
               <GuardedRoute path='/unidades' component={UMedidas} auth={isLogged} />
               <GuardedRoute path='/subunidades' component={SubUMedidas} auth={isLogged} />
               <GuardedRoute path='/precios' component={Precios} auth={isLogged} />
               <GuardedRoute path='/gestionalm' component={GestionAlmacen} auth={isLogged} />
               <GuardedRoute path='/configuracion' component={MainConfiguracion} auth={isLogged} />
               <GuardedRoute path='/usuarios' component={Usuarios} auth={isLogged} />
                <GuardedRoute path='/impuestos' component={Impuestos} auth={isLogged} />
               <GuardedRoute path='/grupoimpuestos' component={GrupoImpuestos} auth={isLogged} /> 
               <GuardedRoute path='/promociones' component={MainPromociones} auth={isLogged} /> 
               <GuardedRoute path='/descuentos' component={Descuentos} auth={isLogged} /> 
               <GuardedRoute path='/presupuesto' component={MainPresupuesto} auth={isLogged} /> 
               <Route component={PageNotFound} />
              </Switch>
             </ScrollToTop>
            </div>
        </Router>
        <Snackbar open={snack.open} autoHideDuration={3000} onClose={handleCloseSnack}>
                  <Alert onClose={handleCloseSnack} severity={snack.severity}>
                    {snack.text}
                  </Alert>
          </Snackbar>
        <Backdrop className={classes.backdrop} open={backdrop}>
          <CircularProgress color="inherit" />
        </Backdrop>
    </div>
    </ThemeProvider>
  );
}


function Alert(props) {
  return <MuiAlert elevation={6} variant="filled" {...props} />;
}



 export default connect(mapStateToProps, mapDispatchToProps)(App)