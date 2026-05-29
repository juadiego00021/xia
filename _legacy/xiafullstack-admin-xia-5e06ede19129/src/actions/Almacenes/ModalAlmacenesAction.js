import {HANDLE_CHANGE_ALMACENES, SET_ALMACENES, SET_SNACKBAR, SET_ALMACEN, SET_ALM_MOVS, SET_STOCK} from './../Actions';

import { save, get_all, _delete, update } from "./../../services/almacenes";
import { ordenarJSON } from "./../../Utils/Utils";

export const mapStateToProps = ({reducer}) => {
   console.log(reducer);
    return { 
           almacen_selected: reducer.almacen_selected,
           almacen_stock: reducer.almacen_stock,
           alm_movimientos: reducer.alm_movimientos,
        // favItems: reducer.favItems,
        // user: reducer.user,
        // isLogged: reducer.isLogged,
        // isOpen: reducer.isOpen
    }
  }
  
  
 export const mapDispatchToProps = dispatch =>({

  handleChange_almacenes(value){
    dispatch({
        type: HANDLE_CHANGE_ALMACENES,
        payload: value
    })
    dispatch({
      type:SET_ALM_MOVS,
      payload: []
      });
      dispatch({
        type:SET_STOCK,
        payload: []
        });
},
alertas(value){
  dispatch({
    type: SET_SNACKBAR,
    payload:{open:true,text:value,severity:'error'}
});
},
  register(values){

      
         console.log(values)
         var itemToInsert = JSON.stringify({
          "erp_code": values.codigo.toUpperCase(),
          "description": values.nombre.toUpperCase(),
          "location": {
                        "calle":values.direccion.toUpperCase(),
                        "colonia":values.colonia.toUpperCase(),
                        "codigo_postal":values.cp,
                        "estado":" ",
                        "municipio":" ",
                        "pais":" "
                      },
          "store_kind": values.tipo.toUpperCase()
       });    
      
       
       save(itemToInsert).then(data => {  
            console.log(data);
            get_all().then(data => {
                dispatch({
                  type:SET_ALMACENES,
                  //payload: data.lsStore
                  payload: data.lsStore !== [] ? ordenarJSON(data.lsStore, 'id_store', 'asc') : data.lsStore
                  });

                  dispatch({
                    type: HANDLE_CHANGE_ALMACENES,
                    payload: false
                })

                

            })
            .catch(err => {
              console.log(err)
              dispatch({
                  type: HANDLE_CHANGE_ALMACENES,
                  payload: false
              })
             
            })

            //registro existoso
            dispatch({
              type: SET_SNACKBAR,
              payload:{open:true,text:'Registro Exitoso',severity:'success'}
          });

       })
       .catch(err => {
         console.log(err)
         dispatch({
          type: SET_SNACKBAR,
          payload:{open:true,text:'Error al Guardar.',severity:'error'}
      });
        })
   },

   _deleteiTem(value){
      _delete(value.id_store).then(data => {  
       console.log(data);
       get_all().then(data => {
           dispatch({
             type:SET_ALMACENES,
             //payload: data.lsStore
             payload: data.lsStore !== [] ? ordenarJSON(data.lsStore, 'id_store', 'asc') : data.lsStore
             });

             dispatch({
               type: HANDLE_CHANGE_ALMACENES,
               payload: false
           })

       })
       .catch(err => {
         console.log(err)
         dispatch({
             type: HANDLE_CHANGE_ALMACENES,
             payload: false
         })
       })

       //registro existoso
       dispatch({
        type: SET_SNACKBAR,
        payload:{open:true,text:'Borrado Exitoso',severity:'success'}
    });

  })
  .catch(err => {
    console.log(err)
    dispatch({
      type: SET_SNACKBAR,
      payload:{open:true,text:'Error al Guardar.',severity:'error'}
    });
  })
  
  dispatch({
    type:SET_ALM_MOVS,
    payload: []
    });
    dispatch({
      type:SET_STOCK,
      payload: []
      });
      dispatch({
        type: SET_ALMACEN,
        payload: []
    })
},

_update(values){

      
  console.log(values)
  var itemToInsert = JSON.stringify({
   "description": values.nombre.toUpperCase(),
   "location": {
                 "calle":values.direccion.toUpperCase(),
                 "colonia":values.colonia.toUpperCase(),
                 "codigo_postal":values.cp,
                 "estado":" ",
                 "municipio":" ",
                 "pais":" "
               },
   "store_kind": values.tipo.toUpperCase()
});    


update(itemToInsert, values.item.id_store).then(data => {  
     console.log(data);
     get_all().then(data => {
       //console.log(data.lsStore)
       //id_store
       //var array = ;
       //console.log(ordenarJSON(data.lsStore, 'id_store', 'asc'))
         dispatch({
           type:SET_ALMACENES,
           //payload: data.lsStore
           payload: data.lsStore !== [] ? ordenarJSON(data.lsStore, 'id_store', 'asc') : data.lsStore
           });

           dispatch({
             type: HANDLE_CHANGE_ALMACENES,
             payload: false
         })

     })
     .catch(err => {
       console.log(err)
       dispatch({
           type: HANDLE_CHANGE_ALMACENES,
           payload: false
       })
     })

     //mensaje de exito
     dispatch({
      type: SET_SNACKBAR,
      payload:{open:true,text:'Actualizacion Exitosa',severity:'success'}
  });

})
.catch(err => {
  console.log(err)
  dispatch({
    type: SET_SNACKBAR,
    payload:{open:true,text:'Error al Guardar.',severity:'error'}
  });

})
},
   


  })