import 
{ 
  SET_SNACKBAR, SET_BACKDROP,SET_RESUME, SET_CART
} from '../ActionMain';
import { get_all } from "../../services/main";
import { SET_PRODUCTOS } from '../ActionMain';
// import { _today } from "../../Utils/Fecha";


export const mapStateToProps = ({MainReducer}) => {
   //console.log(reducer);
   const { clientes_selecionado, clientes } = MainReducer;
    return {  clientes_selecionado, clientes
        //    entrada_selected: reducer.entrada_selected,
        //    productos: reducer.productos,
        //    unidades: reducer.unidades,
        //    almacenes: reducer.almacenes,
        //    almacen_selected: reducer.almacen_selected,
        //    user: reducer.user,
        //    productos_catalogos: reducer.productos_catalogos
    }
  }
  
 export const mapDispatchToProps = dispatch =>({

  backdrop(value){
    dispatch({
      type:SET_BACKDROP,
      payload: value
      });
  },

  resetValue(){
    dispatch({
      type: SET_CART,
      payload: []
    });
  
    dispatch({
      type: SET_RESUME,
      payload: { subtotal: 0,descuento: 0, total:0}
  });
  }



    


  })