import {HANDLE_CHANGE_PRODUCTOS, SET_USUARIOS, SET_SNACKBAR, SET_USUARIO_SELECT,SET_BACKDROP, SET_ALMACENES, SET_USUARIO_ALMACENES} from '../../Actions';
import { _toPDF, _toXLS, get_alm_usr,get_all, set_alm_usr, delete_alm_usr } from '../../../services/almacenes';
import { save, get_all_usrs, _delete, update } from "../../../services/usuarios";
import { ordenarJSON } from "./../../../Utils/Utils";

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
           almacenes: reducer.almacenes,
           usuario_selected: reducer.usuario_selected,
           usuario_almacenes: reducer.usuario_almacenes,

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
backdrop(value){
  dispatch({
    type:SET_BACKDROP,
    payload: value
    });
},
get_almacenes(){
  get_all().then(data => {
    
  dispatch({
    type:SET_ALMACENES,
    payload: data.lsStore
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
    console.log(err)
    })
},

backdrop(value){
  dispatch({
    type:SET_BACKDROP,
    payload: value
    });
},

_get_alm_usr(values){
  console.log("values signin==>",values)
  

get_alm_usr(values.id).then(response => {
  console.log("loginData ==>",response);
   if(response.tipo === "success"){

    dispatch({
      type:SET_USUARIO_ALMACENES,
      payload: response.value.lisUserAlmacenVO
    })
    
   

                 
                dispatch({
                                              type:SET_BACKDROP,
                                              payload: false
                                            })
               
   
 }else{
   
  dispatch({
    type: SET_SNACKBAR,
    payload:{open:true,text:"Error:"+response.value.message,severity: "error"}
});
  
dispatch({
                            type:SET_BACKDROP,
                            payload: false
                          })
 }
  
})
.catch(err => {
  dispatch({
    type: SET_SNACKBAR,
    payload:{open:true,text:"Error desconocido Intentelo mas tarde",severity: "error"}
});
  console.log(err)
});
},
 
  register(values, user){

     
         console.log(values)
         console.log(user)
        var itemToInsert = JSON.stringify( 
         {
            "sysusrCodiog":values.codigo,
            "sysusrNombre":values.nombre,
            "sysusrPassword":values.password,
            "sControl":"1",
            "sUsuario":values.user
          });    
      
        console.log(itemToInsert)
          save(itemToInsert).then(data => {  
            console.log(data);
            if(data.tipo === "success"){


              get_all_usrs().then(data => {
                
                  if(data.tipo === "success"){
                              
                    dispatch({
                      type:SET_USUARIOS,
                      payload: data.value.XiaUserVO
                    })
                        dispatch({
                          type: SET_SNACKBAR,
                          payload:{open:true,text:'Registro Exitoso',severity:'success'}
                      });
                                        
                        dispatch({
                        type: HANDLE_CHANGE_PRODUCTOS,
                        payload: false
                        })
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
                        type: HANDLE_CHANGE_PRODUCTOS,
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
                      type: HANDLE_CHANGE_PRODUCTOS,
                      payload: false
                      })
                        dispatch({
                          type: SET_SNACKBAR,
                          payload:{open:true,text:"Error al guardar usuarios",severity: "error"}
                      });
                        
                    })
                           
                                   
                         
             
           }else{
             
                    dispatch({
                      type: SET_SNACKBAR,
                      payload:{open:true,text:"Error:"+data.value.message,severity: "error"}
                  });
                    
                      dispatch({
                        type: HANDLE_CHANGE_PRODUCTOS,
                        payload: false
                    })
                  dispatch({
                      type:SET_BACKDROP,
                      payload: false
            });
 
           }
               
            
            

            //registro existoso
         

       })
       .catch(err => {
         console.log(err)
            dispatch({
                  type: SET_SNACKBAR,
                  payload:{open:true,text:'Error al Guardar.',severity:'error'}
              });
               
        dispatch({
          type: HANDLE_CHANGE_PRODUCTOS,
          payload: false
      })
    dispatch({
        type:SET_BACKDROP,
        payload: false
    });
        })
       

        // fin save
   }, //fin registro

_deleteiTem(value, user){
    var itemToInsert = JSON.stringify( {
          "id": value.id
      });    
      
      _delete(itemToInsert).then(data => { 
        
        console.log(data);
        if(data.tipo === "success"){
          dispatch({
            type: SET_SNACKBAR,
            payload:{open:true,text:'Se borro correctamente',severity:'success'}
            });
          get_all_usrs().then(data => {
                
            if(data.tipo === "success"){
                        
              dispatch({
                type:SET_USUARIOS,
                payload: data.value.XiaUserVO
              })
                
                                  
                  dispatch({
                  type: HANDLE_CHANGE_PRODUCTOS,
                  payload: false
                  })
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
                  type: HANDLE_CHANGE_PRODUCTOS,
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
                type: HANDLE_CHANGE_PRODUCTOS,
                payload: false
                })
                  dispatch({
                    type: SET_SNACKBAR,
                    payload:{open:true,text:"Error al borrar usuarios",severity: "error"}
                });
                  
              })

                 
       
        }else{
                  
              dispatch({
                type: SET_SNACKBAR,
                payload:{open:true,text:"Error:"+data.value.message,severity: "error"}
            });
                
            dispatch({
              type: HANDLE_CHANGE_PRODUCTOS,
              payload: false
            })
            dispatch({
            type:SET_BACKDROP,
            payload: false
            });
     
        }
  })
  .catch(err => {
    console.log(err)
    dispatch({
      type: SET_SNACKBAR,
      payload:{open:true,text:'Error al Borrar.',severity:'error'}
    });
    dispatch({
      type: HANDLE_CHANGE_PRODUCTOS,
      payload: false
    })
    dispatch({
    type:SET_BACKDROP,
    payload: false
    });
  })
}, 


