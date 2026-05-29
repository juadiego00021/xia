import {HANDLE_CHANGE_PRODUCTOS, SET_PRODUCTOS, SET_SNACKBAR, SET_BACKDROP,SET_MVERIMAGENES_OPEN,
  SET_IMGS_BUSQUEDA_PROD } from '../../Actions';

import { save, get_all_productos, _delete, _delete_img, get_img_by_id } from "../../../services/productos";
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
           images_busqueda: reducer.images_busqueda,
           subunidades: reducer.subunidades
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
            
              get_all_productos().then(data => {
                console.log(data)
                dispatch({
                  type:SET_PRODUCTOS,
                  payload: data.LuProductoVOs !== [] ? ordenarJSON(data.LuProductoVOs, 'id', 'desc') : data.LuProductoVOs
                  });
                  //payload: data.LuProductoVOs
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

closeModal(){
dispatch({
  type: HANDLE_CHANGE_PRODUCTOS,
  payload: false
}) 
},

  })