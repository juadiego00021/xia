import {HANDLE_CHANGE_ENTRADAS, SET_ENTRADAS, SET_SNACKBAR, SET_BACKDROP, SET_STOCK, SET_PRODUCTOS_CATALOGOS, 
  SET_ALM_MOVS, BUSQUEDA_PRODUCTO, SET_PRODUCTOS, SET_ARTICULOS_CARGAS, SET_MODAL_ARTICULOS, SET_ARTICULOS_ENCONTRADOS } from '../Actions';
import { save, get_all, _delete, update, save_carga, get_stock_alm, get_movimientos } from "../../services/almacenes";
import { get_all_productos_pagination, get_all_productos_precio_by_desc, get_precios_by_ID, busqueda_productos_options  } from "../../services/productos";
import { _today } from "../../Utils/Fecha";
import { filtracionPorID } from "../../Utils/Utils";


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
           subunidades: reducer.subunidades,
           productos_busqueda: reducer.productos_busqueda,
           articuloscargaList:reducer.articuloscargaList,
           isOpenModalArtCargas: reducer.isOpenModalArtCargas,
           articulosEncontradosList: reducer.articulosEncontradosList,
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
    var cantidad1 = table[i].item.producFactconver1 > 0 &&  table[i].cantidad.length !== 0 ?  table[i].cantidad / table[i].item.producFactconver1 : 0;
    //var cantidad1 = table[i].cantidad.length !== 0 ? parseInt(table[i].cantidad) <10 ? "0".concat(table[i].cantidad): table[i].cantidad.toString() : "0";
    //var cantidad2 = table[i].cantidad2.length !== 0 ? table[i].cantidad2.toString() : "0";
    var cantidad2 = table[i].cantidad.length !== 0 ? table[i].cantidad.toString() : "0";

    //var precio_unitario = table[i].item[0].listaPrecioVO.precioVta / table[i].item[0].facConvert;
    
    //console.log("cantidad",cantidad1) 
    //console.log("cantidad2",cantidad2)
    tableToInsert.push({
                  "idAlm": parseInt(values.almdestino),
                  "idProd":table[i].id,
                  "codigoSku":table[i].item.producCodigo,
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
  /* get_all_productos_pagination(0,100).then(data => {
    console.log(data);
    dispatch({
      type:SET_PRODUCTOS,
      payload: data.LuProductoVOs
      });
      dispatch({
        type:SET_BACKDROP,
        payload: false
        });
  }) */
/*   .catch(err => {  
    dispatch({
      type:SET_BACKDROP,
      payload: false
      });
      dispatch({
        type: SET_SNACKBAR,
        payload:{open:true,text:'Error al Buscar un Producto.',severity:'error'}
    });
  }) */
}
  // dispatch({
  //   type:BUSQUEDA_PRODUCTO_PRECIO,
  //   payload: getFilteredByKey(list, "producDesccorta", value)
  // });
},

/* _busqueda(value, ){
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
} 
  // dispatch({
  //   type:BUSQUEDA_PRODUCTO_PRECIO,
  //   payload: getFilteredByKey(list, "producDesccorta", value)
  // });
}, */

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
// setCargaTable(value){
// },

_setModal(value){
  dispatch({
    type:SET_MODAL_ARTICULOS,
    payload: value
    });
},
// _vaciaTablaOptions(value){

// },

