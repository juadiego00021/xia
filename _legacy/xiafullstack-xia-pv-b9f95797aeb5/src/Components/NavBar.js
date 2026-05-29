import React from 'react';
import { makeStyles, Button } from '@material-ui/core';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';

import Grid from "@material-ui/core/Grid";
import Badge from '@material-ui/core/Badge';
import FavoriteIcon from '@material-ui/icons/Favorite';
import ShoppingCartIcon from '@material-ui/icons/ShoppingCart';
import Avatar from '@material-ui/core/Avatar';
import Typography from '@material-ui/core/Typography';
import Menu from '@material-ui/core/Menu';
import MenuItem from '@material-ui/core/MenuItem';
import AccountCircle from '@material-ui/icons/AccountCircle';

import IconButton from '@material-ui/core/IconButton';

import { connect} from "react-redux"
import { OPEN_MODAL,CLOSE_MODAL,LOGOUT } from "../actions/ActionLogin";

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    backgroundColor: "#000",
  },
  menuButton: {
    marginRight: theme.spacing(2),
  },
  title: {
    flexGrow: 1,
  },
  notificationsBar:{
    display: 'flex',
    margin: theme.spacing(1),
},
 
  colorPrimary:{
      backgroundColor: "000",
  },
  grow: {
    flexGrow: 1,
  },
  avatar:{
    marginLeft: theme.spacing(2),
  }
}));

//export default function ButtonAppBar() {
  const ButtonAppBar =({ user, isLogged, isOpen, logout}) => {
  const classes = useStyles();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
    logout();
  };
  return (
    <div className={classes.root}>
      <AppBar position="static" style={{ background: '#000' }}>
        <Toolbar>
        <Grid className={ classes.imgLogo} item>
            <ShoppingCartIcon /></Grid>
            <div className={classes.grow} />
           
                    {/* <IconButton aria-label="show 4 new mails" color="primary">
                        <Badge badgeContent={10} color="secondary">
                            <FavoriteIcon />
                        </Badge>
                        </IconButton>
                    <IconButton aria-label="show 17 new notifications" color="primary">
                        <Badge badgeContent={5} color="secondary">
                            <ShoppingCartIcon />
                        </Badge>
                    </IconButton> */}
                   <Typography gutterBottom variant="subtitle" component="subtitle" color="primary" className={classes.cardContentTitle}>
                      ¡Hola {user[0].nombre}!
                    </Typography>
                    <Avatar alt={user[0].nombre} 
                        src={
                            user[0].url
                          }
                           className={classes.avatar} onClick={handleClick} />
                                        <Menu
                            id="simple-menu"
                            anchorEl={anchorEl}
                            elevation={0}
                            getContentAnchorEl={null}
                            anchorOrigin={{
                              vertical: 'bottom',
                              horizontal: 'center',
                            }}
                            transformOrigin={{
                              vertical: 'top',
                              horizontal: 'center',
                            }}
                            keepMounted
                            open={Boolean(anchorEl)}
                            onClose={handleClose}
                        >
                            <MenuItem onClick={handleClose}>Mi Perfil</MenuItem>
                            <MenuItem onClick={handleClose}>Mi cuenta</MenuItem>
                            <MenuItem onClick={handleClose}>Salir</MenuItem>
                            {/* <MenuItem onClick={()=> logout(anchorEl)}>Salir</MenuItem> */}
                            
                        </Menu>
             
        </Toolbar>
      </AppBar>
    </div>
  );
}

const mapStateToProps = ({MainReducer}) => {
  //favoritos: state.favoritos,
  //carrito: state.carrito,
  //cartItems: 0,
//favItems:
  console.log(MainReducer);
  return { 
      //cartItems: reducer.cartItems,
      //favItems: reducer.favItems,
      user: MainReducer.user,
      isLogged: MainReducer.isLogged,
      isOpen: MainReducer.isOpen
  }
}

const mapDispatchToProps = (dispatch) =>({
  open_modal:()=> dispatch({ 
      type: OPEN_MODAL
    }),
    close_modal:()=> dispatch({ 
      type: CLOSE_MODAL
    }),
    logout(){ 
      //console.log(ownProps)
       dispatch({ 
      type: LOGOUT
    })
  },
    
})
export default connect(mapStateToProps, mapDispatchToProps)(ButtonAppBar)