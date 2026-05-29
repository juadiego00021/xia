import { _toPDF, _toXLS } from '../../../services/almacenes';
import {HANDLE_CHANGE_GPOIMPUESTO,SET_BACKDROP, SET_GPOIMPUESTO_SELECT, BUSQUEDA_GPOIMPUESTO, SET_SNACKBAR, SET_GPOIMPUESTO} from '../../Actions';

import { save_gpoimpuesto, get_all_gpoimpuestos, _delete_gpoimpuesto, get_Stock_by_ID } from "../../../services/productos";
import { ordenarJSON} from '../../../Utils/Utils';


  export const  mapStateToProps = ({reducer}) => {
    
    const {  productos, gpoimpuestos_selected,user, isLogged, isOpenGpoImpuesto,gpoimpuestos_busqueda, gpoimpuestos } = reducer;
    return { productos, gpoimpuestos_selected,user, isLogged, isOpenGpoImpuesto,gpoimpuestos_busqueda,gpoimpuestos  };
  }
  
 export const mapDispatchToProps = dispatch =>{
  return { 
          handleChange_gpoimpuesto(value){
              dispatch({
                  type: HANDLE_CHANGE_GPOIMPUESTO,
                  payload: value
              })
          },
          set_gpoimpuesto(value){
            console.log("set_gpoimpuesto", value);
                dispatch({
                    type: SET_GPOIMPUESTO_SELECT,
                    payload: value
                })
            },
            _busqueda(value, list){
              // dispatch({
              //   type:BUSQUEDA_IMPUESTO,
              //   payload: getFilteredByKey(list, "producDescripcion", value)
              // });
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
                    "nombreGpo":values.nombreGpo,
	                  "descripcion":values.descripcion
                  });    
              
               
               save_gpoimpuesto(itemToInsert).then(data => {  


                    console.log(data);

                    if(data.tipo === "success"){
                      console.log(data.value);
                    }else{  
                      console.log("algo paso");
                    }

                    dispatch({
                      type: HANDLE_CHANGE_GPOIMPUESTO,
                      payload: false
                  })
                      
                      dispatch({
                          type:SET_BACKDROP,
                          payload: true
                      });
                    
                      get_all_gpoimpuestos().then(data => {
                         console.log(data)
                         dispatch({
                          type: SET_GPOIMPUESTO,
                          payload: data.value.impuestoGpoVOs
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
                                
                                _delete_gpoimpuesto(itemToInsert).then(data => {  
                                console.log(data);
                                dispatch({
                                    type: HANDLE_CHANGE_GPOIMPUESTO,
                                    payload: false
                                })
                              dispatch({
                                  type:SET_BACKDROP,
                                  payload: true
                              });
        
                              get_all_gpoimpuestos().then(data => {
                                console.log(data)
                                dispatch({
                                  type:SET_GPOIMPUESTO,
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
                                      type: HANDLE_CHANGE_GPOIMPUESTO,
                                      payload: false
                                  })
        }, 
        
        _update(values, user){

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
                   "id": values.id,
                   "nombreGpo":values.nombreGpo,
                   "descripcion":values.descripcion
                 });    
             
              
              save_gpoimpuesto(itemToInsert).then(data => {  


                   console.log(data);

                   if(data.tipo === "success"){
                     console.log(data.value);
                   }else{  
                     console.log("algo paso");
                   }

                   dispatch({
                     type: HANDLE_CHANGE_GPOIMPUESTO,
                     payload: false
                 })
                     
                     dispatch({
                         type:SET_BACKDROP,
                         payload: true
                     });
                   
                     get_all_gpoimpuestos().then(data => {
                        console.log(data)
                        dispatch({
                         type: SET_GPOIMPUESTO,
                         payload: data.value.impuestoGpoVOs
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