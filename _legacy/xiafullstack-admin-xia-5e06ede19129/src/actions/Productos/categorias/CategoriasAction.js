import { _toPDF, _toXLS } from '../../../services/almacenes';
import {HANDLE_CHANGE_PRODUCTOS,SET_BACKDROP, SET_PRODUCTO_SELECT, BUSQUEDA_ALMACEN, BUSQUEDA_PRODUCTO} from '../../Actions';


  export const  mapStateToProps = ({reducer}) => {
    const {  user, isLogged, isOpenMProductos,productos_busqueda, productos } = reducer;
    return { user, isLogged, isOpenMProductos,productos_busqueda,productos  };
  }
  
 export const mapDispatchToProps = dispatch =>{
  return { 
          handleChange_productos(value){
              dispatch({
                  type: HANDLE_CHANGE_PRODUCTOS,
                  payload: value
              })
          },
          set_producto(value){
                dispatch({
                    type: SET_PRODUCTO_SELECT,
                    payload: value
                })
            },
            _busqueda(value, list){
              dispatch({
                type:BUSQUEDA_PRODUCTO,
                payload: getFilteredByKey(list, "producDescripcion", value)
              });
            },

          // getPDF(){
          //     _toPDF();
          // },

          // getExcel(){
          //       _toXLS();
          //   },


          backdrop(value){
            dispatch({
              type:SET_BACKDROP,
              payload: value
              });
          }
  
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