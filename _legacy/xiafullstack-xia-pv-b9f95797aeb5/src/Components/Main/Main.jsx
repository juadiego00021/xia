//import React from 'react';
import React, { useEffect } from "react";
// import Left from './Left';
// import Right from './Right';
import { makeStyles } from '@material-ui/core/styles';
import Grid from '@material-ui/core/Grid';
import Container from '@material-ui/core/Container';
// import Dashboard from '../Generales/Dashboard';
import { mapDispatchToProps, mapStateToProps } from "../../actions/main/MainAction";
// import NavBar from './NavBar';
// import Footer from './Footer';
import clsx from 'clsx';

import CssBaseline from '@material-ui/core/CssBaseline';
import Drawer from '@material-ui/core/Drawer';
import Box from '@material-ui/core/Box';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import List from '@material-ui/core/List';
import Typography from '@material-ui/core/Typography';
import Divider from '@material-ui/core/Divider';
import IconButton from '@material-ui/core/IconButton';
import Badge from '@material-ui/core/Badge';

import Paper from '@material-ui/core/Paper';
import Link from '@material-ui/core/Link';
import MenuIcon from '@material-ui/icons/Menu';
import ChevronLeftIcon from '@material-ui/icons/ChevronLeft';
import NotificationsIcon from '@material-ui/icons/Notifications';
//import { mainListItems, secondaryListItems } from './../Generales/listItems';
import {mainListItems} from './../Generales/listItems';

import MainProducts from '../Main/MainProducts';
import Sidebar from './Sidebar';
import GitHubIcon from '@material-ui/icons/GitHub';
import FacebookIcon from '@material-ui/icons/Facebook';
import TwitterIcon from '@material-ui/icons/Twitter';
import { connect } from "react-redux";

import Menu from '@material-ui/core/Menu';
import MenuItem from '@material-ui/core/MenuItem';
import { useHistory } from 'react-router-dom';
import { get_storage } from "./../../store/storage";
import PersonIcon from '@material-ui/icons/Person';
//import { set_storage, get_storage, clear_storage} from './../../store/storage';

//menu
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import ListSubheader from '@material-ui/core/ListSubheader';
import DashboardIcon from '@material-ui/icons/Dashboard';
import ShoppingCartIcon from '@material-ui/icons/ShoppingCart';
import PeopleIcon from '@material-ui/icons/People';
import BarChartIcon from '@material-ui/icons/BarChart';
import LayersIcon from '@material-ui/icons/Layers';
import AssignmentIcon from '@material-ui/icons/Assignment';
import CategoryIcon from '@material-ui/icons/Category';
import SettingsIcon from '@material-ui/icons/Settings';
import Alert from '@material-ui/lab/Alert';
const drawerWidth = 240;



const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
  },
  toolbar: {
    paddingRight: 24, // keep right padding when drawer closed
  },
  toolbarIcon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: '0 8px',
    ...theme.mixins.toolbar,
  },
  appBar: {
    zIndex: theme.zIndex.drawer + 1,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    backgroundColor: 'white'
  },
  appBarShift: {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },
  menuButton: {
    marginRight: 36,
  },
  menuButtonHidden: {
    display: 'none',
  },
  title: {
    flexGrow: 1,
  },
  drawerPaper: {
    position: 'relative',
    whiteSpace: 'nowrap',
    width: drawerWidth,
    backgroundColor: '#455775',
    //color: 'white',
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },
  drawerPaperClose: {
    overflowX: 'hidden',
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    width: theme.spacing(7),
    [theme.breakpoints.up('sm')]: {
      width: theme.spacing(9),
    },
    backgroundColor: '#455775',
    //color: 'white'
  },
  appBarSpacer: theme.mixins.toolbar,
  content: {
    flexGrow: 1,
    height: '100vh',
    overflow: 'auto',
  },
  container: {
    paddingTop: theme.spacing(0),
    paddingBottom: theme.spacing(4),
  },
  paper: {
    padding: theme.spacing(2),
    display: 'flex',
    overflow: 'auto',
    flexDirection: 'column',
  },
  fixedHeight: {
    height: 240,
  },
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
}));



