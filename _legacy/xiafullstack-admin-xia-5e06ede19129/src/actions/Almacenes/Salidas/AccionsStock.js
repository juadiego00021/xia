import { SET_STOCKS } from '../../Actions';
import { _toPDF, _toXLS } from '../../../services/almacenes';
import {HANDLE_CHANGE_STOCK, SET_STOCK, BUSQUEDA_STOCK} from './../Actions';


  export const  mapStateToProps = ({reducer}) => {
    const {  user, isLogged, isOpenMSTOCK,stock,BUSQUEDA_STOCK } = reducer;
    return { user, isLogged, isOpenMSTOCK,stock,BUSQUEDA_STOCK  };
  }
  
 export const mapDispatchToProps = dispatch =>{
  return { 
          HANDLE_CHANGE_STOCK(value){
              dispatch({
                  type: HANDLE_CHANGE_STOCK,
                  payload: value
              })
          },
          SET_STOCK(value){
                dispatch({
                    type: SET_STOCK,
                    payload: value
                })
            },
            _busqueda(value, list){

              dispatch({
                type:BUSQUEDA_STOCK,
                payload: getFilteredByKey(list, "id", value)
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