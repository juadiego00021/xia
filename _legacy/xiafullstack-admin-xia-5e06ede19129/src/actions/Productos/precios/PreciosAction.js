import { _toPDF, _toXLS } from '../../../services/almacenes';
import {HANDLE_CHANGE_PRODUCTOS_PRECIO,SET_SNACKBAR,SET_BACKDROP, SET_PRODUCTO_PRECIO_SELECT, BUSQUEDA_PRODUCTO_PRECIO, SET_PRODUCTOS_PRECIO} from '../../Actions';
import { get_all_productos, get_all_productos_precio, get_all_productos_catalogos,
  get_all_gpoimpuestos, get_all_impuestos, get_all_productos_pagination, get_precios_by_ID, get_all_productos_precio_by_desc,
} from "./../../../services/productos";
import { ordenarJSON } from "./../../../Utils/Utils";
  export const  mapStateToProps = ({reducer}) => {
    const {  user, isLogged, isOpenPrecios,productos_precio_busqueda, productos_precio } = reducer;
    return { user, isLogged, isOpenPrecios,productos_precio_busqueda,productos_precio  };
  }
  
 export const mapDispatchToProps = dispatch =>{
  return { 
          handleChange_precios(value){
              dispatch({
                  type: HANDLE_CHANGE_PRODUCTOS_PRECIO,
                  payload: value
              })
          },
        //   set_precio_add(value){
        //     dispatch({
        //         type: SET_PRODUCTO_PRECIO_SELECT,
        //         payload: value
        //     })
        // },

        set_precio_add(value){
          console.log(value);
          dispatch({
            type: SET_PRODUCTO_PRECIO_SELECT,
            payload: []
        })
          //get_precios_by_ID(value.id);
          get_precios_by_ID(value.id).then(data => {  
            console.log("data.listaPrecioVO", data);
            if(data.tipo === 'failure'){
                dispatch({
                  type: SET_PRODUCTO_PRECIO_SELECT,
                  payload: value
              })
                dispatch({
                  type: HANDLE_CHANGE_PRODUCTOS_PRECIO,
                  payload: true
              })

              dispatch({
                type:SET_BACKDROP,
                payload: false
                });
            }else{
              dispatch({
                type:SET_BACKDROP,
                payload: false
                });
                dispatch({
                  type: SET_SNACKBAR,
                  payload:{open:true,text:'Producto Con Precio, Solo se puede Agregar Un Precio.',severity:'error'}
              });
            }
           
            

             
          }).catch(err => {
          console.log(err)
          dispatch({
            type:SET_BACKDROP,
            payload: false
            });
        })
          },

          set_precios(value){
            console.log(value);
            dispatch({
              type: SET_PRODUCTO_PRECIO_SELECT,
              payload: []
          })
            //get_precios_by_ID(value.id);
            get_precios_by_ID(value.id).then(data => {  
              console.log("data.listaPrecioVO", data);
              if(data.tipo !== 'failure'){
                  dispatch({
                    type: SET_PRODUCTO_PRECIO_SELECT,
                    payload: data.value.listaPrecioVO
                })
                  dispatch({
                    type: HANDLE_CHANGE_PRODUCTOS_PRECIO,
                    payload: true
                })

                dispatch({
                  type:SET_BACKDROP,
                  payload: false
                  });
              }else{
                dispatch({
                  type:SET_BACKDROP,
                  payload: false
                  });
                  dispatch({
                    type: SET_SNACKBAR,
                    payload:{open:true,text:'Producto Sin Precio, Favor de Agregar',severity:'error'}
                });
              }
             
              

               
            }).catch(err => {
            console.log(err)
            dispatch({
              type:SET_BACKDROP,
              payload: false
              });
          })
            },
            _busqueda: async (value) =>{
              console.log(value);
              console.log(value.length);
              if(value.length > 2){

              var itemToFind = {
                "producDesccorta":value.toUpperCase()
              };
              
              get_all_productos_precio_by_desc(itemToFind).then(async data => { 
                console.log("data", data);
                dispatch({
                     type:SET_PRODUCTOS_PRECIO,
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
                       type:SET_PRODUCTOS_PRECIO,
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



                //var itemsFilter =[];

              //   const itemsFilter = await filterItemsTeams(data.listaPrecioVO).then(data => {
              //     console.log("itemsFilter termino")
              // });
              //   console.log("itemsFilter2", itemsFilter);
                //  const itemsFilter = await data.listaPrecioVO.forEach(element => {
                //        console.log  (element.luProductoVO);
                //       return element.luProductoVO;
                //      }).then(
                //       console.log("termina", itemsFilter)

                //       )
                    //  var itemsFilter = data.listaPrecioVO.forEach(element => {
                    //    console.log  (element.luProductoVO);
                    //   return element.luProductoVO;
                    //  });
                    //  var itemsFilter = data.listaPrecioVO.filter(function(e) {
                    //   console.log(e.luProductoVO);
                    //   return e.luProductoVO;
                    // });
                    // var itemsFilter = [];
                    // for (let e of data.listaPrecioVO) {
                    //   return e.luProductoVO;
                    // }

                     //console.log("itemsFilter",itemsFilter);
                    //  dispatch({
                    //   type:SET_PRODUCTOS_PRECIO,
                    //   payload: itemsFilter
                    //   });
                      // dispatch({
                      // type:SET_PRODUCTOS_PRECIO,
                      // payload: itemsFilter
                      // });
                      // dispatch({
                      //   type:SET_BACKDROP,
                      //   payload: false
                      //   });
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
                  type:SET_PRODUCTOS_PRECIO,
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

            _get_productos_precio(){
              //get_all_productos_precio().then(data => {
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
                  //data.lsStore !== [] ? ordenarJSON(data.lsStore, 'id_store', 'asc') : data.lsStore
                  // dispatch({
                  //   type:SET_BACKDROP,
                  //   payload: false
                  //   });
                   dispatch({
                    type:SET_BACKDROP,
                    payload: false
                    });
                 })
                 .catch(err => {
                   console.log(err)

              //      var data = [{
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
          }
  
     }  
  };

  function getFilteredByKey(array, key, value) {
    //console.log("array==>" ,array)
    return array.filter(function(e) {
      //return e[key] == value;
      //console.log(e.luProductoVO[key] + " -"+value )
      return e.luProductoVO[key].toLowerCase().indexOf(value.toLowerCase()) !== -1;
    });
  }

  const filterItems = (arr, query) => {
    return arr.filter(el => el.toLowerCase().indexOf(query.toLowerCase()) !== -1)
  }


   const filterItemsTeams = (arr) => {
            return arr.forEach(element => {
              console.log  (element.luProductoVO);
             return element.luProductoVO;
            });
   } 