// import 
// { 
//   SET_SNACKBAR, SET_BACKDROP,SET_RESUME, SET_CART
// } from '../ActionMain';
// import { get_all } from "../../services/main";
// import { SET_PRODUCTOS } from '../ActionMain';
// import { _today } from "../../Utils/Fecha";


export const mapStateToProps = ({MainReducer}) => {
   const { user, alm_movimientos, alm_mov_detalle, totales_corte, totales_mov, alm_movimientos_totales  } = MainReducer;
    return {   user, alm_movimientos, alm_mov_detalle, totales_corte, totales_mov, alm_movimientos_totales
    }
  }
  
 export const mapDispatchToProps = dispatch =>({

  // backdrop(value){
  //   dispatch({
  //     type:SET_BACKDROP,
  //     payload: value
  //     });
  // },

  
  })