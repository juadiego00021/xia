import {HANDLE_CHANGE_ENTRADAS, SET_ENTRADAS, SET_SNACKBAR, SET_BACKDROP, SET_STOCK, SET_PRODUCTOS_CATALOGOS, SET_ALM_MOVS} from '../Actions';
import { save, get_all, _delete, update, save_carga, get_stock_alm, get_movimientos } from "../../services/almacenes";
import { get_all_productos_pagination, get_all_productos_precio_by_desc, get_precios_by_ID  } from "../../services/productos";
import { _today } from "../../Utils/Fecha";


export const mapStateToProps = ({reducer}) => {
   console.log(reducer);
    return { 
           entrada_selected: reducer.entrada_selected,
           productos: reducer.productos,
           unidades: reducer.unidades,
           almacenes: reducer.almacenes,
           almacen_selected: reducer.almacen_selected,
           user: reducer.user,
           productos_catalogos: reducer.productos_catalogos,
           segmentos: reducer.segmentos, 
           marcas: reducer.marcas, 
           presentacion: reducer.presentacion, 
           unidades: reducer.unidades, 
           fabricantes: reducer.fabricantes,
           subunidades: reducer.subunidades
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
    payload:{open:true,text:'Carga Sin Articulos.',severity:'error'}
});
},
alert( value){
  dispatch({
    type: SET_SNACKBAR,
    payload:{open:true,text: value,severity:'error'}
});
},
  register(values, table, user, almacen){
    console.log("cargas tabla",table);
  let tableToInsert = [];
  
  //"idAlm": tipo ?parseInt(values.almdestino): parseInt(almacen.id_store),// parseInt(almacen.id_store),
  for (let i = 0; i<table.length; i++) {
    //console.log("cantidad",table[i].cantidad) 
    //console.log("cantidad2",table[i].cantidad2)
    var cantidad1 = table[i].producFactconver1 > 0 &&  table[i].cantidad.length !== 0 ?  table[i].cantidad / table[i].producFactconver1 : 0;
    //var cantidad1 = table[i].cantidad.length !== 0 ? parseInt(table[i].cantidad) <10 ? "0".concat(table[i].cantidad): table[i].cantidad.toString() : "0";
    var cantidad2 = table[i].cantidad2.length !== 0 ? table[i].cantidad2.toString() : "0";

    //var precio_unitario = table[i].item[0].listaPrecioVO.precioVta / table[i].item[0].facConvert;
    
    //console.log("cantidad",cantidad1) 
    //console.log("cantidad2",cantidad2)
    tableToInsert.push({
                  "idAlm": parseInt(values.almdestino),
                  "idProd":table[i].id,
                  "codigoSku":table[i].producCodigo,
                  "cantidad":parseFloat(cantidad2)+parseFloat(cantidad1), 
                  "precioUnitario":0
                });
        
    }
//"cantidad":cantidad2.toString().concat(".", cantidad1), 
     var itemToInsert = JSON.stringify({
                "almCargaVO":{
                  "almOrigen":parseInt(almacen.id_store),
                  "almDestino":parseInt(values.almdestino),
                  "fechaCarga":_today(),
                  "statusCarga": "1",
                  "notas":values.descripcion.toUpperCase(),
                  "user": user.sysusrNombre.toUpperCase(),
                  "tipoCarga":values.tipodesc.toUpperCase(),
                  "codigo":values.codigo.toUpperCase(),
                },
              "almCargaProds":tableToInsert
            });    

              //  dispatch({
              //       type:SET_BACKDROP,
              //       payload: false
              //     })
      console.log(itemToInsert);
        save_carga(itemToInsert).then(data => {  
                  console.log("save_carga",data);
          if(data.tipo === "success"){
                  // dispatch({
                  //   type:SET_BACKDROP,
                  //   payload: false
                  // })
                  //registro existoso
                  dispatch({
                    type: SET_SNACKBAR,
                    payload:{open:true,text:'Carga Guardada Correctamente.',severity:'success'}
                  })

                   //Actualiza el stock
                   get_stock_alm(almacen.id_store).then(data_stock => {
                    console.log("get_stock_alm",data_stock);
                    if(data_stock.tipo === "success"){
                    dispatch({
                      type:SET_STOCK,
                      payload: data_stock.value.detalleCargaVOs
                      });
                      dispatch({
                        type:SET_BACKDROP,
                        payload: false
                        });
                    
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
                            payload:{open:true,text:"Error al consultar Stock.",severity: "error"}
                        });
                      }
                    })
                    .catch(err => {
                      console.log(err)
                      dispatch({
                        type:SET_BACKDROP,
                        payload: false
                        });
                    })

                     //Actualiza los movimientos
                     get_movimientos(almacen.id_store).then(data_mov => {
                      //console.log(data)
                      console.log("get_movimientos",data_mov);
                            if(data_mov.tipo === "success"){
                            dispatch({
                              type:SET_ALM_MOVS,
                              payload: data_mov.value.movimientoAlmVOs
                              });
                              dispatch({
                                type:SET_BACKDROP,
                                payload: false
                              })
                              // dispatch({
                              //   type:SET_BACKDROP,
                              //   payload: false
                              //   });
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
                                  payload:{open:true,text:"Error al consultar Movimientos.",severity: "error"}
                              });
                            }
                      })
                      .catch(err => {
                        console.log(err);
                      
                        
                       dispatch({
                         type:SET_BACKDROP,
                         payload: false
                       })
                          dispatch({
                            type: SET_SNACKBAR,
                            payload:{open:true,text:"Error al consultar Movimientos.",severity: "error"}
                        });
                      
                      });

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
              dispatch({
                type:SET_BACKDROP,
                payload: false
              })
              console.log(err)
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
   
get_productos(){
  
  get_all_productos_pagination(0,100).then(data => {
    console.log(data)

      dispatch({
        type:SET_PRODUCTOS_CATALOGOS,
        payload: data.LuProductoVOs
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
},

_busqueda(value){
  console.log(value);
  console.log(value.length);
  if(value.length > 2){

 
  var itemToFind = {
    "producDesccorta":value.toUpperCase()
  };
  
  get_all_productos_precio_by_desc(itemToFind).then(data => { 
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
              type:SET_PRODUCTOS_CATALOGOS,
              payload: []
              });

        var itemsFilter =[];
        var i =1;
        data.listaPrecioVO.forEach(element => {
                
                //    console.log  (element.luProductoVO);
                itemsFilter.push(element.luProductoVO);
                //console.log(i);
                //console.log(data.listaPrecioVO.length);
                if(i == data.listaPrecioVO.length){
                    //console.log("itemsFilter",itemsFilter);
              dispatch({
                type:SET_PRODUCTOS_CATALOGOS,
                payload: itemsFilter
                });
                  dispatch({
                    type:SET_BACKDROP,
                    payload: false
                    });
                }
                i++;
                // return element.luProductoVO;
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
        payload:{open:true,text:'Error al Buscar un Producto.',severity:'error'}
    });
  });


}/* else{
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
} */
  // dispatch({
  //   type:BUSQUEDA_PRODUCTO_PRECIO,
  //   payload: getFilteredByKey(list, "producDesccorta", value)
  // });
},

set_producto_vacia(){
dispatch({
  type:SET_PRODUCTOS_CATALOGOS,
  payload: []
  });
},


get_datos_prod(id){
  
  get_precios_by_ID(id).then(data => {
    console.log(data)

      dispatch({
        type:SET_PRODUCTOS_CATALOGOS,
        payload: data.LuProductoVOs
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
},

  })