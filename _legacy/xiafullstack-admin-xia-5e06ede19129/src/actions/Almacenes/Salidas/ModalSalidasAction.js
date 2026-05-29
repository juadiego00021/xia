import {HANDLE_CHANGE_SALIDAS, SET_SALIDAS, SET_SNACKBAR} from '../../Actions';

import { save, get_all, _delete, update } from "../../../services/almacenes";

export const mapStateToProps = ({reducer}) => {
   console.log(reducer);
    return { 
           salida_selected: reducer.salida_selected,
           productos: reducer.productos
    }
  }
  
 export const mapDispatchToProps = dispatch =>({

  handleChange_salidas(value){
    dispatch({
        type: HANDLE_CHANGE_SALIDAS,
        payload: value
    })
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
                  type:SET_SALIDAS,
                  payload: data.lsStore
                  });

                  dispatch({
                    type: HANDLE_CHANGE_SALIDAS,
                    payload: false
                })

                

            })
            .catch(err => {
              console.log(err)
              dispatch({
                  type: HANDLE_CHANGE_SALIDAS,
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
             type:SET_SALIDAS,
             payload: data.lsStore
             });

             dispatch({
               type: HANDLE_CHANGE_SALIDAS,
               payload: false
           })

       })
       .catch(err => {
         console.log(err)
         dispatch({
             type: HANDLE_CHANGE_SALIDAS,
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
         dispatch({
           type:SET_SALIDAS,
           payload: data.lsStore
           });

           dispatch({
             type: HANDLE_CHANGE_SALIDAS,
             payload: false
         })

     })
     .catch(err => {
       console.log(err)
       dispatch({
           type: HANDLE_CHANGE_SALIDAS,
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