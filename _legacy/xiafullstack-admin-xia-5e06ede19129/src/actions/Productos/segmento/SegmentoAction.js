//import { _toPDF, _toXLS } from '../../../services/almacenes';
import {HANDLE_CHANGE_SEGMENTOS,SET_BACKDROP, SET_SEGMENTOS_SELECT, BUSQUEDA_SEGMENTOS, SET_SEGMENTOS} from '../../Actions';
import { get_all_segmentos } from "./../../../services/segmento";

  export const  mapStateToProps = ({reducer}) => {
    const {  user, isLogged, isOpenMSegmento,segmentos_busqueda, segmentos } = reducer;
    return { user, isLogged, isOpenMSegmento,segmentos_busqueda,segmentos  };
  }
  
 export const mapDispatchToProps = dispatch =>{
  return { 
          handleChange_segmentos(value){
              dispatch({
                  type: HANDLE_CHANGE_SEGMENTOS,
                  payload: value
              })
          },
          set_segmento(value){
                dispatch({
                    type: SET_SEGMENTOS_SELECT,
                    payload: value
                })
            },
            _busqueda(value, list){
              dispatch({
                type:BUSQUEDA_SEGMENTOS,
                payload: getFilteredByKey(list, "prosegDescripcion", value)
              });
            },

            _get_segmento(){
              get_all_segmentos().then(data => {
                console.log(data)
                dispatch({
                  type:SET_SEGMENTOS,
                  payload: data.LuSegmentoVOs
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