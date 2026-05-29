import {HANDLE_CHANGE_ENTRADAS, SET_ENTRADAS, SET_SNACKBAR} from '../../Actions';

import { save, get_all, _delete, update } from "../../../services/almacenes";

export const mapStateToProps = ({reducer}) => {
   console.log(reducer);
    return { 
           entrada_selected: reducer.entrada_selected,
           productos: reducer.productos,
           unidades: reducer.unidades,
           almacenes: reducer.almacenes,
           almacen_selected: reducer.almacen_selected,
           user: reducer.user
    }
  }
  
 export const mapDispatchToProps = dispatch =>({

  handleChange_entradas(value){
    dispatch({
        type: HANDLE_CHANGE_ENTRADAS,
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
                  type:SET_ENTRADAS,
                  payload: data.lsStore
                  });

                  dispatch({
                    type: HANDLE_CHANGE_ENTRADAS,
                    payload: false
                })

                

            })
            .catch(err => {
              console.log(err)
              dispatch({
                  type: HANDLE_CHANGE_ENTRADAS,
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
             type:SET_ENTRADAS,
             payload: data.lsStore
             });

             dispatch({
               type: HANDLE_CHANGE_ENTRADAS,
               payload: false
           })

       })
       .catch(err => {
         console.log(err)
         dispatch({
             type: HANDLE_CHANGE_ENTRADAS,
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
           type:SET_ENTRADAS,
           payload: data.lsStore
           });

           dispatch({
             type: HANDLE_CHANGE_ENTRADAS,
             payload: false
         })

     })
     .catch(err => {
       console.log(err)
       dispatch({
           type: HANDLE_CHANGE_ENTRADAS,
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