_update(values, user){

     
  console.log(values)
  console.log(user)
 var itemToInsert = JSON.stringify( 
   {
    "id":values.item.id,
    "sysusrCodiog":values.codigo,
    "sysusrNombre":values.nombre,
    "sysusrPassword":values.password,
    "sControl":"1",
    "sUsuario":values.user
  });    

 console.log(itemToInsert)
 update(itemToInsert).then(data => {  
     console.log(data);
     if(data.tipo === "success"){


       get_all_usrs().then(data => {
         
           if(data.tipo === "success"){
                       
             dispatch({
               type:SET_USUARIOS,
               payload: data.value.XiaUserVO
             })
                 dispatch({
                   type: SET_SNACKBAR,
                   payload:{open:true,text:'Actualizacion Exitoso',severity:'success'}
               });
                                 
                 dispatch({
                 type: HANDLE_CHANGE_PRODUCTOS,
                 payload: false
                 })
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
                 type: HANDLE_CHANGE_PRODUCTOS,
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
               type: HANDLE_CHANGE_PRODUCTOS,
               payload: false
               })
                 dispatch({
                   type: SET_SNACKBAR,
                   payload:{open:true,text:"Error al guardar usuarios",severity: "error"}
               });
                 
             })
                    
                            
                  
      
    }else{
      
             dispatch({
               type: SET_SNACKBAR,
               payload:{open:true,text:"Error:"+data.value.message,severity: "error"}
           });
             
               dispatch({
                 type: HANDLE_CHANGE_PRODUCTOS,
                 payload: false
             })
           dispatch({
               type:SET_BACKDROP,
               payload: false
     });

    }
        
     
    dispatch({
      type: SET_USUARIO_SELECT,
      payload: []
  })

     //registro existoso
  

})
.catch(err => {
  console.log(err)
     dispatch({
           type: SET_SNACKBAR,
           payload:{open:true,text:'Error al Guardar.',severity:'error'}
       });
        
 dispatch({
   type: HANDLE_CHANGE_PRODUCTOS,
   payload: false
})
dispatch({
 type:SET_BACKDROP,
 payload: false
});
 })


 // fin save
}, //fin registro update