// _busqueda(strBusqueda, indexTxt, user, articulos_seleccionados){
// },


 
 //updateValueSubUnidad(value, row, articulos_seleccionados){},


 getData(searchTerm, selectedIndex, _articuloscargaList){
  
  console.log("searchTerm", searchTerm);
  //console.log("selectedIndex",selectedIndex);
  //parseInt(selectedIndex)
  //backdrop(true);
  busqueda_productos_options( searchTerm.toUpperCase(), parseInt(selectedIndex)).then(data => { 
  //busqueda_productos_options( parseInt(14327), 2).then(data => { 
    console.log("data", data);

    
        
      if(data.LuProductoVOs  !== []){
        if(data.LuProductoVOs.length === 1){
          console.log("un valor");
        
          /* dispatch({
            type:SET_BACKDROP,
            payload: false
            });
            dispatch({
              type:SET_ARTICULOS_ENCONTRADOS,
              payload: data.LuProductoVOs
              }); */
/** HHHHHHHHHHHHHHHHHHHHHHHHHHHHHH  **/
var rowSelect = data.LuProductoVOs[0];
console.log("_articuloscargaList",_articuloscargaList);
  console.log("rowSelect",rowSelect);
  var filtrado =  filtracionPorID(_articuloscargaList, 'id', parseInt(rowSelect.id)); 
  console.log("filtrado",filtrado);
  if(filtrado.length > 0){
    console.log("Entra en filtrado.length > 0");

  console.log("_articuloscargaList.length", _articuloscargaList.length);
        let newTable = [];
        for (let i = 0; i < _articuloscargaList.length; i++) {
          // recorremos toda la tabla
          console.log("_articuloscargaList[i]",_articuloscargaList[i] );
           if(_articuloscargaList[i].id === rowSelect.id){
            console.log("Articulo en la tabla");
            newTable.push({
              "id": rowSelect.id,
              "cantidad":  _articuloscargaList[i].cantidad + 1,
              "sub_cantidad":  _articuloscargaList[i].sub_cantidad,
              "subunidad":  _articuloscargaList[i].subunidad,
              "descuento" : "",
              "error" :  false,
              "item": rowSelect,
            });
          }else{
            //items que no editara
            console.log("items que no editara")
            newTable.push(_articuloscargaList[i]);
          }
        }
        console.log("newTable", newTable);
        dispatch({
          type:SET_ARTICULOS_CARGAS,
          payload: newTable
          });

          dispatch({
            type:SET_BACKDROP,
            payload: false
            });
            dispatch({
              type:SET_MODAL_ARTICULOS,
              payload: false
              });
  }else{
   
     console.log("_articuloscargaList", _articuloscargaList)
    if(_articuloscargaList.length > 0){
      console.log("tabla con datos")
      let newTable =  [];
      for (let i = 0; i < _articuloscargaList.length; i++) {
        newTable.push(_articuloscargaList[i]);
      }
      newTable.push({
        "id": rowSelect.id,
        "cantidad":  1,
        "sub_cantidad":  0,
        "subunidad":  0,
        "descuento" : "",
        "error" :  false,
        "item": rowSelect,
      });

      dispatch({
        type:SET_ARTICULOS_CARGAS,
        payload: newTable
        });
    
    }else{
      //tabla vacia

      console.log("tabla vacia");
      dispatch({
        type:SET_ARTICULOS_CARGAS,
        payload: [{
          "id": rowSelect.id,
          "cantidad":  1,
          "sub_cantidad":  0,
          "subunidad":  0,
          "descuento" : "",
          "error" :  false,
          "item": rowSelect,
        }]
        });
    }
   
      
      dispatch({
        type:SET_BACKDROP,
        payload: false
        });
        dispatch({
          type:SET_MODAL_ARTICULOS,
          payload: false
          });
  }
/** fffffffffffffffffffffffffffffff **/

        }else{
          
          dispatch({
            type:SET_ARTICULOS_ENCONTRADOS,
            payload: data.LuProductoVOs
            });
            dispatch({
              type:SET_MODAL_ARTICULOS,
              payload: true
              });
              //SET_ARTICULOS_CARGAS, SET_MODAL_ARTICULOS, SET_ARTICULOS_ENCONTRADOS
        }
        dispatch({
          type:SET_BACKDROP,
          payload: false
          });
      }else{

       dispatch({
        type:SET_BACKDROP,
        payload: false
        });
      }
  /* const controller = new AbortController();
  const signal = controller.signal;
  previousController.current = controller;
  var itemToFind = {
    "producDesccorta": ""
  };
  var endUrl = BASEURL_PRODUCTOS+"/producto/getAllDescriptions";
  fetch(endUrl, {
    signal,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    data: itemToFind
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (myJson) {
      console.log(
        "search term: " + searchTerm + ", results: ",
        myJson.products
      ); */
      // const updatedOptions = myJson.products.map((p) => {
      //   return { title: p.title };
      // });
      //setOptions(data.LuProductoVOs);
      //backdrop(false);
    })
    .catch(err => {
      console.log(err);
      //setOptions([]);
      //backdrop(false);
    });
    //});
},


