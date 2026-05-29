import {HANDLE_CHANGE_PRODUCTOS, SET_PRODUCTOS, SET_SNACKBAR, SET_BACKDROP,
  SET_MVERIMAGENES_OPEN,SET_IMGS_BUSQUEDA_PROD, SET_GPOIMPUESTO_PRODUCTO,SET_GPOIMPUESTO,
  SET_MARCAS, 
  SET_SEGMENTOS, SET_UNIDADES, SET_PRESENTACION, SET_FABRICANTE, SET_PRODUCTOS_CATALOGOS, SET_SUBUNIDADES, } from '../Actions';

import { save, get_all_productos, save_gpoimpuestorelproduct, get_all_productos_pagination,_delete, _delete_img, get_img_by_id, get_precios_by_ID, get_Stock_by_ID, get_all_gpoimpuestos } from "../../services/productos";

import { get_all_marcas  } from "./../../services/marca";
import { get_all_presentacion } from "./../../services/presentacion";
import { get_all_segmentos } from "./../../services/segmento";
import { get_all_unidades } from "./../../services/unidad";
import { get_all_fabricantes } from "./../../services/fabricante";
import {get_all_subunidades } from "./../../services/subunidades";


import { ordenarJSON } from "./../../Utils/Utils";

export const mapStateToProps = ({reducer}) => {
   console.log(reducer);
    return { 
           producto_selected: reducer.producto_selected,
           segmentos: reducer.segmentos,
           marcas: reducer.marcas,
           presentacion: reducer.presentacion,
           unidades: reducer.unidades,
           fabricantes: reducer.fabricantes,
           user: reducer.user,
           images_busqueda: reducer.images_busqueda,
           subunidades: reducer.subunidades,
           gpoImpuestoProducto: reducer.gpoImpuestoProducto,
           gpoimpuestos: reducer.gpoimpuestos, 
           gpoimpuestos_busqueda:  reducer.gpoimpuestos_busqueda,
        // favItems: reducer.favItems,
        // user: reducer.user,
        // isLogged: reducer.isLogged,
        // isOpen: reducer.isOpen
    }
  }
  
 export const mapDispatchToProps = dispatch =>({

  handleChange_productos(value){
    dispatch({
        type: HANDLE_CHANGE_PRODUCTOS,
        payload: value
    })
},
  register(values, user){

      
         console.log("save",values)
         console.log(user)
        var itemToInsert = JSON.stringify( {
          "idUnidadMedida": values.umedida,
          "idSubUnidadMedida": values.subunidad,
          "producCodigo": values.codigo.toUpperCase(),
          "producDescripcion": values.descripcion.toUpperCase(),
          "producDesccorta": values.desccorta.toUpperCase(),
          "producIva": 0.0,
          "producIeps": 0.0,
          "producPzaxund": 1.0,
          "existencia": 0.0,
          "stockMin": 0.0,
          "stockMax": 0.0,
          "producFactconver1":values.factor,
          "producFactconver2": 0.0,
          "producFactconver3": 0.0,
          "producCodbarras": values.codbarras.toUpperCase(),
          "idFabricante": values.fabricante,
          "idMarca": values.marca,
          "idPresentacion": values.presentacion,
          "idSegmento": values.segmento,
          "sControl": 1,
          "sUsuario": user.sysusrNombre
        });    
      
       
       save(itemToInsert).then(data => {  
            console.log(data);
                dispatch({
                    type: HANDLE_CHANGE_PRODUCTOS,
                    payload: false
                })
              dispatch({
                  type:SET_BACKDROP,
                  payload: true
              });
            
              get_all_productos_pagination(0,100).then(data => {
                console.log(data)
                dispatch({
                  type:SET_PRODUCTOS,
                  payload: data.LuProductoVOs
                  });
                // dispatch({
                //   type:SET_PRODUCTOS,
                //   payload: data.LuProductoVOs !== [] ? ordenarJSON(data.LuProductoVOs, 'id', 'desc') : data.LuProductoVOs
                //   });
                  //payload: data.LuProductoVOs
                  dispatch({
                    type:SET_BACKDROP,
                    payload: false
                    });
                
                 })
                 .catch(err =>{ 
                  console.log(err)
                  dispatch({
                    type:SET_BACKDROP,
                    payload: false
                    });
                })
            
            
            // get_all_productos().then(data => {
            //         dispatch({
            //           type:SET_PRODUCTOS,
            //           payload: data.LuProductoVOs
            //           });

            //       dispatch({
            //         type: HANDLE_CHANGE_PRODUCTOS,
            //         payload: false
            //     })

                

            // })
            // .catch(err => {
            //   console.log(err)
            //   dispatch({
            //       type: HANDLE_CHANGE_PRODUCTOS,
            //       payload: false
            //   })
             
            // })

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
        })// fin save
   }, //fin registro

_deleteiTem(value){
      
  get_Stock_by_ID(value.id).then(responseStock => {
    console.log("responseStock",responseStock)
    if(responseStock.tipo === "success"){

      if(responseStock.value.status === "false"){
        console.log("articulo sin movimientos");

     
   
                  var idProd = JSON.stringify( {
                    "idproducto":value.id
                  } );
      
                  get_precios_by_ID(idProd).then(data_lp => {
                    console.log("get_precios_by_ID",data_lp)
                    
                    
                  if(data_lp.tipo === "failure"){

                    console.log("elimina articulo");

                    var itemToInsert = JSON.stringify( {
                          "id": value.id
                      }); 
                        _delete(itemToInsert).then(data => {  
                              console.log(data);
                              dispatch({
                                  type: HANDLE_CHANGE_PRODUCTOS,
                                  payload: false
                              })
                            dispatch({
                                type:SET_BACKDROP,
                                payload: true
                            });
                        
                            get_all_productos_pagination(0,100).then(data => {
                              console.log(data)
                              dispatch({
                                type:SET_PRODUCTOS,
                                payload: data.LuProductoVOs
                                });
                                    // dispatch({
                                    //   type:SET_PRODUCTOS,
                                    //   payload: data.LuProductoVOs
                                    //   });
                                      // dispatch({
                                      //   type:SET_PRODUCTOS,
                                      //   payload: data.LuProductoVOs !== [] ? ordenarJSON(data.LuProductoVOs, 'id', 'desc') : data.LuProductoVOs
                                      //   });
                                      dispatch({
                                        type:SET_BACKDROP,
                                        payload: false
                                        });
                                    
                                    })
                                    .catch(err =>{ 
                                      dispatch({
                                        type:SET_BACKDROP,
                                        payload: false
                                        });
                                      console.log(err)
                                    })
                              
                              
                                  dispatch({
                                  type: SET_SNACKBAR,
                                  payload:{open:true,text:'Se borro correctamente',severity:'success'}
                                  });
                              
                                })
                                .catch(err => {
                                  console.log(err)
                                  dispatch({
                                    type: SET_SNACKBAR,
                                    payload:{open:true,text:'Error al Borrar.',severity:'error'}
                                  });
                                }) 

                          
                      }else{
                        console.log("Articulo No eliminado, Tiene Lista de precio.");
                        dispatch({
                          type:SET_BACKDROP,
                          payload: false
                        })
                          dispatch({
                            type: SET_SNACKBAR,
                            payload:{open:true,text:"Articulo No eliminado, Tiene Lista de precio.",severity: "error"}
                        });
                      }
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
                   type: HANDLE_CHANGE_PRODUCTOS,
                   payload: false
               })
}, 

_update(values, user){

      
  console.log("update",values)

  var itemToInsert = JSON.stringify( {
    "id":values.item.id,
    "idUnidadMedida": values.umedida,
    "idSubUnidadMedida": values.subunidad,
    "producCodigo": values.codigo.toUpperCase(),
    "producDescripcion": values.descripcion.toUpperCase(),
    "producDesccorta": values.desccorta.toUpperCase(),
    "producIva": values.item.producIva,
    "producIeps": values.item.producIeps,
    "producPzaxund": values.item.producPzaxund,
    "existencia": values.item.existencia,
    "stockMin": values.item.stockMin,
    "stockMax": values.item.stockMax,
    "producFactconver1": values.factor,
    "producFactconver2":values.item.producFactconver2,
    "producFactconver3": values.item.producFactconver3,
    "producCodbarras": values.codbarras.toUpperCase(),
    "idFabricante": values.fabricante,
    "idMarca": values.marca,
    "idPresentacion": values.presentacion,
    "idSegmento": values.segmento,
    "sControl":values.item.sControl,
    "sUsuario":user.sysusrNombre
  });    

 
 save(itemToInsert).then(data => {  
//update(itemToInsert, values.item.id_store).then(data => {  
        console.log(data);
        dispatch({
            type: HANDLE_CHANGE_PRODUCTOS,
            payload: false
        })
      dispatch({
          type:SET_BACKDROP,
          payload: true
      });

      get_all_productos_pagination(0,100).then(data => {
        console.log(data)
        dispatch({
          type:SET_PRODUCTOS,
          payload: data.LuProductoVOs
          });
        // dispatch({
        //   type:SET_PRODUCTOS,
        //   payload: data.LuProductoVOs
        //   });
          // dispatch({
          //   type:SET_PRODUCTOS,
          //   payload: data.LuProductoVOs !== [] ? ordenarJSON(data.LuProductoVOs, 'id', 'desc') : data.LuProductoVOs
          //   });
          dispatch({
            type:SET_BACKDROP,
            payload: false
            });
        
        })
        .catch(err =>{ 
          console.log(err)
          dispatch({
            type:SET_BACKDROP,
            payload: false
            });
        })


      // get_all_productos().then(data => {
      //         dispatch({
      //           type:SET_PRODUCTOS,
      //           payload: data.LuProductoVOs
      //           });

      //       dispatch({
      //         type: HANDLE_CHANGE_PRODUCTOS,
      //         payload: false
      //     })

        

      // })
      // .catch(err => {
      //   console.log(err)
      //   dispatch({
      //       type: HANDLE_CHANGE_PRODUCTOS,
      //       payload: false
      //   })

      // })

      //registro existoso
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
   
close_modal_v_imagenes(){
    dispatch({
      type:SET_MVERIMAGENES_OPEN,
      payload: false
      });
},


_delete_imagen(value){
    var itemToInsert = JSON.stringify( {
          "id": value.id
      });    
      
      dispatch({
        type:SET_MVERIMAGENES_OPEN,
        payload: false
        });
        dispatch({
          type:SET_BACKDROP,
          payload: true
      });
      dispatch({
        type:SET_IMGS_BUSQUEDA_PROD,
        payload: []
        });

    _delete_img(itemToInsert).then(data => {  
      
          get_img_by_id(value.idProduct).then(data => {
              console.log(data)
              dispatch({
                type:SET_MVERIMAGENES_OPEN,
                payload: true
                });
                  dispatch({
                    type:SET_IMGS_BUSQUEDA_PROD,
                    payload: data.luImagenVO
                    });
                  dispatch({
                    type:SET_BACKDROP,
                    payload: false
                    });
                })
              .catch(err => {
                
                  dispatch({
                    type:SET_BACKDROP,
                    payload: false
                    });
                  })
          dispatch({
            type: SET_SNACKBAR,
            payload:{open:true,text:'Se borro la imagen correctamente',severity:'success'}
            });

          })
          .catch(err => {
            console.log(err)
            dispatch({
              type: SET_SNACKBAR,
              payload:{open:true,text:'Error al Borrar Imagen.',severity:'error'}
            });
          })
}, 

_asignar(values, user){

      
  console.log("update",values)

  var itemToInsert = JSON.stringify( {
    "idImpuestoGpoRel":values.idImpuestoGpoRel,
	  "idProd":values.item.id
   });    

 
   save_gpoimpuestorelproduct(itemToInsert).then(data => {  
//update(itemToInsert, values.item.id_store).then(data => {  
        console.log(data);
        dispatch({
            type: HANDLE_CHANGE_PRODUCTOS,
            payload: false
        })
      dispatch({
          type:SET_BACKDROP,
          payload: true
      });

      if(data.tipo === "success"){
        console.log(data.value);
      }else{  
        console.log("algo paso");
      }

      /* get_all_productos().then(data => {
        console.log(data)
        // dispatch({
        //   type:SET_PRODUCTOS,
        //   payload: data.LuProductoVOs
        //   });
          dispatch({
            type:SET_PRODUCTOS,
            payload: data.LuProductoVOs !== [] ? ordenarJSON(data.LuProductoVOs, 'id', 'desc') : data.LuProductoVOs
            });
          dispatch({
            type:SET_BACKDROP,
            payload: false
            });
        
        })
        .catch(err => console.log(err)) */


      // get_all_productos().then(data => {
      //         dispatch({
      //           type:SET_PRODUCTOS,
      //           payload: data.LuProductoVOs
      //           });

      //       dispatch({
      //         type: HANDLE_CHANGE_PRODUCTOS,
      //         payload: false
      //     })

        

      // })
      // .catch(err => {
      //   console.log(err)
      //   dispatch({
      //       type: HANDLE_CHANGE_PRODUCTOS,
      //       payload: false
      //   })

      // })
      dispatch({
        type:SET_BACKDROP,
        payload: false
        });
      //registro existoso
      dispatch({
      type: SET_SNACKBAR,
      payload:{open:true,text:'Se Guardo Correctamente',severity:'success'}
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

_setProductoGpoImpuesto(){
  dispatch({
    type: SET_GPOIMPUESTO_PRODUCTO,
    payload: []
})
},

_getProductoGpoImpuesto(){
      get_all_gpoimpuestos().then(data => {

        if(data.tipo === "success"){
      //get_all_gpoimpuestos
      dispatch({
        type: SET_GPOIMPUESTO,
        payload: data.value.impuestoVOs
    })
    }else{
                            
      dispatch({
        type:SET_BACKDROP,
        payload: false
      })
        dispatch({
          type: SET_SNACKBAR,
          payload:{open:true,text:"Error al consultar gpoImpuesto.",severity: "error"}
      });
    }

    })
    .catch(err => {
    
      dispatch({
        type:SET_BACKDROP,
        payload: false
        });
    })
  },

  _get_Gpo_Impuesto(){
    get_all_gpoimpuestos().then(data => {
      console.log("get_all_gpoimpuestos",data);
      if(data.tipo === "success"){
          //get_all_gpoimpuestos
          dispatch({
            type: SET_GPOIMPUESTO,
            payload: data.value.impuestoGpoVOs
        })
        }else{
                                
          
        }
        dispatch({
          type:SET_BACKDROP,
          payload: false
          });

  })
  .catch(err => {
  
    dispatch({
      type:SET_BACKDROP,
      payload: false
      });
  })
},

_get_marcas(){
  get_all_marcas().then(data => {
    console.log(data)
    dispatch({
      type:SET_MARCAS,
      payload: data.LuMarcaVOs
      });
     
    
     })
     .catch(err => console.log(err))
},
_get_presentacion(){
  get_all_presentacion().then(data => {
    console.log(data)
    dispatch({
      type:SET_PRESENTACION,
      payload: data.rolesVOs
      });
     
    
     })
     .catch(err => console.log(err))
},

_get_unidades(){
  get_all_unidades().then(data => {
    console.log(data)
    dispatch({
      type:SET_UNIDADES,
      payload: data.LuProductoVOs
      });
     
    
     })
     .catch(err => console.log(err))
},
_get_segmento(){
  get_all_segmentos().then(data => {
    console.log(data)
    dispatch({
      type:SET_SEGMENTOS,
      payload: data.LuSegmentoVOs
      });
     
    
     })
     .catch(err => console.log(err))
},
_get_fabricante(){
  get_all_fabricantes().then(data => {
    console.log(data)
    dispatch({
      type:SET_FABRICANTE,
      payload: data.LuFabricanteVO
      });
     
    
     })
     .catch(err => console.log(err))
},
backdrop(value){
  dispatch({
    type:SET_BACKDROP,
    payload: value
    });
},


_get_subunidades(){
  get_all_subunidades().then(data => {
    console.log(data)
    dispatch({
      type:SET_SUBUNIDADES,
      payload: data.luSubUnidadVOs
      });
     
    
     })
     .catch(err => console.log(err))
},

  })