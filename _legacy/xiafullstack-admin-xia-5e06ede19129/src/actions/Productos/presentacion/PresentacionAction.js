//import { _toPDF, _toXLS } from '../../../services/presentacion';
import {SET_BACKDROP,BUSQUEDA_PRESENTACION,HANDLE_CHANGE_PRESENTACION,SET_PRESENTACION_SELECT, SET_PRESENTACION } from '../../Actions';
import { get_all_presentacion } from "./../../../services/presentacion";

  export const  mapStateToProps = ({reducer}) => {
    const {  user, isLogged, isOpenMPresentacion,presentacion_busqueda, presentacion } = reducer;
    return { user, isLogged, isOpenMPresentacion,presentacion_busqueda,presentacion  };
  }
  
 export const mapDispatchToProps = dispatch =>{
  return { 
          handleChange_presentacion(value){
              dispatch({
                  type: HANDLE_CHANGE_PRESENTACION,
                  payload: value
              })
          },
          set_presentacion(value){
                dispatch({
                    type: SET_PRESENTACION_SELECT,
                    payload: value
                })
            },

            _get_presentacion(){
              get_all_presentacion().then(data => {
                console.log(data)
                dispatch({
                  type:SET_PRESENTACION,
                  payload: data.rolesVOs
                  });
                  dispatch({
                    type:SET_BACKDROP,
                    payload: false
                    });
                
                 })
                 .catch(err => { 
                  console.log(err);
                  dispatch({
                    type:SET_BACKDROP,
                    payload: false
                    });
                 })
            },
            _busqueda(value, list){
              dispatch({
                type:BUSQUEDA_PRESENTACION,
                payload: getFilteredByKey(list, "propreDescripcion", value)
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