add_cart_subunidades(rowSelect, _articuloscargaList){

  console.log("_articuloscargaList",_articuloscargaList);
  console.log("rowSelect",rowSelect);
  var filtrado =  filtracionPorID(_articuloscargaList, 'id', parseInt(rowSelect.id)); 
  console.log("filtrado",filtrado);
  if(filtrado.length > 0){
    console.log("Entra en filtrado.length > 0");

  console.log("_articuloscargaList.length", _articuloscargaList.length);
        let newTable = [];
        for (let i = 0; i < _articuloscargaList.length; i++) {
          // recorremos toda la tabla
          console.log("_articuloscargaList[i]",_articuloscargaList[i] );
           if(_articuloscargaList[i].id === rowSelect.id){
            console.log("Articulo en la tabla");
            newTable.push({
              "id": rowSelect.id,
              "cantidad":  _articuloscargaList[i].cantidad + 1,
              "sub_cantidad":  _articuloscargaList[i].sub_cantidad,
              "subunidad":  _articuloscargaList[i].subunidad,
              "descuento" : "",
              "error" :  false,
              "item": rowSelect,
            });
          }else{
            //items que no editara
            console.log("items que no editara")
            newTable.push(_articuloscargaList[i]);
          }
        }
        console.log("newTable", newTable);
        dispatch({
          type:SET_ARTICULOS_CARGAS,
          payload: newTable
          });

          dispatch({
            type:SET_BACKDROP,
            payload: false
            });
            dispatch({
              type:SET_MODAL_ARTICULOS,
              payload: false
              });
  }else{
   /*  console.log("Entra en else filtrado");
    var itemToInsert = {
      "id": rowSelect.id,
      "cantidad":  1,
      "sub_cantidad":  0,
      "subunidad":  0,
      "descuento" : "",
      "error" :  true,//valorSubcantidad >= rowSelect.facConvert ? true : false, // _tableArticulos[i].error, 
      "item": rowSelect,
    };
    console.log("itemToInsert", itemToInsert); */
     console.log("_articuloscargaList", _articuloscargaList)
    if(_articuloscargaList.length > 0){
      console.log("tabla con datos")
      let newTable =  [];
      for (let i = 0; i < _articuloscargaList.length; i++) {
        newTable.push(_articuloscargaList[i]);
      }
      newTable.push({
        "id": rowSelect.id,
        "cantidad":  1,
        "sub_cantidad":  0,
        "subunidad":  0,
        "descuento" : "",
        "error" :  false,
        "item": rowSelect,
      });

      dispatch({
        type:SET_ARTICULOS_CARGAS,
        payload: newTable
        });
      /*let newTable = _articuloscargaList.push({
        "id": rowSelect.id,
        "cantidad":  1,
        "sub_cantidad":  0,
        "subunidad":  0,
        "descuento" : "",
        "error" :  false,
        "item": rowSelect,
      });
      console.log("tabla con datos newTable", newTable)
      dispatch({
        type:SET_ARTICULOS_CARGAS,
        payload: newTable
        }); */
      /* let newTable = [];
      for (let i = 0; i < _articuloscargaList.length; i++) {
        // recorremos toda la tabla
        console.log("_articuloscargaList[i]",_articuloscargaList[i] );
         if(_articuloscargaList[i].id === rowSelect.id){
          console.log("Articulo en la tabla");
          newTable.push({
            "id": rowSelect.id,
            "cantidad":  1,
            "sub_cantidad":  0,
            "subunidad":  0,
            "descuento" : "",
            "error" :  false,
            "item": rowSelect,
          });
        }else{
          //items que no editara
          console.log("items que no editara")
          newTable.push(_articuloscargaList[i]);
        }
      } */
    }else{
      //tabla vacia

      console.log("tabla vacia");
      dispatch({
        type:SET_ARTICULOS_CARGAS,
        payload: [{
          "id": rowSelect.id,
          "cantidad":  1,
          "sub_cantidad":  0,
          "subunidad":  0,
          "descuento" : "",
          "error" :  false,
          "item": rowSelect,
        }]
        });
    }
   
      //valorSubcantidad >= rowSelect.facConvert ? true : false, // _tableArticulos[i].error, 
      dispatch({
        type:SET_BACKDROP,
        payload: false
        });
        dispatch({
          type:SET_MODAL_ARTICULOS,
          payload: false
          });
  }
  /* dispatch({
    type:SET_ARTICULOS_CARGAS,
    payload: _articuloscargaList.push(newValue)
    }); */
},


