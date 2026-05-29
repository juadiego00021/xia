import { _toPDF, _toXLS } from '../../../services/almacenes';
import {HANDLE_CHANGE_ENTRADAS, SET_ENTRADA, BUSQUEDA_ENTRADA} from './../../Actions';


  export const  mapStateToProps = ({reducer}) => {
    const {  user, isLogged, isOpenMEntradas,entradas,entradas_busqueda } = reducer;
    return { user, isLogged, isOpenMEntradas,entradas,entradas_busqueda  };
  }
  
 export const mapDispatchToProps = dispatch =>{
  return { 
          handleChange_entradas(value){
              dispatch({
                  type: HANDLE_CHANGE_ENTRADAS,
                  payload: value
              })
          },
          set_almacen(value){
                dispatch({
                    type: SET_ENTRADA, //item seleccionado
                    payload: value
                })
            },
            _busqueda(value, list){

              dispatch({
                type:BUSQUEDA_ENTRADA,
                payload: getFilteredByKey(list, "erp_code", value)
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