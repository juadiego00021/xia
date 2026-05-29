import React  from "react";
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import AppBar from '@material-ui/core/AppBar';
import Button from '@material-ui/core/Button';
import IconButton from '@material-ui/core/IconButton';
import Badge from '@material-ui/core/Badge';
import NotificationsIcon from '@material-ui/icons/Notifications';
import PersonIcon from '@material-ui/icons/Person';
import SmsIcon from '@material-ui/icons/Sms';
import AppsIcon from '@material-ui/icons/Apps';
import { BASEURL_IMG } from "./../../data";
import { makeStyles,fade } from '@material-ui/core/styles';
import { mapStateToProps, mapDispatchToProps } from "../../actions/Main/HeaderAction";
import { connect } from "react-redux"
import { useHistory } from 'react-router-dom';
import { get_storage } from "./../../store/storage";
import Menu from '@material-ui/core/Menu';
import MenuItem from '@material-ui/core/MenuItem';
import Switch from "@material-ui/core/Switch";


// import {
//   Link
// } from "react-router-dom";
import {
  Link
} from "react-router-dom";

const useStyles = makeStyles((theme) => ({
  '@global': {
    ul: {
      margin: 0,
      padding: 0,
      listStyle: 'none',
    },
  },
  appBar: {
    borderBottom: `1px solid ${theme.palette.divider}`,
  },
  toolbar: {
    flexWrap: 'wrap',
  },
  toolbarTitle: {
    flexGrow: 1,
  },
  btnicon: {
    margin: theme.spacing(1, 1.5),
  },

}));

  const Header =({ user, isLogged,_logout,setDarkMode, darkMode }) => {
    const history = useHistory();
    const classes = useStyles();
    const [anchorEl, setAnchorEl] = React.useState(null);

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

    const handleThemeChange = () =>{
      setDarkMode(!darkMode);
    }
     //const NHeader = () => {
    // const classes = useStyles();
    // const [anchorEl, setAnchorEl] = React.useState(null);
    // const [valBusqueda, setBusqueda ] = React.useState("");

    

    // const handleClick = (event) => {
    //   setAnchorEl(event.currentTarget);
    // };
  
    // const handleClose = () => {
    //   setAnchorEl(null);
    //   //logout();
    // };
    // const handleLogOut = () => {
    //     setAnchorEl(null);
    //     logout();
    //   };

    //   const ver_cuenta= () => {
    //     //ver_articulo(art_busqueda)
    //     history.push('/cuenta');
    //   }

    //   const {
    //     getRootProps,
    //     getInputLabelProps,
    //     getInputProps,
    //     getListboxProps,
    //     getOptionProps,
    //     groupedOptions,
    //   } = useAutocomplete({
    //     id: 'use-autocomplete-demo',
    //     options: articulos,
    //     getOptionLabel: (option) => option.nombre,
    //   });
      //state = { companyName: '' };
    
     

    //   const handleSubmit = async (event) => {
    //     event.preventDefault();
    //     //const resp = await axios.get(`https://api.github.com/users/${this.state.companyName}`);
    //     //this.props.onSubmit(resp.data);
    //     console.log(event.target.busquedatxt.value)
    //     get_Articulos_by_desc(event.target.busquedatxt.value)
    //     history.push('/busqueda');
    //     //console.log(valBusqueda)
    //     //this.setState({ companyName: '' });
    //   };

      //const handleOnChange = async (value) => {
        //event.preventDefault();
        //const resp = await axios.get(`https://api.github.com/users/${this.state.companyName}`);
        //this.props.onSubmit(resp.data);
        //console.log(event.target.busquedatxt.value)
       // console.log(valBusqueda)
        //this.setState({ companyName: '' });
      //};

   //console.log("asdas"+user);

  const handleInicio = () => {
     //console.log("entra")
    history.push('/inicio');
  };
  

//   const busqueda = (e) => {
//     //setBusqueda(e.target.value)
//     //console.log('Busqueda:'+e.target.value);
//     //  console.log(valBusqueda)
//     if (e.key === 'Enter') {
//       console.log('Busqueda:'+e.target.value);
//       //console.log(valBusqueda)
//       get_Articulos_by_desc(e.target.value)
//       history.push('/busqueda');
//     }
//   }

  

   if(!isLogged){
    return (
      <header class="section-header">
     
      </header> 
      
    )}
      return (
        
      <AppBar position="static" color="inherit" elevation={0} className={classes.appBar}>
        <Toolbar className={classes.toolbar} variant="dense">
          <Typography variant="h6" color="inherit" noWrap className={classes.toolbarTitle}>
          <IconButton size="small" onClick={()=> handleInicio()}>
            <AppsIcon style={{ fontSize: 20 }}/>
          </IconButton>
          </Typography>
          <Switch
          size="small"
            checked={darkMode}
            onChange={handleThemeChange}
            name="checkedB"
            color="primary"
          />
          
          <nav>
          
         
        
            <IconButton  size="small" className={classes.btnicon}>
                <Badge badgeContent={4} color="primary" variant="dot" invisible={false}>
                  <NotificationsIcon style={{ fontSize: 20 }} />
                </Badge>
              </IconButton>
              <IconButton  size="small" className={classes.btnicon}>
                <Badge badgeContent={1} color="primary" variant="dot" invisible={false}>
                  <SmsIcon style={{ fontSize: 20 }} />
                </Badge>
              </IconButton>
              <IconButton size="small" className={classes.btnicon} aria-controls="simple-menu" aria-haspopup="true" onClick={handleClick}>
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
          </nav>
          
        </Toolbar>
      </AppBar>
  );
}

export default connect(mapStateToProps,mapDispatchToProps)(Header)