asignar_alm(values, user){

     
  console.log(values)
  console.log(user)
 var itemToInsert = JSON.stringify( 
 {
    "idAlmacen":values.id,
    "idUser":user.id
  });    

 console.log(itemToInsert)
 set_alm_usr(itemToInsert).then(data => {  
     console.log(data);
     if(data.tipo === "success"){

      dispatch({
        type: SET_SNACKBAR,
        payload:{open:true,text:'Registro Exitoso',severity:'success'}
    });
    /*   get_alm_usr().then(data => {
         
           if(data.tipo === "success"){
                       
             dispatch({
               type:SET_USUARIOS,
               payload: data.value.XiaUserVO
             })
                 dispatch({
                   type: SET_SNACKBAR,
                   payload:{open:true,text:'Registro Exitoso',severity:'success'}
               });
                                 
                 dispatch({
                 type: HANDLE_CHANGE_PRODUCTOS,
                 payload: false
                 })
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
                 type: HANDLE_CHANGE_PRODUCTOS,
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
               type: HANDLE_CHANGE_PRODUCTOS,
               payload: false
               })
                 dispatch({
                   type: SET_SNACKBAR,
                   payload:{open:true,text:"Error al guardar usuarios",severity: "error"}
               });
                 
             }) */
                    
             dispatch({
              type: HANDLE_CHANGE_PRODUCTOS,
              payload: false
          })
        dispatch({
            type:SET_BACKDROP,
            payload: false
  });                 
                  
      
    }else{
      
             dispatch({
               type: SET_SNACKBAR,
               payload:{open:true,text:"Error:"+data.value.message,severity: "error"}
           });
             
               dispatch({
                 type: HANDLE_CHANGE_PRODUCTOS,
                 payload: false
             })
           dispatch({
               type:SET_BACKDROP,
               payload: false
     });

    }
        
     
     

     //registro existoso
  

})
.catch(err => {
  console.log(err)
     dispatch({
           type: SET_SNACKBAR,
           payload:{open:true,text:'Error al Guardar.',severity:'error'}
       });
        
 dispatch({
   type: HANDLE_CHANGE_PRODUCTOS,
   payload: false
})
dispatch({
 type:SET_BACKDROP,
 payload: false
});
 })


 // fin save
}, 

_delete_item_user_alm (value, user) {

console.log(value)
console.log(user)
var itemToInsert = JSON.stringify( 
  {
     	"id":value.id
  });    
  delete_alm_usr(itemToInsert).then(data => {  
    console.log(data);
    if(data.tipo === "success"){

     dispatch({
       type: SET_SNACKBAR,
       payload:{open:true,text:'Se borro correctamente',severity:'success'}
   });
   get_alm_usr(user.id).then(response => {
    console.log("loginData ==>",response);
     if(response.tipo === "success"){
  
      dispatch({
        type:SET_USUARIO_ALMACENES,
        payload: response.value.lisUserAlmacenVO
      })
      
     
  
                   
                  dispatch({
                                                type:SET_BACKDROP,
                                                payload: false
                                              })
                 
     
   }else{
     
    dispatch({
      type: SET_SNACKBAR,
      payload:{open:true,text:"Error:"+response.value.message,severity: "error"}
  });
    
  dispatch({
                              type:SET_BACKDROP,
                              payload: false
                            })
   }
    
  })
  .catch(err => {
    dispatch({
      type: SET_SNACKBAR,
      payload:{open:true,text:"Error desconocido Intentelo mas tarde",severity: "error"}
  });
    console.log(err)
  });
                   
                 
                 
     
   }else{
     
            dispatch({
              type: SET_SNACKBAR,
              payload:{open:true,text:"Error:"+data.value.message,severity: "error"}
          });
            
              dispatch({
                type: HANDLE_CHANGE_PRODUCTOS,
                payload: false
            })
          dispatch({
              type:SET_BACKDROP,
              payload: false
    });

   }
       
    
    

    //registro existoso
 

})
.catch(err => {
 console.log(err)
    dispatch({
          type: SET_SNACKBAR,
          payload:{open:true,text:'Error al Guardar.',severity:'error'}
      });
       
dispatch({
  type: HANDLE_CHANGE_PRODUCTOS,
  payload: false
})
dispatch({
type:SET_BACKDROP,
payload: false
});
})


}



/* 
   _deleteiTem(value){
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

    get_all_productos().then(data => {
      console.log(data)
      dispatch({
        type:SET_PRODUCTOS,
        payload: data.LuProductoVOs
        });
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

  })
  .catch(err => {
    console.log(err)
    dispatch({
      type: SET_SNACKBAR,
      payload:{open:true,text:'Error al Borrar.',severity:'error'}
    });
  })
}, 

_update(values, user){

      
  console.log(values)

  var itemToInsert = JSON.stringify( {
    "id":values.item.id,
    "idUnidadMedida": values.umedida,
    "producCodigo": values.codigo.toUpperCase(),
    "producDescripcion": values.descripcion.toUpperCase(),
    "producDesccorta": values.desccorta.toUpperCase(),
    "producIva": values.item.producIva,
    "producIeps": values.item.producIeps,
    "producPzaxund": values.item.producPzaxund,
    "existencia": values.item.existencia,
    "stockMin": values.item.stockMin,
    "stockMax": values.item.stockMax,
    "producFactconver1": values.item.producFactconver1,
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

      get_all_productos().then(data => {
        console.log(data)
        dispatch({
          type:SET_PRODUCTOS,
          payload: data.LuProductoVOs
          });
          dispatch({
            type:SET_BACKDROP,
            payload: false
            });
        
        })
        .catch(err => console.log(err))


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
}, */
   


  })