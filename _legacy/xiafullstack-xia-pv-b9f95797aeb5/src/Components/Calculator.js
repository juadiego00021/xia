import React, { useState } from "react";
import ReactDOM from "react-dom";import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Grid from "@material-ui/core/Grid";
import Button from "@material-ui/core/Button";
import Paper from '@material-ui/core/Paper';
import ArrowForwardIosIcon from '@material-ui/icons/ArrowForwardIos';
import CreditCardIcon from '@material-ui/icons/CreditCard';
import DeleteIcon from '@material-ui/icons/Delete';
import ModalCliente from './ModalCliente';
import AddIcon from '@material-ui/icons/Add';
import RemoveIcon from '@material-ui/icons/Remove';


import { connect } from "react-redux"
//import { DUMMY_IMAGES } from "../../data";

import {REMOVE_CART, GET_TOTAL_AMOUNT, ADD_ITEMS,MINUS_ITEMS,ONSELECT} from '../actions/ActionMain';


const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1
  },
  button: {
    padding: theme.spacing(2),
    margin: 1
  },
  paper: {
    padding: theme.spacing(1),
    textAlign: 'center',
    background: "#ffffff",
    
     },
   buttons:{
    //backgroundColor: 'green',
   },
   numeros: {
    // backgroundColor: 'black',
   },
   numerofila:{
     
    //backgroundColor: 'yellow',
    
   },
   numerofila2:{
    //backgroundColor: 'yellow',
    padding: theme.spacing(2),
    margin: 2
   }
}));

//export default function Calculator() {
const  Calculator = ({  removeCart, remove_items_Cart, add_items_Cart  }) => {
  const classes = useStyles();
  const [count, setCount] = useState("");

  return (
    <div>
      {/* <TextField
        id="standard-read-only-input"
        label="Resultado"
        className={classes.textField}
        margin="normal"
        value={count}
        InputProps={{
          readOnly: true
        }} />*/}
      
      

      <Grid container direction="row" xs={12} sm={12}> 
        <Grid item xs={12} sm={5} className={classes.buttons} >
              
              <Grid item xs={12} sm={12} className={classes.numerofila2} > 
                <ModalCliente/>
              </Grid>
              <Grid item xs={12} sm={12} className={classes.numerofila2}  > 
                  <Button
                    onClick={() => setCount(count + "")}
                    variant="contained"
                    
                    className={classes.button}
                  >
                      <CreditCardIcon  style={{ fontSize: 30 }}/>
                    Pagos
                  </Button>
              </Grid>
                
                
            
        </Grid>
        
        <Grid item xs={12} sm={7}   className={classes.numeros}>
          <Grid item xs={12} sm={12} className={classes.numerofila}>
          <Button
              onClick={() => setCount(count + "1")}
              size="large"
              variant="contained"
            
              className={classes.button}
            >1</Button>
            <Button
              onClick={() => setCount(count + "2")}
              size="large"
              variant="contained"
              
              className={classes.button}
            >2</Button>
            <Button
              onClick={() => setCount(count + "3")}
              size="large"
              variant="contained"
              className={classes.button}
            >3</Button>
            <Button
              onClick={() => removeCart()}
              size="large"
              variant="contained"
              className={classes.button}
            >   
               {/* <IconButton edge="end" aria-label="delete" onClick={()=> removeCart(item)}>  */}
                 <DeleteIcon />
              {/* </IconButton> */}
          </Button>
          </Grid>
          <Grid item xs={12} sm={12} className={classes.numerofila}>
          <Button
              onClick={() => setCount(count + "4")}
              size="large"
              variant="contained"
             
              className={classes.button}
            >
              4
            </Button>
            <Button
              onClick={() => setCount(count + "5")}
              size="large"
              variant="contained"
              
              className={classes.button}
            >
              5
            </Button>
            <Button
              onClick={() => setCount(count + "6")}
              size="large"
              variant="contained"
            
              className={classes.button}
            >
              6
            </Button>
            <Button
              onClick={() => add_items_Cart()}
              size="large"
              variant="contained"
             
              className={classes.button}
            >
              <AddIcon />
            </Button>
          </Grid>
          <Grid item xs={12} sm={12} className={classes.numerofila}>
          <Button
              onClick={() => setCount(count + "7")}
              size="large"
              variant="contained"
            
              className={classes.button}
            >
              7
            </Button>
            <Button
              onClick={() => setCount(count + "8")}
              size="large"
              variant="contained"
             
              className={classes.button}
            >
              8
            </Button>
            <Button
              onClick={() => setCount(count + "9")}
              size="large"
              variant="contained"
              
              className={classes.button}
            >
              9
            </Button>
            <Button
              onClick={() => remove_items_Cart()}
              size="large"
              variant="contained"
            
              className={classes.button}
            >
              <RemoveIcon />
            </Button>
          </Grid>
          <Grid item xs={12} sm={12} className={classes.numerofila}>
          <Button
              onClick={() => setCount(count + "0")}
              size="large"
              variant="contained"
             
              className={classes.button}
            >
              &nbsp;
            </Button>
            <Button
              onClick={() => setCount("0")}
              size="large"
              variant="contained"
              color="inherit"
              className={classes.button}
            >
              0
            </Button>
            <Button
              onClick={() => setCount(eval(count))}
              size="large"
              variant="contained"
             
              className={classes.button}
            >
              &nbsp;
            </Button>
            <Button
              onClick={() => setCount(count + "+")}
              size="large"
              variant="contained"
            
              className={classes.button}
            >
              &nbsp;
            </Button>
          </Grid>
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
    removeCart:()=> dispatch({ 
    type: REMOVE_CART,
    //item: item
  }),
  add_items_Cart:()=> dispatch({ 
    type: ADD_ITEMS,
    //item: item.id
  }),
  remove_items_Cart:()=> dispatch({ 
    type: MINUS_ITEMS,
    //item: item.id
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
export default connect(mapStateToProps,mapDispatchToProps)(Calculator)