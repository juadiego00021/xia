//import { _toPDF, _toXLS } from '../../../services/almacenes';
import {HANDLE_CHANGE_UNIDADES,SET_BACKDROP, SET_UNIDADES_SELECT,  BUSQUEDA_UNIDADES, SET_UNIDADES} from '../../Actions';
import { get_all_unidades } from "./../../../services/unidad";

  export const  mapStateToProps = ({reducer}) => {
    const {  user, isLogged, isOpenMUnidades,unidades_busqueda, unidades } = reducer;
    return { user, isLogged, isOpenMUnidades,unidades_busqueda,unidades  };
  }
  
 export const mapDispatchToProps = dispatch =>{
  return { 
          handleChange_unidades(value){
              dispatch({
                  type: HANDLE_CHANGE_UNIDADES,
                  payload: value
              })
          },
          set_unidades(value){
                dispatch({
                    type: SET_UNIDADES_SELECT,
                    payload: value
                })
            },
            _busqueda(value, list){
              dispatch({
                type:BUSQUEDA_UNIDADES,
                payload: getFilteredByKey(list, "proundDescripcion", value)
              });
            },

            _get_unidades(){
              get_all_unidades().then(data => {
                console.log(data)
                dispatch({
                  type:SET_UNIDADES,
                  payload: data.LuProductoVOs
                  });
                 
                  dispatch({
                    type:SET_BACKDROP,
                    payload: false
                    });
                 })
                 .catch(err => {
                  console.log(err)
                  dispatch({
                    type:SET_BACKDROP,
                    payload: false
                    });
                })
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