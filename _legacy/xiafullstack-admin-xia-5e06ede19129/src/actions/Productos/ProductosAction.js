import { _toPDF, _toXLS, save_img, get_img_by_id,get_all_productos, 
  get_all_gpoimpuestos_producto, get_all_gpoimpuestos, get_all_productos_pagination, 
  get_all_productos_precio_by_desc, busqueda_productos_options
} from '../../services/productos';
import {HANDLE_CHANGE_PRODUCTOS,SET_BACKDROP, SET_PRODUCTO_SELECT, BUSQUEDA_ALMACEN, 
  BUSQUEDA_PRODUCTO, SET_MPROD_OPEN, SET_IMGS_BUSQUEDA_PROD, SET_MVERIMAGENES_OPEN, 
  SET_SNACKBAR, SET_GPOIMPUESTO_PRODUCTO, SET_GPOIMPUESTO, SET_PRODUCTOS, SET_MARCAS, 
  SET_SEGMENTOS, SET_UNIDADES, SET_PRESENTACION, SET_FABRICANTE, SET_PRODUCTOS_CATALOGOS, SET_SUBUNIDADES,} from '../Actions';
  import { ordenarJSON } from "./../../Utils/Utils";
  // import { get_all_productos, get_all_productos_precio, get_all_productos_catalogos,
  //   get_all_gpoimpuestos, get_all_impuestos } from "./../../services/productos";

  
