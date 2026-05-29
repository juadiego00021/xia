import { _toPDF, _toXLS, get_stock_alm, get_movimientos, get_all } from '../../services/almacenes';
import {HANDLE_CHANGE_ALMACENES, SET_ALMACEN, SET_BACKDROP,BUSQUEDA_ALMACEN, SET_STOCK, SET_ALM_MOVS, SET_ALMACENES} from './../Actions';

import { ordenarJSON } from '../../Utils/Utils';

  export const  mapStateToProps = ({reducer}) => {
    const {  user, isLogged, isOpenMAlmacenes,almacenes,almacenes_busqueda } = reducer;
    return { user, isLogged, isOpenMAlmacenes,almacenes,almacenes_busqueda  };
  }
  
 export const mapDispatchToProps = dispatch =>{
  return { 
          handleChange_almacenes(value){
              dispatch({
                  type: HANDLE_CHANGE_ALMACENES,
                  payload: value
              })
          },
          set_almacen(value){
                dispatch({
                    type: SET_ALMACEN,
                    payload: value
                })
                dispatch({
                  type:SET_STOCK,
                  payload: []
                  });
                  dispatch({
                    type:SET_ALM_MOVS,
                    payload: []
                    });
                dispatch({
                  type:SET_BACKDROP,
                  payload: false
                  });


            },

            set_stock(value){
                
              get_stock_alm(value.id_store).then(data => {
                //console.log(data)
                if(data.tipo === "success"){
                  dispatch({
                    type:SET_STOCK,
                    payload: data.value.detalleCargaVOs
                    });
                }else{
                  dispatch({
                    type:SET_STOCK,
                    payload: []
                    });
                }
                
                  // dispatch({
                  //   type:SET_BACKDROP,
                  //   payload: false
                  //   });
                
                })
                .catch(err => console.log(err))

              
          },
          set_movimientos(value){
                console.log("value setMovimientos ==>", value)
            get_movimientos(value.id_store).then(data => {
              
              console.log("data getMovimientos ==>", data)
              // dispatch({
              //   type:SET_ALM_MOVS,
              //   payload:  data.movimientoAlmVOs
              //   });
                if(data.tipo === "success"){
                  dispatch({
                    type:SET_ALM_MOVS,
                    payload:  data.value.movimientoAlmVOs === null ?  [] : data.value.movimientoAlmVOs
                    });
                }else{
                  dispatch({
                    type:SET_STOCK,
                    payload: []
                    });
                }
                // dispatch({
                //   type:SET_BACKDROP,
                //   payload: false
                //   });
              
              })
              .catch(err => console.log(err))

            
        },
          
          backdrop(value){
            dispatch({
              type:SET_BACKDROP,
              payload: value
              });
          },
            _busqueda(value, list){

              dispatch({
                type:BUSQUEDA_ALMACEN,
                payload: getFilteredByKey(list, "erp_code", value)
              });
            },

          getPDF(){
              _toPDF();
          },

          getExcel(){
                _toXLS();
            },
            get_almacenes(){
              get_all().then(data => {
               
                //payload: data.lsStore
              dispatch({
                type:SET_ALMACENES,
                payload: data.lsStore !== [] ? ordenarJSON(data.lsStore, 'id_store', 'asc') : data.lsStore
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