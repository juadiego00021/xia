//import { _toPDF, _toXLS } from '../../../services/almacenes';
import {HANDLE_CHANGE_MARCAS,SET_BACKDROP, SET_MARCAS,SET_MARCA_SELECT, BUSQUEDA_MARCAS} from '../../Actions';

import { get_all_marcas  } from "./../../../services/marca";
  export const  mapStateToProps = ({reducer}) => {
    const {  user, isLogged, isOpenMMarcas,marcas_busqueda, marcas } = reducer;
    return { user, isLogged, isOpenMMarcas,marcas_busqueda,marcas  };
  }
  
 export const mapDispatchToProps = dispatch =>{
  return { 

    _get_marcas(){
      get_all_marcas().then(data => {
        console.log(data)
        dispatch({
          type:SET_MARCAS,
          payload: data.LuMarcaVOs
          });
          dispatch({
            type:SET_BACKDROP,
            payload: false
            });
        
         })
         .catch(err =>{ console.log(err)
          dispatch({
            type:SET_BACKDROP,
            payload: false
            });
          })
         
    },

          handleChange_marcas(value){
              dispatch({
                  type: HANDLE_CHANGE_MARCAS,
                  payload: value
              })
          },
          set_marca(value){
                dispatch({
                    type: SET_MARCA_SELECT,
                    payload: value
                })
            },
            _busqueda(value, list){
              dispatch({
                type:BUSQUEDA_MARCAS,
                payload: getFilteredByKey(list, "promarDescripcion", value)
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
      //console.log(e[key] + " -"+value )
      return e[key].toLowerCase().indexOf(value.toLowerCase()) !== -1;
    });
  }

  const filterItems = (arr, query) => {
    return arr.filter(el => el.toLowerCase().indexOf(query.toLowerCase()) !== -1)
  }