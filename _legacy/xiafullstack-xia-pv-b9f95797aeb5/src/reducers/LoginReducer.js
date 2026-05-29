import { ADD_ITEMS,MINUS_ITEMS,REMOVE_FAVS,REMOVE_CART, GET_TOTAL_AMOUNT, ADD_CART, ADD_FAVS,GET_ITEMS,SIGN_IN,OPEN_MODAL,CLOSE_MODAL,ADD_CART_F,LOGOUT } from './../actions/ActionLogin';
//  import { getItems } from './../api';

//import axios from 'axios';
import {initialStore} from "./../store/store";

function LoginReducer(state = initialStore, action){
    console.log({state, action})

    

  
    return state;
  }


 



  export default LoginReducer;