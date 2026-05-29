import {  SET_SNACKBAR, SET_BACKDROP, SET_STOCK, SET_ALM_MOVS, SET_REIMPRIMIR} from '../actions/ActionMain';
import { _today } from "../Utils/Fecha";
import { save, get_all, _delete, update, get_movimientos, get_stock_alm, get_detalle_movimiento, get_all_movs_det, save_carga, cancel_carga } from "../services/main";
import {  filterContain } from "./../Utils/Utils";
import { almventa, almcontable, almmerma } from "../data";

import { _fechaini, _fechafin } from "../Utils/Fecha";


export const mapStateToProps = ({MainReducer}) => {
   //console.log(MainReducer);
   const { user, alm_movimientos } = MainReducer;
    return { 
           user,
           alm_movimientos
    }
  }
  
 export const mapDispatchToProps = dispatch =>({


backdrop(value){
  dispatch({
    type:SET_BACKDROP,
    payload: value
    });
},

alertaTabla(){
  dispatch({
    type: SET_SNACKBAR,
    payload:{open:true,text:'Movimiento Sin Articulos.',severity:'error'}
});
},

alertas(value, tipo){
  dispatch({
    type: SET_SNACKBAR,
    payload:{open:true,text:value,severity: tipo}
});
},
  async get_Detalle(id_movimiento){
    try {
      const data = await get_detalle_movimiento(id_movimiento);
      console.log("get Movimientos ==>",data);
      if(data.tipo === "success"){
 
        // dispatch({
        //   type:SET_ALM_MOVS,
        //   payload: data.value.movimientoAlmVOs
        //   });
        //   dispatch({
        //     type:SET_BACKDROP,
        //     payload: false
        //     });
          dispatch({
            type:SET_BACKDROP,
            payload: false
            });
            return data.value.almDetalleVOs;
       }else{
        dispatch({
          type:SET_BACKDROP,
          payload: false
        })
            dispatch({
              type: SET_SNACKBAR,
              payload:{open:true,text:data.value.message,severity: "error"}
          });
          
       }
      
        
    } catch (err) {
      console.log(err);
      dispatch({
        type:SET_BACKDROP,
        payload: false
        });
    }
    return [];
  },

  set_movimientos(value){
    console.log("user ==>",value)  
    dispatch({
      type:SET_ALM_MOVS,
      payload:  []
      });           
   get_movimientos(value.almacen).then(data => {
     
     
     console.log("data movimientos ==>",data)
         if(data.tipo === "success"){
 
           dispatch({
             type:SET_ALM_MOVS,
             payload: data.value.movimientoAlmVOs
             });
             dispatch({
               type:SET_BACKDROP,
               payload: false
               });
            
          }else{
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
     .catch(err =>{ 
       console.log(err)
    
     dispatch({
       type:SET_BACKDROP,
       payload: false
     })
     })
 
   
 },


 
 cancelarPedido(value, motivo, user, almacen_origen, almacen_destino){
  console.log("CANCELACION ==>",value)   //57   
  console.log("Tipo ==>",motivo)   //57      
  console.log("User ==>",user)   //57 mermas, 56 ventas
  console.log("Alm Origen s==>",almacen_origen)   //57 mermas, 56 ventas
  console.log("Alm Destino ==>",almacen_destino)   //57 mermas, 56 ventas
  //parseInt(user.almacen),
 //"almDestino":parseInt(56),
  //var almacen_origen2 = 56;
  //var almacen_destino2 = motivo !== 3 ? 57 : user.almacen;
   get_detalle_movimiento(value.id).then(data => {
     console.log("articulos ==>",data);
     console.log("get detalle  movimientos ==>",data)
        if(data.tipo === "success"){

          
             //inicio carga o traspaso
            let tableToInsert = [];
            
            console.log("dentro del success ==>",data);
            for (let i = 0; i<data.value.almDetalleVOs.length; i++) {
              
              tableToInsert.push({
                            "idAlm": parseInt(almacen_destino),
                            "idProd":data.value.almDetalleVOs[i].idProd,
                            "codigoSku":data.value.almDetalleVOs[i].codigoSku,
                            "cantidad":data.value.almDetalleVOs[i].cantidad, 
                          });
                  
              }
       
              var itemToInsert = JSON.stringify({
                          "almCargaVO":{
                            "almOrigen": parseInt(almacen_origen),//,parseInt(user.almacen),
                            "almDestino":parseInt(almacen_destino),
                            "fechaCarga":_today(),
                            "statusCarga": "OK",
                            "notas":"Cancelacion de pedido "+value.id+".",
                            "user": user.sysusrNombre.toUpperCase(),
                            "tipoCarga": motivo == 1 ? "PRODUCTO CADUCADO" : motivo == 2 ? "PRODUCTO DAÑADO" : motivo == 3 ? "CAMBIO DE PRODUCTO" : "OTRO", 
                            "codigo":"CANCELACION PEDIDO",
                          },
                        "almCargaProds":tableToInsert
                      });    
          
                       
                    console.log(itemToInsert);
                  save_carga(itemToInsert).then(data => {  
                            console.log("save carga data ==>",data);
          
                            
                              
                              if(data.tipo === "success"){

                                cancel_carga(value.id, "2").then(dataUpdt => {  
                                  console.log("cancel carga data ==>",dataUpdt);
                                //cambio de status
                                if(dataUpdt.tipo === "success"){
                                  var fecha1= _fechaini();
                                  var fecha2= _fechafin();
                                  dispatch({
                                    type:SET_ALM_MOVS,
                                    payload:  []
                                    });

                                   /*  dispatch({
                                      type:SET_BACKDROP,
                                      payload: false
                                      });
                                    
                                      
                                      dispatch({
                                        type: SET_SNACKBAR,
                                        payload:{open:true,text:'Cancelado Correctamente.',severity:'success'}
                                      }) */
                                  //get movimientos
                                  //get_movimientos(almacen_origen).then(data => {
                                    get_all_movs_det(user.almacen, fecha1, fecha2 ).then(dataMovs => {
     
     
                                    console.log("data movimientos ==>",dataMovs)
                                        if(dataMovs.tipo === "success"){
                                
                                          // dispatch({
                                          //   type:SET_ALM_MOVS,
                                          //   payload: dataMovs.value.movimientoAlmVOs
                                          //   });
                                            console.log("data.value.", dataMovs.value);
                                                  console.log("data.value.movimientoAlmVOs", dataMovs.value.movimientoAlmVOs);
                                                  console.log("filtrados:", filterContain(dataMovs.value.movimientoAlmVOs, "tipoCarga","PEDIDO"));
                                                  dispatch({
                                                    type:SET_ALM_MOVS,
                                                    payload:  filterContain(dataMovs.value.movimientoAlmVOs, "tipoCarga","PEDIDO")
                                                    });
                                            dispatch({
                                              type:SET_BACKDROP,
                                              payload: false
                                              });
                                            
                                              
                                              dispatch({
                                                type: SET_SNACKBAR,
                                                payload:{open:true,text:'Cancelado Correctamente.',severity:'success'}
                                              })
                                           
                                         }else{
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
                                    .catch(err =>{ 
                                      console.log(err)
                                   
                                    dispatch({
                                      type:SET_BACKDROP,
                                      payload: false
                                    })
                                    })
                                    //fin get movimientos

                                      

                                }else{
                                  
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
                                          payload:{open:true,text:'Error al Guardar.',severity:'error'}
                                      });
                                })
                                //fin de cambio de estatus
                              
                              

                                //fin if true save carga
                    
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
                                  payload:{open:true,text:'Error al Guardar.',severity:'error'}
                              });
                        })

                //fin carga o traspaso
         }else{  
           //fin else success get detalle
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
    .catch(err =>{  //consulta detalle
      console.log(err)
    //   dispatch({
    //     type: SET_SNACKBAR,
    //     payload:{open:true,text:data.value.message,severity: "error"}
    // });
    dispatch({
      type:SET_BACKDROP,
      payload: false
    })
    })    
//  get_movimientos(value.almacen).then(data => {
   
   
//    console.log("data movimientos ==>",data)
//        if(data.tipo === "success"){

//          dispatch({
//            type:SET_ALM_MOVS,
//            payload: data.value.movimientoAlmVOs
//            });
//            dispatch({
//              type:SET_BACKDROP,
//              payload: false
//              });
          
//         }else{
//          dispatch({
//            type:SET_BACKDROP,
//            payload: false
//          })
//              dispatch({
//                type: SET_SNACKBAR,
//                payload:{open:true,text:data.value.message,severity: "error"}
//            });
//         }
   
//    })
//    .catch(err =>{ 
//      console.log(err)
//    //   dispatch({
//    //     type: SET_SNACKBAR,
//    //     payload:{open:true,text:data.value.message,severity: "error"}
//    // });
//    dispatch({
//      type:SET_BACKDROP,
//      payload: false
//    })
//    })

 
},

   
setDatosReTicket(row, user){

  var almorigen = filterContain(user.almacenes,"typeAlm", almventa);
  console.log("almorigen ==>",almorigen); //[0].idAlmacen
//pedidoid, idAlmacen,descriptionAlm, location, cantidad
  //reimprime: {resumen_orden: [], datos_ticket: [], articulos_seleccionados: []}
  //SET_DATOS_TICKET - payload:{ pedidoid: pedidoid,alm_id: idAlmacen,alm_txt:descriptionAlm,alm_loc:location, cantidad: cantidad, }
  //datos_ticket
  //setDatosTicket(data.value.idCarga,almorigen[0].idAlmacen,almorigen[0].descriptionAlm,almorigen[0].location,_cantidad); //alm_id: alm.idAlmacen,alm_txt:alm.descriptionAlm,alm_loc:alm.location
  var pedidoid = 0 ;
  var cantidad = 0;
  var total= 0;
 console.log("row data ==>", row);


 for (let i = 0; i<row.almDetalleVOs.length; i++) {

  //cantidad
  console.log("almDetalleVOs ==>", row.almDetalleVOs[i]); 
 console.log("Datos facConvert ==>", row.almDetalleVOs[i].facConvert);
 console.log("Datos precioVta ==>", row.almDetalleVOs[i].precioVta);
 console.log("Datos cantidad ==>", row.almDetalleVOs[i].cantidad);
 
 var piezas  = row.almDetalleVOs[i].facConvert * row.almDetalleVOs[i].cantidad;
 var importe  = piezas * row.almDetalleVOs[i].precioVta;
 //console.log("piezas ==>", piezas);
 //console.log("importe ==>", importe);
  cantidad = cantidad + piezas;
   total = total + importe;
  }



  var reimprime = {
    row: row,
    rows: row.almDetalleVOs,
    fecha: row.fecha.substr(0,10),
    pedidoid: row.id,
    alm_id: almorigen[0].idAlmacen,
    alm_txt:almorigen[0].descriptionAlm,
    alm_loc:almorigen[0].location, 
    cantidad: cantidad, 
    total: total,
}
//  var reimprime = {resumen_orden: { subtotal: total,descuento: 0,total:total}
//   ,datos_ticket: { pedidoid: pedidoid,alm_id: almorigen[0].idAlmacen,alm_txt:almorigen[0].descriptionAlm,alm_loc:almorigen[0].location, cantidad: cantidad, }
//   ,articulos_seleccionados: row
// };
//{ pedidoid: pedidoid,alm_id: idAlmacen,alm_txt:descriptionAlm,alm_loc:location, cantidad: cantidad, }
  dispatch({
    type: SET_REIMPRIMIR,
    payload: reimprime
});
// //resumen_orden
// dispatch({
//   type: SET_RESUME,
//   payload: { subtotal: 0,descuento: 0, total:0}
// });


},

setDatosReTicketDefault(){
  var reimprime =  {
    row: [],
    rows: [],
    fecha: "",
    pedidoid: "",
    alm_id: "",
    alm_txt:"",
    alm_loc:"", 
    cantidad: 0, 
    total: 0,
  }

  dispatch({
    type: SET_REIMPRIMIR,
    payload: reimprime
});
}
  })