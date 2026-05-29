import { _toPDF, _toXLS } from '../../../services/almacenes';
import {HANDLE_CHANGE_SALIDAS, SET_SALIDA, salidas_busqueda} from '../../Actions';


  export const  mapStateToProps = ({reducer}) => {
    const {  user, isLogged, isOpenMSalidas,salidas,salidas_busqueda, almacen_stock } = reducer;
    return { user, isLogged, isOpenMSalidas,salidas,salidas_busqueda, almacen_stock  };
  }
  
 export const mapDispatchToProps = dispatch =>{
  return { 
    handleChange_salidas(value){
              dispatch({
                  type: HANDLE_CHANGE_SALIDAS,
                  payload: value
              })
          },
          set_salidas(value){
                dispatch({
                    type: SET_SALIDA,
                    payload: value
                })
            },
            _busqueda(value, list){

              dispatch({
                type:salidas_busqueda,
                payload: getFilteredByKey(list, "folio", value)
              });
            },

          getPDF(){
              _toPDF();
          },

          getExcel(){
                _toXLS();
            },


          
  
     }  
  };

  function getFilteredByKey(array, key, value) {
    return array.filter(function(e) {
      //return e[key] == value;
      console.log(e[key] + " -"+value )
      return e[key].toLowerCase().indexOf(value.toLowerCase()) !== -1;
    });
  }

  const filterItems = (arr, query) => {
    return arr.filter(el => el.toLowerCase().indexOf(query.toLowerCase()) !== -1)
  }