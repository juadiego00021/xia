import React from 'react';
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogTitle from '@material-ui/core/DialogTitle';
import useMediaQuery from '@material-ui/core/useMediaQuery';
import { useTheme } from '@material-ui/core/styles';
import PersonIcon from '@material-ui/icons/Person';
import TextField from '@material-ui/core/TextField';
import SearchIcon from '@material-ui/icons/Search';
import InputAdornment from '@material-ui/core/InputAdornment';
import ModalAgregarClientes from './ModalAgregarCliente';
import TablaClientes from './TablaClientes';
import Grid from "@material-ui/core/Grid";
import { connect } from "react-redux"
import axios from 'axios';
import { DUMMY_IMAGES,BASEURL_IMGS, BASEURL2 } from "../data";

import {REMOVE_CART, GET_TOTAL_AMOUNT, ADD_ITEMS, MINUS_ITEMS, ADD_CART, GET_ITEMS} from '../actions/ActionMain';


//export default function ModalCliente() {
  const  ModalCliente = ({ get_clientes,get_clientes_ID,carrito,removeCart,add_cart,articulos  }) => {
  const [open, setOpen] = React.useState(false);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));

  const handleClickOpen = () => {
    get_clientes();
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleOnKeyUp= (event) => {
    console.log("keydown "+event.key )
    if (event.key === 'Enter') {
      get_clientes_ID(event.target.value)
    }
  };
  

  return (
    <Grid  > 
      <Button variant="contained" onClick={handleClickOpen} >
      <PersonIcon  style={{ fontSize: 40 }}/>
        Clientes
      </Button>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
       
      >
        <DialogTitle id="responsive-dialog-title">{"Clientes"}</DialogTitle>
     
      <DialogContent>
      <TextField
        id=""
        label="Buscar"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
        onKeyDown={handleOnKeyUp}
        // onKeyDown={event => {
        //   if (event.key === 'Enter') {
        //     get_clientes_ID(this.state.value)
        //   }
        // }}
      />
          <TablaClientes/>
        </DialogContent>
        <DialogActions>
          <Button>
           <ModalAgregarClientes/>
          </Button>
          <Button onClick={handleClose} autoFocus size="large"
              variant="contained"
            >
            Aceptar
          </Button>
        </DialogActions>
      </Dialog>
      </Grid>
  );
}


const  mapStateToProps = ({MainReducer}) => {
  //carrito: state.carrito,
  const { carrito,articulos } = MainReducer;
  return { carrito,articulos };
}

const mapDispatchToProps = dispatch => {
  return { 
  //   removeCart:(item)=> dispatch({ 
  //   type: REMOVE_CART,
  //   item: item
  // }),
  // add_items_Cart:(item)=> dispatch({ 
  //   type: ADD_ITEMS,
  //   item: item.id
  // }),
  // remove_items_Cart:(item)=> dispatch({ 
  //   type: MINUS_ITEMS,
  //   item: item.id
  // }),
  // add_cart:(item)=> dispatch({ 
  //     type: ADD_CART,
  //      item
  //   }),
    
  //   get_items:()=> dispatch({ 
  //     type: GET_ITEMS
  //   }),
  // get_total_amount:()=> dispatch({ 
  //   type: GET_TOTAL_AMOUNT
  // })
  get_clientes(){
    //get clientes
    axios.get(BASEURL2 + "/clientes/mostrarClientes")
    .then(res => {
      //console.log(res.data.ClientVO);
      const clientes = res.data.ClientVO;
      console.log(clientes);
            dispatch({
            type:"GET_CLIENTES",
              payload: clientes

            });
       })
  },
  get_clientes_ID(id){
    console.log("buscar:"+id)
    //get clientes
    axios.get('http://ec2-34-219-234-233.us-west-2.compute.amazonaws.com:8080/selling/clientes/buscarClienteXid',
    {
      "sysusrPassword":"p4ssw0rd",
      "sUsuario":"myuser"
    }
    )
    .then(res => {
      //console.log(res.data.ClientVO);
      const clientes = res.data.ClientVO;
      console.log(clientes);
            dispatch({
            type:"GET_CLIENTES",
              payload: clientes

            });
       })
       .catch(error => {
        console.log('response: ', error.response.data);
      });
  }

}
};
// const mapStateToProps = state =>({
//   carrito: state.carrito,
  
// })

// const mapDispatchToProps = dispatch => ({
//       eliminaCart(item){
//         dispatch({
//           type: "QUITAR_CART",
//           item
//         })
//       }
// })

// export default connect(mapStateToProps, mapDispatchToProps)(CartItems)
export default connect(mapStateToProps,mapDispatchToProps)(ModalCliente)