import { get_all_marcas  } from "./../../services/marca";
import { get_all_presentacion } from "./../../services/presentacion";
import { get_all_segmentos } from "./../../services/segmento";
import { get_all_unidades } from "./../../services/unidad";
import { get_all_fabricantes } from "./../../services/fabricante";
import {get_all_subunidades } from "./../../services/subunidades";

  export const  mapStateToProps = ({reducer}) => {
    const {  user, isLogged, isOpenMProductos,productos_busqueda, productos, producto_selected,isOpenMPIMages,isOpenMImagenes,productos_catalogos } = reducer;
    return { user, isLogged, isOpenMProductos,productos_busqueda,productos, producto_selected,isOpenMPIMages,isOpenMImagenes,productos_catalogos };
  }
  
 export const mapDispatchToProps = dispatch =>{
  return { 
          handleChange_productos(value){
              dispatch({
                  type: HANDLE_CHANGE_PRODUCTOS,
                  payload: value
              })
          },
          set_producto(value){
                dispatch({
                    type: SET_PRODUCTO_SELECT,
                    payload: value
                })
            },
            // _busqueda(value, list){
            //   //var items = 
            //   dispatch({
            //     type:BUSQUEDA_PRODUCTO,
            //     payload: getFilteredByKey(list, "producDescripcion", value)
            //   });
            //   dispatch({
            //     type:SET_BACKDROP,
            //     payload: false
            //     });

            // },

            _busqueda(value, index){
              console.log(value);
              console.log(value.length);
              if(value.length > 2){

             
              // var itemToFind = {
              //   "producDesccorta":value.toUpperCase()
              // };
              
              //get_all_productos_precio_by_desc(itemToFind).then(data => { 
              busqueda_productos_options(value.toUpperCase(), index).then(data => { 
                console.log("data", data);
                // dispatch({
                //      type:SET_BACKDROP,
                //      payload: false
                //      });
                //      dispatch({
                //       type:BUSQUEDA_PRODUCTO,
                //       payload: data.listaPrecioVO.luProductoVO
                //       });
                        dispatch({
                          type:BUSQUEDA_PRODUCTO,
                          payload: []
                          });
                          dispatch({
                            type:BUSQUEDA_PRODUCTO,
                            payload: data.LuProductoVOs
                            });
                              dispatch({
                                type:SET_BACKDROP,
                                payload: false
                                });

                /*     var itemsFilter =[];
                    var i =1;
                    data.listaPrecioVO.forEach(element => {
                            
                            //    console.log  (element.luProductoVO);
                            itemsFilter.push(element.luProductoVO);
                            //console.log(i);
                            //console.log(data.listaPrecioVO.length);
                            if(i == data.listaPrecioVO.length){
                                //console.log("itemsFilter",itemsFilter);
                          dispatch({
                            type:BUSQUEDA_PRODUCTO,
                            payload: itemsFilter
                            });
                              dispatch({
                                type:SET_BACKDROP,
                                payload: false
                                });
                            }
                            i++;
                            // return element.luProductoVO;
                          }); */
              })
              .catch(err => {
                console.log(err);

                dispatch({
                  type:SET_BACKDROP,
                  payload: false
                  });
                  dispatch({
                    type: SET_SNACKBAR,
                    payload:{open:true,text:'Error al Buscar un Producto.',severity:'error'}
                });
              });


            }else{
              get_all_productos_pagination(0,100).then(data => {
                console.log(data);
                dispatch({
                  type:SET_PRODUCTOS,
                  payload: data.LuProductoVOs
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
                  dispatch({
                    type: SET_SNACKBAR,
                    payload:{open:true,text:'Error al Buscar un Producto.',severity:'error'}
                });
              })
            }
              // dispatch({
              //   type:BUSQUEDA_PRODUCTO_PRECIO,
              //   payload: getFilteredByKey(list, "producDesccorta", value)
              // });
            },

            get_productos(){
              //get_all_productos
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
            //   type:SET_PRODUCTOS,
            //   payload: data
            //   });
            dispatch({
              type:SET_PRODUCTOS,
              payload: data.LuProductoVOs
              });
                // dispatch({
                //   type:SET_PRODUCTOS,
                //   payload: data.LuProductoVOs  !== [] ? ordenarJSON(data.LuProductoVOs, 'id', 'desc') : data.LuProductoVOs
                //   });
                  //payload: data.LuProductoVOs
                  //data.lsStore !== [] ? ordenarJSON(data.lsStore, 'id_store', 'asc') : data.lsStore
                  dispatch({
                    type:SET_BACKDROP,
                    payload: false
                    });
                
                 })
                 .catch(err => {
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
              //   type:SET_PRODUCTOS,
              //   payload: data
              //   });
                   console.log(err)
                   dispatch({
                    type:SET_BACKDROP,
                    payload: false
                    });
                  })
            },
          guardar_img(file,data){
            save_img(file,data).then(data => {
              dispatch({
                type: SET_SNACKBAR,
                payload:{open:true,text:'Se Guardo la imagen correctamente',severity:'success'}
                });
            })
            .catch(err => {
               
              dispatch({
                type: SET_SNACKBAR,
                payload:{open:true,text:'Error al Guardar Imagen.',severity:'error'}
              });
                //  dispatch({
                //    type:SET_BACKDROP,
                //    payload: false
                //    });
               })
          },

          
          setOpenMImagenes(value){
            dispatch({
              type:SET_MPROD_OPEN,
              payload: value
              });
          },


          getImagenesbyID(value){
            console.log("set open image"+value)
            dispatch({
              type:SET_IMGS_BUSQUEDA_PROD,
              payload: []
              });
              
          
               get_img_by_id(value.id).then(data => {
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
           },

           backdrop(value){
            dispatch({
              type:SET_BACKDROP,
              payload: value
              });
          },

          busqueda_producto_grupo(value){
            console.log(value);
            dispatch({
              type:SET_GPOIMPUESTO_PRODUCTO,
              payload: []
            })

            var itemToFind = {
              "idImpuesto":value.id
            }
            
            get_all_gpoimpuestos_producto(itemToFind).then(data => {

              if(data.tipo === "success"){
                
                console.log("get_all_gpoimpuestos_producto",data.value);
                console.log("impuesto",data.value.impuesto)
                if(data.value.impuesto != null){
                  dispatch({
                    type:SET_GPOIMPUESTO_PRODUCTO,
                    payload: data.value.impuesto
                  })
                        get_all_gpoimpuestos().then(data => {
                          console.log("get_all_gpoimpuestos",data);
                          if(data.tipo === "success"){
                              //get_all_gpoimpuestos
                              dispatch({
                                type: SET_GPOIMPUESTO,
                                payload: data.value.impuestoGpoVOs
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

                }

                
                dispatch({
                  type:SET_BACKDROP,
                  payload: false
                })
                dispatch({
                  type: HANDLE_CHANGE_PRODUCTOS,
                  payload: true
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

          _OpenAgregar(){
            get_all_marcas().then(data => {
              console.log(data)
              dispatch({
                type:SET_MARCAS,
                payload: data.LuMarcaVOs
                });
               
              
               })
               .catch(err => console.log(err))
               get_all_presentacion().then(data => {
                console.log(data)
                dispatch({
                  type:SET_PRESENTACION,
                  payload: data.rolesVOs
                  });
                 
                
                 })
                 .catch(err => console.log(err))
                 get_all_unidades().then(data => {
                  console.log(data)
                  dispatch({
                    type:SET_UNIDADES,
                    payload: data.LuProductoVOs
                    });
                   
                  
                   })
                   .catch(err => console.log(err))
                   get_all_segmentos().then(data => {
                    console.log(data)
                    dispatch({
                      type:SET_SEGMENTOS,
                      payload: data.LuSegmentoVOs
                      });
                     
                    
                     })
                     .catch(err => console.log(err))
                     get_all_fabricantes().then(data => {
                      console.log(data)
                      dispatch({
                        type:SET_FABRICANTE,
                        payload: data.LuFabricanteVO
                        });
                       
                      
                       })
                       .catch(err => console.log(err))
                       get_all_subunidades().then(data => {
                        console.log(data)
                        dispatch({
                          type:SET_SUBUNIDADES,
                          payload: data.luSubUnidadVOs
                          });
                         
                          dispatch({
                            type: HANDLE_CHANGE_PRODUCTOS,
                            payload: true
                            })
                         })
                         .catch(err => console.log(err))
          },
         
          
          _OpenEditar(values){

          
            get_all_marcas().then(data => {
              console.log(data)
              dispatch({
                type:SET_MARCAS,
                payload: data.LuMarcaVOs
                });
               
              
               })
               .catch(err => console.log(err))
               get_all_presentacion().then(data => {
                console.log(data)
                dispatch({
                  type:SET_PRESENTACION,
                  payload: data.rolesVOs
                  });
                 
                
                 })
                 .catch(err => console.log(err))
                 get_all_unidades().then(data => {
                  console.log(data)
                  dispatch({
                    type:SET_UNIDADES,
                    payload: data.LuProductoVOs
                    });
                   
                  
                   })
                   .catch(err => console.log(err))
                   get_all_segmentos().then(data => {
                    console.log(data)
                    dispatch({
                      type:SET_SEGMENTOS,
                      payload: data.LuSegmentoVOs
                      });
                     
                    
                     })
                     .catch(err => console.log(err))
                     get_all_fabricantes().then(data => {
                      console.log(data)
                      dispatch({
                        type:SET_FABRICANTE,
                        payload: data.LuFabricanteVO
                        });
                       
                      
                       })
                       .catch(err => console.log(err))
                       get_all_subunidades().then(data => {
                        console.log(data)
                        dispatch({
                          type:SET_SUBUNIDADES,
                          payload: data.luSubUnidadVOs
                          });
                         
                          dispatch({
                            type: HANDLE_CHANGE_PRODUCTOS,
                            payload: true
                            })
                            dispatch({
                              type: SET_PRODUCTO_SELECT,
                              payload: values
                          })
                         })
                         .catch(err => console.log(err))
          },
  
     }  
  };

  function getFilteredByKey(array, key, value) {
    return array.filter(function(e) {
      //return e[key] == value;
      //console.log(e[key] + " -"+value )
      return e[key].toLowerCase().indexOf(value.toLowerCase()) !== -1;
    });
  }

  const filterItems = (arr, query) => {
    return arr.filter(el => el.toLowerCase().indexOf(query.toLowerCase()) !== -1)
  }