//function Main() {
const Main = ({ backdrop,consultaArticulos,user, _logout, set_movimientos }) => {
  const history = useHistory();
  const classes = useStyles();
  const [open, setOpen] = React.useState(false);
  const fixedHeightPaper = clsx(classes.paper, classes.fixedHeight);
  
  
  const [anchorEl, setAnchorEl] = React.useState(null);

  useEffect(() => {
      //console.log("uid ==>",JSON.parse(get_storage('uid')));
      //if(JSON.parse(get_storage('uid')) !== []){
      //backdrop(true);
      //consultaArticulos(JSON.parse(get_storage('uid')),0);
      //   console.log("user ==>",JSON.parse(get_storage('uid')) !== null)
      //}
  }, []);


  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogOut = () => {
    _logout();
    setAnchorEl(null);
    history.push('/');
  };

  const handleDrawerOpen = () => {
    setOpen(true);
  };
  const handleDrawerClose = () => {
    setOpen(false);
  };
  
  const toReportes = () => {
    //backdrop(true);
    //set_movimientos(user);
    history.push('/informes');
    //setOpen(false);
  };
  
  const focus = () =>{
    //let opts = {view: window, bubbles: true, cancelable: true, buttons: 1};
    //let btn = document.querySelector('#btnfocus');
    let iptTxt = document.querySelector('#busqueda');
    console.log("btn", iptTxt);
    iptTxt.focus();
    //await simulateMouseClick(btn);
    //btn.dispatchEvent(new MouseEvent("click",opts));
    
  }



  return (
    <div className={classes.root}>
    <CssBaseline />
    
    <AppBar position="absolute" className={clsx(classes.appBar, open && classes.appBarShift)}>
      <Toolbar className={classes.toolbar}>
        <IconButton
          edge="start"
          aria-label="open drawer"
          onClick={handleDrawerOpen}
          
          className={clsx(classes.menuButton, open && classes.menuButtonHidden)}
        >
          <MenuIcon />
        </IconButton>
        <Typography component="h1" variant="h6" color="secondary" noWrap className={classes.title}>
          Punto de Venta
        </Typography>
        <IconButton color="inherit">
          <Badge badgeContent={4} color="secondary">
            <NotificationsIcon />
          </Badge>
        </IconButton>
        <IconButton size="small"  color="inherit" className={classes.btnicon} aria-controls="simple-menu" aria-haspopup="true" onClick={handleClick}>
                <PersonIcon style={{ fontSize: 20 }} />
              </IconButton>
              <Menu
                id="simple-menu"
                anchorEl={anchorEl}
                keepMounted
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                <MenuItem onClick={handleClose}>Perfil</MenuItem>
                <MenuItem onClick={handleClose}>Mi Cuenta</MenuItem>
                <MenuItem onClick={handleLogOut}>Cerrar Sesion</MenuItem>
              </Menu>
      </Toolbar>
    </AppBar>
    <Drawer
      variant="permanent"
      classes={{
        paper: clsx(classes.drawerPaper, !open && classes.drawerPaperClose),
      }}
      open={open}
    >
      <div className={classes.toolbarIcon} style={{backgroundColor:'#455775'}}>
        <IconButton onClick={handleDrawerClose}>
          <ChevronLeftIcon  />
        </IconButton>
      </div>
      <Divider />
      <List>
      <ListItem button>
      <ListItemIcon>
        <ShoppingCartIcon />
      </ListItemIcon>
      <ListItemText primary="Ordenes" />
    </ListItem>
    <ListItem button>
      <ListItemIcon>
        <PeopleIcon />
      </ListItemIcon>
      <ListItemText primary="Clientes" />
    </ListItem>
    <ListItem button>
      <ListItemIcon>
        <CategoryIcon />
      </ListItemIcon>
      <ListItemText primary="Productos" />
    </ListItem>
    <ListItem button onClick={toReportes}>
      <ListItemIcon>
        <BarChartIcon />
      </ListItemIcon>
      <ListItemText primary="Reportes" />
    </ListItem>
    <ListItem button>
      <ListItemIcon>
        <SettingsIcon />
      </ListItemIcon>
      <ListItemText primary="Configuracion" />
    </ListItem>
      </List>
      <Divider />
      {/* <List>{secondaryListItems}</List> */}
    </Drawer>
    <main className={classes.content} style={{backgroundColor:'#f5f9fc'}}>
      <div className={classes.appBarSpacer} />
      <Container maxWidth="lg" className={classes.container}>
        
      <Grid container spacing={5} className={classes.mainGrid} >
          <MainProducts title="Articulos Seleccionados"  />
          <Sidebar />
          
        </Grid>
        <Grid container spacing={3}>
       
        </Grid>
        
      </Container>
    </main>
  </div>

  );
}

//export default Main;
export default connect(mapStateToProps, mapDispatchToProps)(Main)
