import React from 'react';
import { withStyles, makeStyles } from '@material-ui/core/styles';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import Paper from '@material-ui/core/Paper';
import { connect } from "react-redux"
//import { DUMMY_IMAGES,BASEURL_IMGS } from "../../data";

import {REMOVE_CART, GET_TOTAL_AMOUNT, ADD_ITEMS, MINUS_ITEMS, ADD_CART, GET_ITEMS} from '../actions/ActionMain';

const StyledTableCell = withStyles((theme) => ({
  head: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  body: {
    fontSize: 14,
  },
}))(TableCell);

const StyledTableRow = withStyles((theme) => ({
  root: {
    '&:nth-of-type(odd)': {
      backgroundColor: theme.palette.action.hover,
    },
  },
}))(TableRow);

function createData(id, nombre, apellido) {
  return {id, nombre, apellido };
}

const rows = [
  createData(159,'Lola','Sanchez'),
  
];

const useStyles = makeStyles({
  table: {
    minWidth: 500,
  },
  paper: {
    paddingTop: 2,
  }

});

//export default function TablaClientes() {
const  TablaClientes = ({ clientes}) => {
  const classes = useStyles();

  return (
    <TableContainer component={Paper} className={classes.paper}>
      <Table className={classes.table} aria-label="customized table">
        <TableHead>
          <TableRow>
          
            <StyledTableCell align="center">ID</StyledTableCell>
            <StyledTableCell align="center">NOMBRE</StyledTableCell>
            <StyledTableCell align="center">CORREO</StyledTableCell>
           
          </TableRow>
        </TableHead>
        <TableBody>
          {clientes.map((row) => (
            <StyledTableRow key={row.clienteId}>
              <StyledTableCell  align="center" component="th" scope="row">
              {row.clienteId}
              </StyledTableCell>
              <StyledTableCell align="center"> {row.clienteNombre} {row.clienteApPat}</StyledTableCell>
              <StyledTableCell align="center">{row.clienteCorreo}</StyledTableCell>
           
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

const  mapStateToProps = ({MainReducer}) => {
  //carrito: state.carrito,
  const { clientes,carrito,articulos } = MainReducer;
  return { clientes,carrito,articulos };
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
export default connect(mapStateToProps,mapDispatchToProps)(TablaClientes)