remove_cart(value, articulos_seleccionados){
  console.log("value",value)
console.log("articulos_seleccionados",articulos_seleccionados);
  let _tableArticulos = articulos_seleccionados;
  let filtrados = [];
  for (let i = 0; i < _tableArticulos.length; i++) {
     if(_tableArticulos[i].id !== value.id){
       filtrados.push(_tableArticulos[i]);
     }

  }

dispatch({
  type: SET_ARTICULOS_CARGAS,
  payload: filtrados
});
  dispatch({
    type:SET_BACKDROP,
    payload: false
    });
  /*   dispatch({
      type:SET_MODAL_ARTICULOS,
      payload: false
      });
   */
},

updateValue(value, row, articulos_seleccionados){
  // console.log("===>updateValue", value);
  // console.log("===>row", row);
   console.log("===>Data",articulos_seleccionados);
  let _tableArticulos = articulos_seleccionados;
  let filtrados = [];

  for (let i = 0; i < _tableArticulos.length; i++) {
    //
     if(_tableArticulos[i].id === row.id){
       // console.log("encuentra item a actualizar");
      filtrados.push({
          "id":_tableArticulos[i].id,
          "cantidad":  value,
          "sub_cantidad":   _tableArticulos[i].sub_cantidad,
          "subunidad":  _tableArticulos[i].subunidad,
          "descuento" : _tableArticulos[i].descuento,
          "error" : _tableArticulos[i].error, 
          "item": _tableArticulos[i].item,
        });
   
    }else{
       // console.log("items que no editara")
      filtrados.push(_tableArticulos[i]);
 }
 } //fin for


dispatch({
  type: SET_ARTICULOS_CARGAS,
  payload: filtrados
});




},


updateValueSubUnidad(value, row, articulos_seleccionados){
  console.log("===>updateValue", value);
 let _tableArticulos = articulos_seleccionados;
 let filtrados = [];
 
//consulta de impuestos
var itemsImpuestos = [];
 for (let i = 0; i < _tableArticulos.length; i++) {
    if(_tableArticulos[i].id === row.id){
      console.log("*****encuentra item a actualizar*****");
     filtrados.push({
         "id":_tableArticulos[i].id,
         "cantidad":  _tableArticulos[i].cantidad,
         "sub_cantidad":  value,
         "subunidad":  _tableArticulos[i].subunidad,
         "descuento" : _tableArticulos[i].descuento,
         "error" : value >= _tableArticulos[i].item.producFactconver1 ? true : false, // _tableArticulos[i].error, 
         "img": _tableArticulos[i].img,
         "item": _tableArticulos[i].item, 
         "impuestos": _tableArticulos[i].impuestos
       });
       
    }else{
       console.log("***items que no editara****")
        filtrados.push(_tableArticulos[i]);
     }

 }
 dispatch({
  type: SET_ARTICULOS_CARGAS,
  payload: filtrados
});

},

resetTableSeleecionados(){
  dispatch({
    type: SET_ARTICULOS_CARGAS,
    payload: []
  });
}
  })