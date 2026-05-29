import React, {useEffect} from 'react';
import './App.css';
import { mapDispatchToProps, mapStateToProps } from "./actions/AppAction";
import { connect } from "react-redux";
import { makeStyles,ThemeProvider } from '@material-ui/core/styles';
import CssBaseline from '@material-ui/core/CssBaseline';
import Login from './Components/Login/Login';
import PageNotFound from "./Components/NotFound/PageNotFound";
import Main from './Components/Main/Main';
import Reportes from './Components/Reportes/Reportes';
import xiatheme from './ThemeConfig';
import Backdrop from '@material-ui/core/Backdrop';
import CircularProgress from '@material-ui/core/CircularProgress';
import MuiAlert from '@material-ui/lab/Alert';
import Snackbar from '@material-ui/core/Snackbar';
import { useHistory } from 'react-router-dom';
import { set_storage, get_storage, clear_storage} from './store/storage';
import GuardedRoute from './GuardedRoute';

import {
  BrowserRouter as Router,
  Switch,
  Route,
  //Link
} from 'react-router-dom';

const useStyles = makeStyles((theme) => ({
  mainGrid: {
    marginTop: theme.spacing(0),
    marginBottom: theme.spacing(2),
  },
  containerCategoria: {
    padding: theme.spacing(0),
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(2),
    //margin: theme.spacing(2, 4),
//    background: 'red',
  },
  backdrop: {
    zIndex: theme.zIndex.drawer + 1,
    color: '#fff',
  },
}));

//function App() {
  function App({ closeAlert, backdrop,_backdrop, snack, closeSnack,isLogged, darkMode, reload, _logout, consultaArticulos}) {
  const classes = useStyles();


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

  const handleCloseSnack = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    closeSnack(snack);
    
  };
  return (
    // <div className="App">
    //     <NavBar></NavBar>
    //    <CssBaseline />
      
    //     <main>
          
         
    //       <Grid container spacing={0} className={classes.mainGrid}>
            
            
    //         <Left />
    //         <Right />
    //       </Grid>
    //     </main>
    
    // </div>
    <ThemeProvider theme={xiatheme}>
      <Router>
          <div className="App">
          <CssBaseline />
          <Switch>
          <Route exact path="/" component={get_storage('isAuth') !== null ? Main :Login} />
              <GuardedRoute path='/inicio' component={Main} auth={isLogged} />
              <GuardedRoute path='/informes' component={Reportes} auth={isLogged} />
               {/* <GuardedRoute path='/almacenes' component={Almacenes} auth={isLogged} /> */}
                {/* <Route exact path="/" component={Login} /> */}
                {/* <Route exact path="/articulo/:id" component={Articulo} /> */}
                {/* <Route exact path="/inicio" component={Main} /> */}
                {/* <Route exact path="/pedidos" component={Pedidos} />
                <Route exact path="/cart" component={Cart} />
                <Route exact path="/favoritos" component={Favoritos} />
                <Route exact path="/blog/:slug" component={Blog}></Route> */}
                <Route component={PageNotFound} />
          </Switch>
          {/* <NavBar></NavBar>
          <Container maxWidth="lg" className={classes.containerCategoria}>
          
          <main>
            
            
            <Grid container  className={classes.mainGrid}>
              
              <Left />
              <Right />
            </Grid>
          </main>
        </Container>
        <Footer /> */}
      </div>
      </Router>
      <Snackbar open={snack.open} autoHideDuration={10000} onClose={handleCloseSnack}>
                  <Alert onClose={handleCloseSnack} severity={snack.severity}>
                    {snack.text}
      </Alert>
      </Snackbar>
        <Backdrop className={classes.backdrop} open={backdrop}>
          <CircularProgress color="inherit" />
        </Backdrop>
 </ThemeProvider>
  );
}

function Alert(props) {
  return <MuiAlert elevation={6} variant="filled" {...props} />;
}
//export default App;
export default connect(mapStateToProps, mapDispatchToProps)(App)