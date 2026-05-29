import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import ListItemText from '@material-ui/core/ListItemText';
import ListItem from '@material-ui/core/ListItem';
import List from '@material-ui/core/List';
import Divider from '@material-ui/core/Divider';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import IconButton from '@material-ui/core/IconButton';
import Typography from '@material-ui/core/Typography';
import CloseIcon from '@material-ui/icons/Close';
import Slide from '@material-ui/core/Slide';
import ShoppingCartIcon from '@material-ui/icons/ShoppingCart';
import FormClientes from './FormClientes';
import { Form, Formik } from 'formik';
import { connect } from "react-redux"
import axios from 'axios';
import { DUMMY_IMAGES,BASEURL_IMGS, BASEURL2 } from "../data";

const useStyles = makeStyles((theme) => ({
  appBar: {
    position: 'relative',
    backgroundColor: "#000000"
  },
  title: {
    marginLeft: theme.spacing(2),
    flex: 1,
    backgroundColor: "#000000"
  },
}));

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

//export default function FullScreenDialog() {
const AutModalAgregarClientehContent =({cartItems, favItems, user, isLogged, props, sign_in, isOpen, close_modal}) => {
  const classes = useStyles();
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div>
      <Button size="large"
              variant="contained"
             onClick={handleClickOpen}>
       Agregar Cliente
      </Button>
      <Dialog fullScreen open={open} onClose={handleClose} TransitionComponent={Transition}>
        <AppBar className={classes.appBar}> 
        
            <Toolbar>
            <ShoppingCartIcon />
           
            <Typography variant="h6" className={classes.title}>
              Agregar Cliente
            </Typography>
            <Button autoFocus color="inherit" onClick={handleClose}>
            <IconButton edge="start" color="inherit" onClick={handleClose} aria-label="close">
              <CloseIcon />
              </IconButton>
            </Button>
          </Toolbar>
        </AppBar>
        <List>
           <FormClientes/>
        </List>
      </Dialog>
    </div>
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
  
  // sign_in:()=> dispatch({ 
  //   type: SIGN_IN
  // }),
  // close_modal:()=> dispatch({ 
  //   type: CLOSE_MODAL
  // })
  
})

export default connect(mapStateToProps, mapDispatchToProps)(AutModalAgregarClientehContent)