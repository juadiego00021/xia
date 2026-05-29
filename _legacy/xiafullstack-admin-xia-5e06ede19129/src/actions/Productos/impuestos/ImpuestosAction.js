import { _toPDF, _toXLS } from '../../../services/almacenes';
import {HANDLE_CHANGE_IMPUESTO,SET_BACKDROP, SET_GPOIMPUESTO, SET_IMPUESTO_SELECT, BUSQUEDA_IMPUESTO, SET_SNACKBAR, SET_IMPUESTO} from '../../Actions';

import { save_impuesto, save_gpoimpuestorel, save_gpoimpuesto, get_all_gpoimpuestos, get_all_impuestos, _delete_impuesto, get_Stock_by_ID } from "../../../services/productos";
import { ordenarJSON} from './../../../Utils/Utils';


  export const  mapStateToProps = ({reducer}) => {
    
    const {  productos, impuestos_selected,user, isLogged, isOpenImpuesto,impuestos_busqueda, impuestos,gpoimpuestos, gpoImpuestoProducto } = reducer;
    return { productos, impuestos_selected,user, isLogged, isOpenImpuesto,impuestos_busqueda,impuestos,gpoimpuestos, gpoImpuestoProducto  };
  }
  
 export const mapDispatchToProps = dispatch =>{
  return { 
          handleChange_impuesto(value){
              dispatch({
                  type: HANDLE_CHANGE_IMPUESTO,
                  payload: value
              })
          },
          set_impuesto(value){
                dispatch({
                    type: SET_IMPUESTO_SELECT,
                    payload: value
                })
            },
            _busqueda(value, list){
              // dispatch({
              //   type:BUSQUEDA_IMPUESTO,
              //   payload: getFilteredByKey(list, "producDescripcion", value)
              // });
            },

            _get_Impuestos(){
              get_all_impuestos().then(data => {
                console.log("get_all_impuestos",data);
                if(data.tipo === "success"){
                    //get_all_gpoimpuestos
                    dispatch({
                      type: SET_IMPUESTO,
                      payload: data.value.impuestoVOs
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
          // getPDF(){
          //     _toPDF();
          // },

          // getExcel(){
          //       _toXLS();
          //   },


          backdrop(value){
            dispatch({
              type:SET_BACKDROP,
              payload: value
              });
          },

          register(values, user){

           /*  var parsPCosto = values.pcosto.split('.');
            var parsPVenta = values.pventa.split('.');
            var parsPDesc = values.pdesc.split('.');
            var parsImpDesc = values.impdesc.split('.');
            console.log("parsPCosto==>", parsPCosto);
            console.log("parsPVenta ==>", parsPVenta);
            console.log("parsPDesc==>",parsPDesc);
            console.log("parsImpDesc==>", parsImpDesc);
            "idproducto":values.id,
                  "impuestoCosto":parsPCosto.length === 0 ? values.pcosto+'.0' : values.pcosto,
                  "impuestoVta": parsPVenta.length === 0 ? values.pventa+'.0' : values.pventa,
                  "porcentajeDescuento": parsPDesc.length === 0 ? values.pdesc +'.0' : values.pdesc,
                  "importeDescuento": parsImpDesc.length === 0 ? values.impdesc +'.0' : values.impdesc,
                  "sControl":"1",
                  "sUsuario":user.sysusrNombre */
                  
        
            console.log("register");
                 console.log(values)
                 console.log(user)
                var itemToInsert = JSON.stringify( {
                  "tipoImpuesto": values.tipoImpuesto.toUpperCase(),
                  "descripcion": values.descripcion.toUpperCase(),
                  "claveImpuesto": values.claveImpuesto.toUpperCase(),
                  "porcentaje": values.porcentaje,
                  "aplicacion": values.aplicacion.toUpperCase()
                  });    
              
               
               save_impuesto(itemToInsert).then(data => {  


                    console.log(data);

                    if(data.tipo === "success"){
                      console.log(data.value);
                    }else{  
                      console.log("algo paso");
                    }

                    dispatch({
                      type: HANDLE_CHANGE_IMPUESTO,
                      payload: false
                  })
                      
                      dispatch({
                          type:SET_BACKDROP,
                          payload: true
                      });
                     
                       get_all_impuestos().then(data => {
                      //   console.log(data)
                            dispatch({
                              type: SET_IMPUESTO,
                              payload: data.value.impuestoVOs
                          })
                          dispatch({
                            type:SET_BACKDROP,
                            payload: false
                            });
                        
                          })
                          .catch(err => console.log(err))
                    
                    
                  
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
        

           _asignarImpuestoGpo(value){
            console.log("value", value);
            dispatch({
              type: SET_IMPUESTO_SELECT,
              payload: value
          })

            get_all_gpoimpuestos().then(data => {
              console.log("get_all_gpoimpuestos",data);
              if(data.tipo === "success"){
                  //get_all_gpoimpuestos
                  dispatch({
                    type: SET_GPOIMPUESTO,
                    payload: data.value.impuestoGpoVOs
                })

                dispatch({
                  type: HANDLE_CHANGE_IMPUESTO,
                  payload: true
              })
              dispatch({
                type:SET_BACKDROP,
                payload: false
                });
                }else{
                                        
                  
                }
      
          })
          .catch(err => {
          
            dispatch({
              type:SET_BACKDROP,
              payload: false
              });
          })
          },

          _update(values, user){
            console.log(values);
            console.log(user);
            /*  var parsPCosto = values.pcosto.split('.');
             var parsPVenta = values.pventa.split('.');
             var parsPDesc = values.pdesc.split('.');
             var parsImpDesc = values.impdesc.split('.');
             console.log("parsPCosto==>", parsPCosto);
             console.log("parsPVenta ==>", parsPVenta);
             console.log("parsPDesc==>",parsPDesc);
             console.log("parsImpDesc==>", parsImpDesc);
             "idproducto":values.id,
                   "impuestoCosto":parsPCosto.length === 0 ? values.pcosto+'.0' : values.pcosto,
                   "impuestoVta": parsPVenta.length === 0 ? values.pventa+'.0' : values.pventa,
                   "porcentajeDescuento": parsPDesc.length === 0 ? values.pdesc +'.0' : values.pdesc,
                   "importeDescuento": parsImpDesc.length === 0 ? values.impdesc +'.0' : values.impdesc,
                   "sControl":"1",
                   "sUsuario":user.sysusrNombre */
                   
         
             console.log("register");
                  console.log(values)
                  console.log(user)
                 var itemToInsert = JSON.stringify( {
                   "idImpuesto": values.idImpuesto,
                   "tipoImpuesto": values.tipoImpuesto.toUpperCase(),
                   "descripcion": values.descripcion.toUpperCase(),
                   "claveImpuesto": values.claveImpuesto.toUpperCase(),
                   "porcentaje": values.porcentaje,
                   "aplicacion": values.aplicacion.toUpperCase()
                   });    
               
                console.log("itemToInsert",itemToInsert);
                save_impuesto(itemToInsert).then(data => {  
 
 
                     console.log(data);
 
                     if(data.tipo === "success"){
                       console.log(data.value);
                     }else{  
                       console.log("algo paso");
                     }
 
                     dispatch({
                       type: HANDLE_CHANGE_IMPUESTO,
                       payload: false
                   })
                       
                       dispatch({
                           type:SET_BACKDROP,
                           payload: true
                       });
                      
                        get_all_impuestos().then(data => {
                       //   console.log(data)
                             dispatch({
                               type: SET_IMPUESTO,
                               payload: data.value.impuestoVOs
                           })
                           dispatch({
                             type:SET_BACKDROP,
                             payload: false
                             });
                         
                           })
                           .catch(err => console.log(err))
                     
                     
                   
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

      /*      _deleteiTem(value){
            console.log("_deleteiTem ==>", value);
            get_Stock_by_ID(value.idproducto).then(responseStock => {
              console.log("responseStock",responseStock)
              if(responseStock.tipo === "success"){
          
                if(responseStock.value.status === "false"){
                  console.log("articulo sin movimientos");
        
                              var itemToInsert = JSON.stringify( {
                                    "idListaPrecio": value.idListaPrecio
                                });    
                                
                                _delete_impuesto(itemToInsert).then(data => {  
                                console.log(data);
                                dispatch({
                                    type: HANDLE_CHANGE_IMPUESTO,
                                    payload: false
                                })
                              dispatch({
                                  type:SET_BACKDROP,
                                  payload: true
                              });
        
                              get_all_impuestos().then(data => {
                                console.log(data)
                                dispatch({
                                  type:SET_IMPUESTO,
                                  payload: ordenarJSON(data.listaPrecioVO, 'idListaPrecio', 'desc')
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
                                      type: HANDLE_CHANGE_IMPUESTO,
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
        
            //"impuestoCosto":values.pcosto,
            //"impuestoVta":values.pventa,
            //"porcentajeDescuento":values.pdesc,
            //"importeDescuento":values.impdesc,
          var itemToInsert = JSON.stringify({
            "idListaPrecio":values.item.idListaPrecio,
            "idproducto":values.item.idproducto,
            "impuestoCosto":parsPCosto.length === 0 ? values.pcosto+'.0' : values.pcosto,
            "impuestoVta": parsPVenta.length === 0 ? values.pventa+'.0' : values.pventa,
            "porcentajeDescuento": parsPDesc.length === 0 ? values.pdesc +'.0' : values.pdesc,
            "importeDescuento": parsImpDesc.length === 0 ? values.impdesc +'.0' : values.impdesc,
            "sControl":"1",
            "sUsuario":user.sysusrNombre
            });    
        
         
         save_impuesto(itemToInsert).then(data => {  
        //update(itemToInsert, values.item.id_store).then(data => {  
                console.log(data);
                dispatch({
                    type: HANDLE_CHANGE_IMPUESTO,
                    payload: false
                })
              dispatch({
                  type:SET_BACKDROP,
                  payload: true
              });
        
              get_all_impuestos().then(data => {
                console.log(data)
                dispatch({
                  type:SET_IMPUESTO,
                  payload: ordenarJSON(data.listaPrecioVO, 'idListaPrecio', 'desc')
                  });
                  dispatch({
                    type:SET_BACKDROP,
                    payload: false
                    });
                
                })
                .catch(err => console.log(err))
        
        
              // get_all_impuestos().then(data => {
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
        
        })
        .catch(err => {
          console.log(err)
          dispatch({
            type: SET_SNACKBAR,
            payload:{open:true,text:'Error al Guardar.',severity:'error'}
          });
        
        })
        }, */


        
        asignar(values, user){

          /*  var parsPCosto = values.pcosto.split('.');
           var parsPVenta = values.pventa.split('.');
           var parsPDesc = values.pdesc.split('.');
           var parsImpDesc = values.impdesc.split('.');
           console.log("parsPCosto==>", parsPCosto);
           console.log("parsPVenta ==>", parsPVenta);
           console.log("parsPDesc==>",parsPDesc);
           console.log("parsImpDesc==>", parsImpDesc);
           "idproducto":values.id,
                 "impuestoCosto":parsPCosto.length === 0 ? values.pcosto+'.0' : values.pcosto,
                 "impuestoVta": parsPVenta.length === 0 ? values.pventa+'.0' : values.pventa,
                 "porcentajeDescuento": parsPDesc.length === 0 ? values.pdesc +'.0' : values.pdesc,
                 "importeDescuento": parsImpDesc.length === 0 ? values.impdesc +'.0' : values.impdesc,
                 "sControl":"1",
                 "sUsuario":user.sysusrNombre */
                 
       
           console.log("asignar");
                console.log(values)
                console.log(user)
               var itemToInsert = JSON.stringify( {
                "idImpuestoGpo":values.idImpuestoGpo,
                "idImpuesto":values.idImpuesto,
                "flag":values.flag  ? 1 : 2
                 });    
             
              
                 save_gpoimpuestorel(itemToInsert).then(data => {  


                   console.log(data);

                   if(data.tipo === "success"){
                     console.log(data.value);
                   }else{  
                     console.log("algo paso");
                   }

                   dispatch({
                     type: HANDLE_CHANGE_IMPUESTO,
                     payload: false
                 })
                     
                     dispatch({
                         type:SET_BACKDROP,
                         payload: true
                     });
                   
                     // get_all_impuestos().then(data => {
                     //   console.log(data)
                     //   dispatch({
                     //     type:SET_IMPUESTO,
                     //     payload: ordenarJSON(data.listaPrecioVO, 'idListaPrecio', 'desc')
                     //     });
                         dispatch({
                           type:SET_BACKDROP,
                           payload: false
                           });
                       
                       //  })
                       //  .catch(err => console.log(err))
                   
                   
                 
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
          
  
     }  
  };

  function getFilteredByKey(array, key, value) {
    return array.filter(function(e) {
      //return e[key] == value;
      console.log(e[key] + " -"+value )
      return e[key].toLowerCase().indexOf(value.toLowerCase()) !== -1;
    });
  }

  const filterItems = (arr, query) => {
    return arr.filter(el => el.toLowerCase().indexOf(query.toLowerCase()) !== -1)
  }