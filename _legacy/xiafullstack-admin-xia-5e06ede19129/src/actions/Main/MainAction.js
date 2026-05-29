import { SET_ALMACENES, SET_BACKDROP,SET_PRODUCTOS, SET_PRODUCTOS_PRECIO,SET_MARCAS, 
  SET_SEGMENTOS, SET_UNIDADES, SET_PRESENTACION, SET_FABRICANTE, SET_PRODUCTOS_CATALOGOS, SET_SUBUNIDADES,
  SET_GPOIMPUESTO, SET_IMPUESTO } from './../Actions';
import { get_all } from "./../../services/almacenes";
import { get_all_productos, get_all_productos_precio, get_all_productos_catalogos,get_all_gpoimpuestos, get_all_impuestos } from "./../../services/productos";
import { get_all_marcas  } from "./../../services/marca";
import { get_all_presentacion } from "./../../services/presentacion";
import { get_all_segmentos } from "./../../services/segmento";
import { get_all_unidades } from "./../../services/unidad";
import { get_all_fabricantes } from "./../../services/fabricante";
import {get_all_subunidades } from "./../../services/subunidades";
import { ordenarJSON } from "./../../Utils/Utils";

  export const  mapStateToProps = ({reducer}) => {
    const {  user, isLogged, darkMode } = reducer;
    return { user, isLogged, darkMode  };
  }
  
 export const mapDispatchToProps = dispatch =>{
  return { 

    get_almacenes(){
      get_all().then(data => {
       
        //payload: data.lsStore
      dispatch({
        type:SET_ALMACENES,
        payload: data.lsStore !== [] ? ordenarJSON(data.lsStore, 'id_store', 'asc') : data.lsStore
        });
        dispatch({
          type:SET_BACKDROP,
          payload: false
          });
      
       })
       .catch(err => console.log(err))
    },
    get_productos(){
      get_all_productos().then(data => {
        console.log(data)
        dispatch({
          type:SET_PRODUCTOS,
          payload: data.LuProductoVOs !== [] ? ordenarJSON(data.LuProductoVOs, 'id', 'desc') : data.LuProductoVOs
          });
          //payload: data.LuProductoVOs
          //data.lsStore !== [] ? ordenarJSON(data.lsStore, 'id_store', 'asc') : data.lsStore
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

    get_productos_2(){
      get_all_productos_catalogos().then(data => {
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
         .catch(err => {
           console.log(err)
           dispatch({
            type:SET_BACKDROP,
            payload: false
            });
          })
    },
    _get_productos_catalogos(){
      get_all_productos_catalogos().then(data => {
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

    _get_productos_precio(){
      get_all_productos_precio().then(data => {
        console.log(data)
        dispatch({
          type:SET_PRODUCTOS_PRECIO,
          payload: ordenarJSON(data.listaPrecioVO, 'idListaPrecio', 'desc')
          });
          //data.lsStore !== [] ? ordenarJSON(data.lsStore, 'id_store', 'asc') : data.lsStore
          // dispatch({
          //   type:SET_BACKDROP,
          //   payload: false
          //   });
        
         })
         .catch(err => {
           console.log(err)
          //  dispatch({
          //   type:SET_BACKDROP,
          //   payload: false
          //   });
          })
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

    })
    .catch(err => {
    
      // dispatch({
      //   type:SET_BACKDROP,
      //   payload: false
      //   });
    })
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

  })
  .catch(err => {
  
    dispatch({
      type:SET_BACKDROP,
      payload: false
      });
  })
}
     }  
  };

    // function limpiaArray(list){
  //   var newList = [];
  //   //console.log("entra buscar elemento");
  //   for(var i = 0; i < list.length; i++) {
  //       console.log(list[i])
  //       //const itemToInsert ={
  //         //id:list[i].id,
  //         //descripcion:list[i].title, 
  //         //list[i].cantidad= list[i].cantidad + 1;
  //         //precio:list[i].precio, 
  //         //list[i] =((list[i].cantidad + 1) * list[i].precio);
  //       //}
  //         newList = newList.concat(list[i]);
  //   }
  //   return newList;
  //  }