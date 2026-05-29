//import { _toPDF, _toXLS } from '../../../services/almacenes';
import {HANDLE_CHANGE_FABRICANTE,SET_BACKDROP, SET_FABRICANTE_SELECT, BUSQUEDA_FABRICANTE, SET_FABRICANTE} from '../../Actions';
import { get_all_fabricantes } from "./../../../services/fabricante";

  export const  mapStateToProps = ({reducer}) => {
    const {  user, isLogged, isOpenMFabricante,fabricantes_busqueda, fabricantes } = reducer;
    return { user, isLogged, isOpenMFabricante,fabricantes_busqueda,fabricantes  };
  }
  
 export const mapDispatchToProps = dispatch =>{
  return { 
          handleChange_fabricantes(value){
              dispatch({
                  type: HANDLE_CHANGE_FABRICANTE,
                  payload: value
              })
          },
          set_fabricante(value){
                dispatch({
                    type: SET_FABRICANTE_SELECT,
                    payload: value
                })
            },
            _busqueda(value, list){
              dispatch({
                type:BUSQUEDA_FABRICANTE,
                payload: getFilteredByKey(list, "profteDescripcion", value)
              });
            },
            _get_fabricante(){
              get_all_fabricantes().then(data => {
                console.log(data)
                dispatch({
                  type:SET_FABRICANTE,
                  payload: data.LuFabricanteVO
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