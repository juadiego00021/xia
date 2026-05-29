import {HANDLE_CHANGE_ENTRADAS, SET_ENTRADAS, SET_SNACKBAR, SET_BACKDROP, SET_STOCK} from '../Actions';
import { _today } from "../../Utils/Fecha";
import { save, get_all, _delete, update, save_carga, get_stock_alm, get_detalle_movimiento } from "../../services/almacenes";

export const mapStateToProps = ({reducer}) => {
   console.log(reducer);
    return { 
           entrada_selected: reducer.entrada_selected,
           productos: reducer.productos,
           unidades: reducer.unidades,
           almacenes: reducer.almacenes,
           almacen_selected: reducer.almacen_selected,
           user: reducer.user,
           alm_movimientos: reducer.alm_movimientos
    }
  }
  
 export const mapDispatchToProps = dispatch =>({

  handleChange_entradas(value){
    dispatch({
        type: HANDLE_CHANGE_ENTRADAS,
        payload: value
    })
},
alertaTabla(){
  dispatch({
    type: SET_SNACKBAR,
    payload:{open:true,text:'Movimiento Sin Articulos.',severity:'error'}
});
},

  async get_Detalle(id_movimiento){
    try {
      const data = await get_detalle_movimiento(id_movimiento);
      //console.log(data);
      dispatch({
        type:SET_BACKDROP,
        payload: false
        });
        return data.almDetalleVOs;
    } catch (err) {
      console.log(err);
      dispatch({
        type:SET_BACKDROP,
        payload: false
        });
    }
    return [];
  },

  register(values, table, user, almacen){


    let tableToInsert = [];
  
  for (let i = 0; i<table.length; i++) {
     tableToInsert.push({
                  "idAlm":parseInt(almacen.id_store),
                  "idProd":table[i].id,
                  "codigoSku":table[i].producCodigo,
                  "cantidad":parseInt(table[i].cantidad) 
                });
        
    }

     var itemToInsert = JSON.stringify({
                "almCargaVO":{
                  "almOrigen":parseInt(almacen.id_store),
                  "almDestino":parseInt(values.almdestino),
                  "fechaCarga":_today(),
                  "statusCarga": values.codigo.toUpperCase() ,
                  "notas":values.descripcion.toUpperCase() ,
                  "user": user.sysusrNombre.toUpperCase(),
                  "tipoCarga":values.tipodesc.toUpperCase(),
                  "codigo":values.codigo.toUpperCase(), 
                },
              "almCargaProds":tableToInsert
            });    

 

        save_carga(itemToInsert).then(data => {  
                  console.log(data);
                  if(data.tipo === "success"){
                  // dispatch({
                  //   type:SET_BACKDROP,
                  //   payload: false
                  // })
                  //registro existoso
                  dispatch({
                    type: SET_SNACKBAR,
                    payload:{open:true,text:'Moviento Guardado Correctamente.',severity:'success'}
                  })
                  //Actualiza el stock
                  get_stock_alm(almacen.id_store).then(data => {
                    //console.log(data)
                    dispatch({
                      type:SET_STOCK,
                      payload: data.detalleCargaVOs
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
                  }else{
                    //console.log(response.value.message); 
                   //backdrop(false);
                   //set_mensage("Error:"+data.value.message,"error")
                   dispatch({
                     type:SET_BACKDROP,
                     payload: false
                   })
                      dispatch({
                        type: SET_SNACKBAR,
                        payload:{open:true,text:data.value.message,severity: "error"}
                    });
                  }
            })
            .catch(err => {
              console.log(err)
              dispatch({
                type:SET_BACKDROP,
                payload: false
              })
                      dispatch({
                        type: SET_SNACKBAR,
                        payload:{open:true,text:'Error al Guardar Movimiento.',severity:'error'}
                    });
              })
    // console.log(table)
    // dispatch({
    //        type: SET_SNACKBAR,
    //        payload:{open:true,text:'Movimiento Guardado Correctamente.',severity:'success'}
    // });
    
   },

   backdrop(value){
    dispatch({
      type:SET_BACKDROP,
      payload: value
      });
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