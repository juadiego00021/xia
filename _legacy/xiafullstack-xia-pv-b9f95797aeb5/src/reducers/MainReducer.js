import { SET_THEME, REDIRECT,ADD_ITEMS,MINUS_ITEMS,REMOVE_FAVS,REMOVE_CART, ADD_CLIENTE,
  GET_TOTAL_AMOUNT,GET_CLIENTES, ADD_CART,ONSELECT, ADD_FAVS,GET_ITEMS,SIGN_IN,OPEN_MODAL,
  CLOSE_MODAL,ADD_CART_F,LOGOUT,SET_PRODUCTO_SELECT,SET_PRODUCTOS, SET_CART,SET_RESUME,
  SET_BACKDROP, SET_SNACKBAR, SET_ERROR_LOGIN, SET_ALM_MOVS,SET_ALM_MOVS_TOTALES ,SET_ALM_MOVS_CORTE, SET_TOTALES_MOVS_CORTE, 
  SET_TOTALES_MOVS_RES, SET_DATOS_TICKET, SET_REIMPRIMIR, SET_MODAL_ARTICULOS,SET_ARTICULOS_ENCONTRADOS } from './../actions/ActionMain';
//  import { getItems } from './../api';
import { CART_ITEM } from "../data";
//import axios from 'axios';
import {initialStore} from "./../store/store";

function MainReducer(state = initialStore, action){
    console.log({state, action})
    switch (action.type) {
      case REDIRECT:
        return { ...state,redirectTo: action.payload }
      case SET_THEME:
        return {
          ...state,
          darkMode: action.payload
        }
        case SET_BACKDROP:
          return{
           ...state,
           backdrop:  action.payload,
           }
     case SET_SNACKBAR:
             return{
              ...state,
              snack:  action.payload,
              }  
              case SIGN_IN: 
              return{
                ...state,
                user: action.payload,
                isLogged: true,
            }
          case LOGOUT: 
            return{
              ...state,
              user: [],
              isLogged: false
            }
          case  SET_ERROR_LOGIN:
            return{
              ...state,
              errorlogin:  action.payload,
              }
        
        case SET_PRODUCTO_SELECT:
        return{
           ...state,
           producto_selected: action.payload,
       }
       case SET_PRODUCTOS:
              return{
                 ...state,
                 articulos: action.payload,
                 articulos_busqueda: action.payload,
             }
        case SET_CART:
            return{
                ...state,
                articulos_seleccionados: action.payload,
              }
        case SET_RESUME:
                return{
                    ...state,
                    resumen_orden: action.payload,
                  }
        case SET_ALM_MOVS:
          return{
            ...state,
            alm_movimientos: action.payload,
          }
          case SET_ALM_MOVS_CORTE:
          return{
            ...state,
            alm_mov_detalle: action.payload,
          }
          case SET_ALM_MOVS_TOTALES:
          return{
            ...state,
            alm_movimientos_totales: action.payload,
          }
          
          case SET_TOTALES_MOVS_CORTE:
          return{
            ...state,
            totales_corte: action.payload,
          }
          case SET_TOTALES_MOVS_RES:
          return{
            ...state,
            totales_mov: action.payload,
          }
          case SET_DATOS_TICKET:
          return{
            ...state,
            datos_ticket: action.payload,
          }
          case SET_REIMPRIMIR:
                return{
                    ...state,
                    reimprime: action.payload,
                  }
          case SET_MODAL_ARTICULOS:
            return{
            ...state,
            openModal: action.payload,
          }
          case SET_ARTICULOS_ENCONTRADOS:
            return{
              ...state,
             articulosEncontrados: action.payload,
          }  
                  
                  
        default:
          return state
      }
    

    return state;
  }
//  function modificarElemento(list, item){
//   console.log("entra buscar elemento");
//   for(var i = 0; i < list.length; i++) {
//     console.log(list[i] + "elemento" + item)

//     if (list[i].id=== item) {
//          // alert("se encuentra objeto!.");
//          console.log("encontrado");
//         return i;
//     }

//   }
//   return -1;
//  }


  export default MainReducer;