import 
{ 
  SET_SNACKBAR, SET_BACKDROP, LOGOUT, SET_ALM_MOVS
} from '../ActionMain';
import { get_all, get_movimientos, get_all_movs_det } from "../../services/main";
import { SET_PRODUCTOS } from '../ActionMain';
import { clear_storage, set_storage  } from "./../../store/storage";
import { filterContain } from "../../Utils/Utils";
import { _fechaini, _fechafin } from "../../Utils/Fecha";


export const mapStateToProps = ({MainReducer}) => {
   //console.log(reducer);
   const { user } = MainReducer;
    return { user
        //    entrada_selected: reducer.entrada_selected,
        //    productos: reducer.productos,
        //    unidades: reducer.unidades,
        //    almacenes: reducer.almacenes,
        //    almacen_selected: reducer.almacen_selected,
        //    user: reducer.user,
        //    productos_catalogos: reducer.productos_catalogos
    }
  }
  
 export const mapDispatchToProps = dispatch =>({

  backdrop(value){
    dispatch({
      type:SET_BACKDROP,
      payload: value
      });
  },

  consultaArticulos(user, barcode){
      console.log("user ==>",user)
      // get_all().then(data => {  
      //  console.log(data);
       get_all(user.almacen, barcode).then(data => {


        if(data.tipo === "success"){

          //if(response.id != 0){
         
            
            dispatch({
              type:SET_PRODUCTOS,
              payload: data.value.prodSalesVO
              });
           

          //}else{
            
            //seterrorlg("Usuario Invalido.")
            
          //}
         }else{
           //console.log(response.value.message); 
          //backdrop(false);
          //set_mensage("Error:"+data.value.message,"error")
          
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
       })

       //registro existoso
    //    dispatch({
    //     type: SET_SNACKBAR,
    //     payload:{open:true,text:'Borrado Exitoso',severity:'success'}
    // });
    dispatch({
      type:SET_BACKDROP,
      payload: false
    })
  // })
  // .catch(err => {
  //   console.log(err)
  //   // dispatch({
  //   //   type: SET_SNACKBAR,
  //   //   payload:{open:true,text:'Error al Guardar.',severity:'error'}
  //   // });
  //   dispatch({
  //     type:SET_BACKDROP,
  //     payload: false
  //   })
  // })
},

set_movimientos(user){
   console.log("user ==>",user)      
   console.log("_fechaini",_fechaini());
   console.log("_fechafin",_fechafin());

  var fecha1= _fechaini();
  var fecha2= _fechafin();
  dispatch({
    type:SET_ALM_MOVS,
    payload:  []
    });
   get_all_movs_det(user.almacen, fecha1, fecha2 ).then(data => {

     console.log("data:",data)
     console.log("data.tipo", data.tipo);
     if(data.tipo === "success"){

       //if(response.id != 0){
      
         console.log("data.value.", data.value);
         console.log("data.value.movimientoAlmVOs", data.value.movimientoAlmVOs);
         console.log("filtrados:", filterContain(data.value.movimientoAlmVOs, "tipoCarga","PEDIDO"));
         dispatch({
           type:SET_ALM_MOVS,
           payload:  filterContain(data.value.movimientoAlmVOs, "tipoCarga","PEDIDO")
           });
         
//data.value.movimientoAlmVOs
       //}else{
         
         //seterrorlg("Usuario Invalido.")
         
       //}
      }else{
        console.log(data.value.message); 
       //backdrop(false);
       //set_mensage("Error:"+data.value.message,"error")
       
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
    })       
/*   get_movimientos(value.almacen).then(data => {
    
    
    console.log("data movimientos ==>",data)
        if(data.tipo === "success"){

          dispatch({
            type:SET_ALM_MOVS,
            payload: filterContain(data.value.movimientoAlmVOs, "tipoCarga","PEDIDO")
            });
            //data.value.movimientoAlmVOsdata.value.movimientoAlmVOs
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
    //   dispatch({
    //     type: SET_SNACKBAR,
    //     payload:{open:true,text:data.value.message,severity: "error"}
    // });
    dispatch({
      type:SET_BACKDROP,
      payload: false
    })
    }) */

  
},

_logout(){
  clear_storage();
  dispatch({
    type:LOGOUT
  });
},
//   handleChange_entradas(value){
//     dispatch({
//         type: HANDLE_CHANGE_ENTRADAS,
//         payload: value
//     })
// },

// alertaTabla(){
//   dispatch({
//     type: SET_SNACKBAR,
//     payload:{open:true,text:'Carga Sin Articulos.',severity:'error'}
// });
// },
// alert( value){
//   dispatch({
//     type: SET_SNACKBAR,
//     payload:{open:true,text: value,severity:'error'}
// });
// },
//   consultaArticulos(values, table, user, almacen, tipo){
//     console.log("table",table);
//   let tableToInsert = [];
//   //"idAlm": tipo ?parseInt(values.almdestino): parseInt(almacen.id_store),// parseInt(almacen.id_store),
//   for (let i = 0; i<table.length; i++) {
//     //console.log("cantidad",table[i].cantidad) 
//     //console.log("cantidad2",table[i].cantidad2)
//     var cantidad1 = table[i].producFactconver1 > 0 &&  table[i].cantidad.length !== 0 ?  table[i].cantidad / table[i].producFactconver1 : 0;
//     //var cantidad1 = table[i].cantidad.length !== 0 ? parseInt(table[i].cantidad) <10 ? "0".concat(table[i].cantidad): table[i].cantidad.toString() : "0";
//     var cantidad2 = table[i].cantidad2.length !== 0 ? table[i].cantidad2.toString() : "0";
//     //console.log("cantidad",cantidad1) 
//     //console.log("cantidad2",cantidad2)
//     tableToInsert.push({
//                   "idAlm": parseInt(values.almdestino),
//                   "idProd":table[i].id,
//                   "codigoSku":table[i].producCodigo,
//                   "cantidad":parseFloat(cantidad2)+parseFloat(cantidad1), 
//                 });
        
//     }
// //"cantidad":cantidad2.toString().concat(".", cantidad1), 
//      var itemToInsert = JSON.stringify({
//                 "almCargaVO":{
//                   "almOrigen":parseInt(almacen.id_store),
//                   "almDestino":parseInt(values.almdestino),
//                   "fechaCarga":_today(),
//                   "statusCarga": "OK",
//                   "notas":values.descripcion.toUpperCase(),
//                   "user": user.email.toUpperCase(),
//                   "tipoCarga":values.tipodesc.toUpperCase(),
//                   "codigo":values.codigo.toUpperCase(),
//                 },
//               "almCargaProds":tableToInsert
//             });    

//               //  dispatch({
//               //       type:SET_BACKDROP,
//               //       payload: false
//               //     })
//           console.log(itemToInsert);
//         // save_carga(itemToInsert).then(data => {  
//         //           console.log(data);
              
//         //           // dispatch({
//         //           //   type:SET_BACKDROP,
//         //           //   payload: false
//         //           // })
//         //           //registro existoso
//         //           dispatch({
//         //             type: SET_SNACKBAR,
//         //             payload:{open:true,text:'Carga Guardada Correctamente.',severity:'success'}
//         //           })

//         //            //Actualiza el stock
//         //            get_stock_alm(almacen.id_store).then(data => {
//         //             //console.log(data)
//         //             dispatch({
//         //               type:SET_STOCK,
//         //               payload: data.detalleCargaVOs
//         //               });
//         //               dispatch({
//         //                 type:SET_BACKDROP,
//         //                 payload: false
//         //                 });
                    
//         //             })
//         //             .catch(err => {
//         //               console.log(err)
//         //               dispatch({
//         //                 type:SET_BACKDROP,
//         //                 payload: false
//         //                 });
//         //             })

//         //              //Actualiza los movimientos
//         //              get_movimientos(almacen.id_store).then(data => {
//         //               //console.log(data)
//         //               dispatch({
//         //                 type:SET_ALM_MOVS,
//         //                 payload: data.movimientoAlmVOs
//         //                 });
//         //                 // dispatch({
//         //                 //   type:SET_BACKDROP,
//         //                 //   payload: false
//         //                 //   });
                      
//         //               })
//         //               .catch(err => console.log(err))

//         //     })
//         //     .catch(err => {
//         //       console.log(err)
//         //               dispatch({
//         //                 type: SET_SNACKBAR,
//         //                 payload:{open:true,text:'Error al Guardar.',severity:'error'}
//         //             });
//         //       })
    
//    },

//    backdrop(value){
//     dispatch({
//       type:SET_BACKDROP,
//       payload: value
//       });
//   },

//    _deleteiTem(value){
//       _delete(value.id_store).then(data => {  
//        console.log(data);
//        get_all().then(data => {
//            dispatch({
//              type:SET_ENTRADAS,
//              payload: data.lsStore
//              });

//              dispatch({
//                type: HANDLE_CHANGE_ENTRADAS,
//                payload: false
//            })

//        })
//        .catch(err => {
//          console.log(err)
//          dispatch({
//              type: HANDLE_CHANGE_ENTRADAS,
//              payload: false
//          })
//        })

//        //registro existoso
//        dispatch({
//         type: SET_SNACKBAR,
//         payload:{open:true,text:'Borrado Exitoso',severity:'success'}
//     });

//   })
//   .catch(err => {
//     console.log(err)
//     dispatch({
//       type: SET_SNACKBAR,
//       payload:{open:true,text:'Error al Guardar.',severity:'error'}
//     });
//   })
// },

// _update(values){

      
//   console.log(values)
//   var itemToInsert = JSON.stringify({
//    "description": values.nombre.toUpperCase(),
//    "location": {
//                  "calle":values.direccion.toUpperCase(),
//                  "colonia":values.colonia.toUpperCase(),
//                  "codigo_postal":values.cp,
//                  "estado":" ",
//                  "municipio":" ",
//                  "pais":" "
//                },
//    "store_kind": values.tipo.toUpperCase()
// });    


// update(itemToInsert, values.item.id_store).then(data => {  
//      console.log(data);
//      get_all().then(data => {
//          dispatch({
//            type:SET_ENTRADAS,
//            payload: data.lsStore
//            });

//            dispatch({
//              type: HANDLE_CHANGE_ENTRADAS,
//              payload: false
//          })

//      })
//      .catch(err => {
//        console.log(err)
//        dispatch({
//            type: HANDLE_CHANGE_ENTRADAS,
//            payload: false
//        })
//      })

//      //mensaje de exito
//      dispatch({
//       type: SET_SNACKBAR,
//       payload:{open:true,text:'Actualizacion Exitosa',severity:'success'}
//   });

// })
// .catch(err => {
//   console.log(err)
//   dispatch({
//     type: SET_SNACKBAR,
//     payload:{open:true,text:'Error al Guardar.',severity:'error'}
//   });

// })
// },
   


  })