import {HANDLE_CHANGE_PRODUCTOS_PRECIO, SET_PRODUCTOS_PRECIO, SET_SNACKBAR, SET_BACKDROP} from '../../Actions';

import { save_precio, get_all_productos_precio, _delete_precio, get_Stock_by_ID, get_all_productos_pagination } from "../../../services/productos";
import { ordenarJSON} from './../../../Utils/Utils';

export const mapStateToProps = ({reducer}) => {
   console.log(reducer);
    return { 
           productos: reducer.productos,
           productos_precio_selected: reducer.productos_precio_selected,
           user: reducer.user,
    }
  }
  
 export const mapDispatchToProps = dispatch =>({

  handleChange_precios(value){
    dispatch({
        type: HANDLE_CHANGE_PRODUCTOS_PRECIO,
        payload: value
    })
},
  register(values, user){
  console.log("values", values);
    var parsPCosto = values.pcosto.split('.');
    var parsPVenta = values.pventa.split('.');
    var parsPDesc = values.pdesc.split('.');
    var parsImpDesc = values.impdesc.split('.');
    console.log("parsPCosto==>", parsPCosto);
    console.log("parsPVenta ==>", parsPVenta);
    console.log("parsPDesc==>",parsPDesc);
    console.log("parsImpDesc==>", parsImpDesc);

    console.log("register");
         console.log(values)
         console.log(user)
        var itemToInsert = JSON.stringify( {
          "idproducto":values.item.id,
          "precioCosto":parsPCosto.length === 0 ? values.pcosto+'.0' : values.pcosto,
          "precioVta": parsPVenta.length === 0 ? values.pventa+'.0' : values.pventa,
          "porcentajeDescuento": parsPDesc.length === 0 ? values.pdesc +'.0' : values.pdesc,
          "importeDescuento": parsImpDesc.length === 0 ? values.impdesc +'.0' : values.impdesc,
          "sControl":"1",
          "sUsuario":user.sysusrNombre
          });    
      
       
       save_precio(itemToInsert).then(data => {  
            console.log(data);
                dispatch({
                    type: HANDLE_CHANGE_PRODUCTOS_PRECIO,
                    payload: false
                })
              dispatch({
                  type:SET_BACKDROP,
                  payload: true
              });
            
              get_all_productos_pagination(0,100).then(data => {
                console.log(data)
            //     var data = [{
            //       "id": 9559,
            //       "producCodigo": "14328",
            //       "producDescripcion": "VASO LIMPIA PINCEL     / 12 PZ",
            //       "producDesccorta": "VASO LIMPIA PINCEL     / 12 PZ",
            //       "idUnidadMedida": 1,
            //       "producIva": 0,
            //       "producIeps": 0,
            //       "producPzaxund": 1,
            //       "existencia": 0,
            //       "stockMin": 0,
            //       "stockMax": 0,
            //       "producFactconver1": 12,
            //       "producFactconver2": 0,
            //       "producFactconver3": 0,
            //       "producCodbarras": "4879365",
            //       "idFabricante": 60,
            //       "idMarca": 126,
            //       "idPresentacion": 3,
            //       "idSegmento": 8,
            //       "sControl": 1,
            //       "sFecha": "2022-11-05T00:00:00.000+00:00",
            //       "url": null,
            //       "idSubUnidadMedida": 7,
            //       "sUsuario": "ADMIN",
            //       "LuFabricanteVO": null,
            //       "LuMarcaVO": null,
            //       "LuPresentacionVO": null,
            //       "LuSegmentoVO": null,
            //       "LuUnidadVO": null,
            //       "LuSubUnidadVO": null
            //   },{
            //     "id": 9558,
            //     "producCodigo": "14327",
            //     "producDescripcion": "VAPORIZADOR FACIAL     / 12 PZ",
            //     "producDesccorta": "VAPORIZADOR FACIAL     / 12 PZ",
            //     "idUnidadMedida": 1,
            //     "producIva": 0,
            //     "producIeps": 0,
            //     "producPzaxund": 1,
            //     "existencia": 0,
            //     "stockMin": 0,
            //     "stockMax": 0,
            //     "producFactconver1": 12,
            //     "producFactconver2": 0,
            //     "producFactconver3": 0,
            //     "producCodbarras": "2594202",
            //     "idFabricante": 60,
            //     "idMarca": 126,
            //     "idPresentacion": 3,
            //     "idSegmento": 8,
            //     "sControl": 1,
            //     "sFecha": "2022-10-04T00:00:00.000+00:00",
            //     "url": null,
            //     "idSubUnidadMedida": 7,
            //     "sUsuario": "admin",
            //     "LuFabricanteVO": null,
            //     "LuMarcaVO": null,
            //     "LuPresentacionVO": null,
            //     "LuSegmentoVO": null,
            //     "LuUnidadVO": null,
            //     "LuSubUnidadVO": null
            // }];
            // dispatch({
            //   type:SET_PRODUCTOS_PRECIO,
            //   payload: data
            //   });
            dispatch({
              type:SET_PRODUCTOS_PRECIO,
              payload: data.LuProductoVOs
              });
                // dispatch({
                //   type:SET_PRODUCTOS_PRECIO,
                //   payload: ordenarJSON(data.listaPrecioVO, 'idListaPrecio', 'desc')
                //   });
                  dispatch({
                    type:SET_BACKDROP,
                    payload: false
                    });
                
                 })
                 .catch(err => {console.log(err)
                  dispatch({
                    type:SET_BACKDROP,
                    payload: false
                    });
                
                })
            
            
          
            //registro existoso
            dispatch({
              type: SET_SNACKBAR,
              payload:{open:true,text:'Registro Exitoso',severity:'success'}
          });

       })
       .catch(err => {
        dispatch({
          type:SET_BACKDROP,
          payload: false
          });
         console.log(err)
            dispatch({
                  type: SET_SNACKBAR,
                  payload:{open:true,text:'Error al Guardar.',severity:'error'}
              });
        })// fin save
   }, //fin registro

   _deleteiTem(value){
    console.log("_deleteiTem ==>", value);
    get_Stock_by_ID(value.idproducto).then(responseStock => {
      console.log("responseStock",responseStock)
      if(responseStock.tipo === "success"){
  
        if(responseStock.value.status === "false"){
          console.log("articulo sin movimientos");

                      var itemToInsert = JSON.stringify( {
                            "idListaPrecio": value.idListaPrecio
                        });    
                        
                        _delete_precio(itemToInsert).then(data => {  
                        console.log(data);
                        dispatch({
                            type: HANDLE_CHANGE_PRODUCTOS_PRECIO,
                            payload: false
                        })
                      dispatch({
                          type:SET_BACKDROP,
                          payload: true
                      });

                      get_all_productos_pagination(0,100).then(data => {
                        console.log(data)
                    //     var data = [{
                    //       "id": 9559,
                    //       "producCodigo": "14328",
                    //       "producDescripcion": "VASO LIMPIA PINCEL     / 12 PZ",
                    //       "producDesccorta": "VASO LIMPIA PINCEL     / 12 PZ",
                    //       "idUnidadMedida": 1,
                    //       "producIva": 0,
                    //       "producIeps": 0,
                    //       "producPzaxund": 1,
                    //       "existencia": 0,
                    //       "stockMin": 0,
                    //       "stockMax": 0,
                    //       "producFactconver1": 12,
                    //       "producFactconver2": 0,
                    //       "producFactconver3": 0,
                    //       "producCodbarras": "4879365",
                    //       "idFabricante": 60,
                    //       "idMarca": 126,
                    //       "idPresentacion": 3,
                    //       "idSegmento": 8,
                    //       "sControl": 1,
                    //       "sFecha": "2022-11-05T00:00:00.000+00:00",
                    //       "url": null,
                    //       "idSubUnidadMedida": 7,
                    //       "sUsuario": "ADMIN",
                    //       "LuFabricanteVO": null,
                    //       "LuMarcaVO": null,
                    //       "LuPresentacionVO": null,
                    //       "LuSegmentoVO": null,
                    //       "LuUnidadVO": null,
                    //       "LuSubUnidadVO": null
                    //   },{
                    //     "id": 9558,
                    //     "producCodigo": "14327",
                    //     "producDescripcion": "VAPORIZADOR FACIAL     / 12 PZ",
                    //     "producDesccorta": "VAPORIZADOR FACIAL     / 12 PZ",
                    //     "idUnidadMedida": 1,
                    //     "producIva": 0,
                    //     "producIeps": 0,
                    //     "producPzaxund": 1,
                    //     "existencia": 0,
                    //     "stockMin": 0,
                    //     "stockMax": 0,
                    //     "producFactconver1": 12,
                    //     "producFactconver2": 0,
                    //     "producFactconver3": 0,
                    //     "producCodbarras": "2594202",
                    //     "idFabricante": 60,
                    //     "idMarca": 126,
                    //     "idPresentacion": 3,
                    //     "idSegmento": 8,
                    //     "sControl": 1,
                    //     "sFecha": "2022-10-04T00:00:00.000+00:00",
                    //     "url": null,
                    //     "idSubUnidadMedida": 7,
                    //     "sUsuario": "admin",
                    //     "LuFabricanteVO": null,
                    //     "LuMarcaVO": null,
                    //     "LuPresentacionVO": null,
                    //     "LuSegmentoVO": null,
                    //     "LuUnidadVO": null,
                    //     "LuSubUnidadVO": null
                    // }];
                    // dispatch({
                    //   type:SET_PRODUCTOS_PRECIO,
                    //   payload: data
                    //   });
                    dispatch({
                      type:SET_PRODUCTOS_PRECIO,
                      payload: data.LuProductoVOs
                      });
                        // dispatch({
                        //   type:SET_PRODUCTOS_PRECIO,
                        //   payload: ordenarJSON(data.listaPrecioVO, 'idListaPrecio', 'desc')
                        //   });
                          dispatch({
                            type:SET_BACKDROP,
                            payload: false
                            });
                        
                        })
                        .catch(err => console.log(err))


                      dispatch({
                      type: SET_SNACKBAR,
                      payload:{open:true,text:'Se borro correctamente',severity:'success'}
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
                      dispatch({
                        type: SET_SNACKBAR,
                        payload:{open:true,text:'Error al Borrar.',severity:'error'}
                      });
                    })
                  //fin else status false
                }else{
                  console.log("articulo con movimientos");
                  dispatch({
                    type:SET_BACKDROP,
                    payload: false
                  })
                    dispatch({
                      type: SET_SNACKBAR,
                      payload:{open:true,text:"Articulo No eliminado, Tiene Movimientos.",severity: "error"}
                  });
                }
                  //fin else consulta 
                }else{
                  dispatch({
                    type:SET_BACKDROP,
                    payload: false
                  })
                    dispatch({
                      type: SET_SNACKBAR,
                      payload:{open:true,text:responseStock.value,severity: "error"}
                  });
                }


      //fin consulta  stock
    })
    .catch(err => {
      console.log(err)
      dispatch({
        type:SET_BACKDROP,
        payload: false
        });
        dispatch({
          type: SET_SNACKBAR,
          payload:{open:true,text:err,severity: "error"}
      });
    })
dispatch({
                            type:SET_BACKDROP,
                            payload: false
                            });

                            dispatch({
                              type: HANDLE_CHANGE_PRODUCTOS_PRECIO,
                              payload: false
                          })
}, 

_update(values, user){  

  console.log("update");  
  console.log(values)

    var parsPCosto = values.pcosto.split('.');
    var parsPVenta = values.pventa.split('.');
    var parsPDesc = values.pdesc.split('.');
    var parsImpDesc = values.impdesc.split('.');
    console.log("parsPCosto==>", parsPCosto);
    console.log("parsPVenta ==>", parsPVenta);
    console.log("parsPDesc==>",parsPDesc);
    console.log("parsImpDesc==>", parsImpDesc);

    //"precioCosto":values.pcosto,
    //"precioVta":values.pventa,
    //"porcentajeDescuento":values.pdesc,
    //"importeDescuento":values.impdesc,
  var itemToInsert = JSON.stringify({
    "idListaPrecio":values.item.idListaPrecio,
    "idproducto":values.item.idproducto,
    "precioCosto":parsPCosto.length === 0 ? values.pcosto+'.0' : values.pcosto,
    "precioVta": parsPVenta.length === 0 ? values.pventa+'.0' : values.pventa,
    "porcentajeDescuento": parsPDesc.length === 0 ? values.pdesc +'.0' : values.pdesc,
    "importeDescuento": parsImpDesc.length === 0 ? values.impdesc +'.0' : values.impdesc,
    "sControl":"1",
    "sUsuario":user.sysusrNombre
    });    

 
 save_precio(itemToInsert).then(data => {  
//update(itemToInsert, values.item.id_store).then(data => {  
        console.log(data);
        dispatch({
            type: HANDLE_CHANGE_PRODUCTOS_PRECIO,
            payload: false
        })
      dispatch({
          type:SET_BACKDROP,
          payload: true
      });

      get_all_productos_pagination(0,100).then(data => {
        console.log(data)
    //     var data = [{
    //       "id": 9559,
    //       "producCodigo": "14328",
    //       "producDescripcion": "VASO LIMPIA PINCEL     / 12 PZ",
    //       "producDesccorta": "VASO LIMPIA PINCEL     / 12 PZ",
    //       "idUnidadMedida": 1,
    //       "producIva": 0,
    //       "producIeps": 0,
    //       "producPzaxund": 1,
    //       "existencia": 0,
    //       "stockMin": 0,
    //       "stockMax": 0,
    //       "producFactconver1": 12,
    //       "producFactconver2": 0,
    //       "producFactconver3": 0,
    //       "producCodbarras": "4879365",
    //       "idFabricante": 60,
    //       "idMarca": 126,
    //       "idPresentacion": 3,
    //       "idSegmento": 8,
    //       "sControl": 1,
    //       "sFecha": "2022-11-05T00:00:00.000+00:00",
    //       "url": null,
    //       "idSubUnidadMedida": 7,
    //       "sUsuario": "ADMIN",
    //       "LuFabricanteVO": null,
    //       "LuMarcaVO": null,
    //       "LuPresentacionVO": null,
    //       "LuSegmentoVO": null,
    //       "LuUnidadVO": null,
    //       "LuSubUnidadVO": null
    //   },{
    //     "id": 9558,
    //     "producCodigo": "14327",
    //     "producDescripcion": "VAPORIZADOR FACIAL     / 12 PZ",
    //     "producDesccorta": "VAPORIZADOR FACIAL     / 12 PZ",
    //     "idUnidadMedida": 1,
    //     "producIva": 0,
    //     "producIeps": 0,
    //     "producPzaxund": 1,
    //     "existencia": 0,
    //     "stockMin": 0,
    //     "stockMax": 0,
    //     "producFactconver1": 12,
    //     "producFactconver2": 0,
    //     "producFactconver3": 0,
    //     "producCodbarras": "2594202",
    //     "idFabricante": 60,
    //     "idMarca": 126,
    //     "idPresentacion": 3,
    //     "idSegmento": 8,
    //     "sControl": 1,
    //     "sFecha": "2022-10-04T00:00:00.000+00:00",
    //     "url": null,
    //     "idSubUnidadMedida": 7,
    //     "sUsuario": "admin",
    //     "LuFabricanteVO": null,
    //     "LuMarcaVO": null,
    //     "LuPresentacionVO": null,
    //     "LuSegmentoVO": null,
    //     "LuUnidadVO": null,
    //     "LuSubUnidadVO": null
    // }];
    // dispatch({
    //   type:SET_PRODUCTOS_PRECIO,
    //   payload: data
    //   });
    dispatch({
      type:SET_PRODUCTOS_PRECIO,
      payload: data.LuProductoVOs
      });
        // dispatch({
        //   type:SET_PRODUCTOS_PRECIO,
        //   payload: ordenarJSON(data.listaPrecioVO, 'idListaPrecio', 'desc')
        //   });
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


      // get_all_productos_precio().then(data => {
      //         dispatch({
      //           type:SET_PRODUCTOS_PRECIO,
      //           payload: data.listaPrecioVO
      //           });

      //       dispatch({
      //         type: HANDLE_CHANGE_PRODUCTOS_PRECIO,
      //         payload: false
      //     })

        

      // })
      // .catch(err => {
      //   console.log(err)
      //   dispatch({
      //       type: HANDLE_CHANGE_PRODUCTOS_PRECIO,
      //       payload: false
      //   })

      // })

      //registro existoso
      dispatch({
      type: SET_SNACKBAR,
      payload:{open:true,text:'Actualizacion Exitosa',severity:'success'}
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
  dispatch({
    type: SET_SNACKBAR,
    payload:{open:true,text:'Error al Guardar.',severity:'error'}
  });

})
},
   
backdrop(value){
  dispatch({
    type:SET_BACKDROP,
    payload: value
    });
}

  })