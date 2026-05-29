import React, { useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import Paper from '@material-ui/core/Paper';
import AddShoppingCartIcon from '@material-ui/icons/AddShoppingCart';

import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemAvatar from '@material-ui/core/ListItemAvatar';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemSecondaryAction from '@material-ui/core/ListItemSecondaryAction';
import ListItemText from '@material-ui/core/ListItemText';
import Avatar from '@material-ui/core/Avatar';
import IconButton from '@material-ui/core/IconButton';
import FormGroup from '@material-ui/core/FormGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Checkbox from '@material-ui/core/Checkbox';

import Typography from '@material-ui/core/Typography';
import FolderIcon from '@material-ui/icons/Folder';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';

import DeleteIcon from '@material-ui/icons/Delete';
import Divider from '@material-ui/core/Divider';


import { connect } from "react-redux"
//import { DUMMY_IMAGES } from "../../data";

import {REMOVE_CART, GET_TOTAL_AMOUNT, ADD_ITEMS, MINUS_ITEMS,ONSELECT} from '../actions/ActionMain';
const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1
  },
  button: {
    padding: theme.spacing(2),
    margin: 2
  },
  paper: {
    padding: theme.spacing(2),
    textAlign: 'left',
    
  },
  demo: {
    backgroundColor: theme.palette.background.paper,
  },
  title: {
    margin: theme.spacing(4, 0, 2),
  },
  title2:{
    color:  theme.palette.primary
  }
}));






// export default function ListarProductos() {
const  ListarProductos = ({ carrito,total, selected,removeCart,onSelect  }) => {
  const classes = useStyles();
 

  if(carrito.length === 0){
    return ( <div >
           <Grid container spacing={2}>
                <Grid item xs={12} md={12}>
                    <Typography variant="h6" className={classes.title}>
                    Tu Orden:
                    </Typography>
                    {/* <div className={classes.title2}>
                        <p>Su carro de compra esta vacio</p>
                    </div> */}
                    <Typography variant="title" className={classes.title2}>
                    Su carro de compra esta vacio
                    </Typography>
                  </Grid>
                </Grid>
                {/* <Grid justify="left" >
                <Grid item >
                    <Paper className={classes.paper} elevation={0} >
                        <AddShoppingCartIcon color="disabled" style={{ fontSize: 300 }}/>
                        <p>Su carro de compra esta vacio</p>
                    </Paper>
                  </Grid>
                </Grid> */}
      </div>
      );
  }

  return (
    <div>
      <Grid container spacing={2}>
      <Grid item xs={12} md={12}>
          <Typography variant="h6" className={classes.title}>
           Tu Orden:
          </Typography>
          <div className={classes.demo}>
            <List dense={true}>
                  {
                    carrito.map((item,key)=>( 
                          <ListItem onClick={()=> onSelect(item)} key={item.id}
                          selected={selected === item.id}
                          >
                               {/* <ListItemIcon>
                                <FolderIcon />
                              </ListItemIcon>  */}
                              <ListItemAvatar>
                              <Avatar >{item.cantidad}</Avatar> 
                              </ListItemAvatar>
                              <ListItemText
                                primary={item.descripcion}
                                secondary={'Precio Unitario: '+ item.precio}
                              />
                              <Typography variant="h6" className={classes.title2}>
                                  {item.total} 
                              </Typography>
                              {/* <ListItemSecondaryAction>
                              <IconButton edge="end" aria-label="delete"> */}
                              {/* <IconButton edge="end" aria-label="delete" onClick={()=> removeCart(item)}> */}
                                {/* <DeleteIcon />
                              </IconButton>
                            </ListItemSecondaryAction> */}
                          </ListItem>

                     ))
                  }
                
            </List>
          </div>
          <Divider />
          <TableContainer >
              <Table className={classes.table} size="small" >
                
                <TableBody>
                  
                    <TableRow >
                      <TableCell component="th" scope="row">
                          <Typography variant="h6" className={classes.title}>
                          Total:
                          </Typography>
                      </TableCell>
                      <TableCell align="right">
                          <Typography variant="h6" className={classes.title}>
                            {total}
                          </Typography>
                      </TableCell>
                      
                    </TableRow>
                
                </TableBody>
              </Table>
            </TableContainer>   
        </Grid>
      </Grid>
    </div>
  );
}


const  mapStateToProps = ({MainReducer}) => {
  //carrito: state.carrito,
  const { carrito, total,selected } = MainReducer;
  return { carrito, total,selected };
}

const mapDispatchToProps = dispatch => {
  return { 
    removeCart:(item)=> dispatch({ 
    type: REMOVE_CART,
    item: item
  }),
  add_items_Cart:(item)=> dispatch({ 
    type: ADD_ITEMS,
    item: item.id
  }),
  remove_items_Cart:(item)=> dispatch({ 
    type: MINUS_ITEMS,
    item: item.id
  }),
  onSelect:(item)=> dispatch({ 
    type: ONSELECT,
    item: item.id
  }),
  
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
export default connect(mapStateToProps,mapDispatchToProps)(ListarProductos)