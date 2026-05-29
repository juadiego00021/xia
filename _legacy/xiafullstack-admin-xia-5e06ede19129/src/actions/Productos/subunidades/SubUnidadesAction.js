//import { _toPDF, _toXLS } from '../../../services/almacenes';
import {HANDLE_CHANGE_SUBUNIDADES,SET_BACKDROP, SET_SUBUNIDADES_SELECT,  BUSQUEDA_SUBUNIDADES, SET_SUBUNIDADES} from '../../Actions';

import {get_all_subunidades } from "./../../../services/subunidades";


  export const  mapStateToProps = ({reducer}) => {
    const {  user, isLogged, isOpenMSubUnidades,subunidades_busqueda, subunidades } = reducer;
    return { user, isLogged, isOpenMSubUnidades,subunidades_busqueda, subunidades  };
  }
  
 export const mapDispatchToProps = dispatch =>{
  return { 
          handleChange_subunidades(value){
              dispatch({
                  type: HANDLE_CHANGE_SUBUNIDADES,
                  payload: value
              })
          },
          set_subunidades(value){
                dispatch({
                    type: SET_SUBUNIDADES_SELECT,
                    payload: value
                })
            },
            _busqueda(value, list){
              dispatch({
                type:BUSQUEDA_SUBUNIDADES,
                payload: getFilteredByKey(list, "proundDescripcion", value)
              });
            },

            _get_subunidades(){
              get_all_subunidades().then(data => {
                console.log(data)
                dispatch({
                  type:SET_SUBUNIDADES,
                  payload: data.luSubUnidadVOs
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
      //console.log(e[key] + " -"+value )
      return e[key].toLowerCase().indexOf(value.toLowerCase()) !== -1;
    });
  }

  const filterItems = (arr, query) => {
    return arr.filter(el => el.toLowerCase().indexOf(query.toLowerCase()) !== -1)
  }