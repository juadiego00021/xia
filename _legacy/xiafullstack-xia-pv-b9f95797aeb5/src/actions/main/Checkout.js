import 
{ 
  SET_SNACKBAR, SET_BACKDROP,SET_RESUME, SET_CART, SET_DATOS_TICKET,
  SET_REIMPRIMIR
} from '../ActionMain';
//import {HANDLE_CHANGE_ENTRADAS, SET_ENTRADAS, SET_SNACKBAR, SET_BACKDROP, SET_STOCK, SET_ALM_MOVS} from '../Actions';
import { save_carga } from "../../services/main";
import { _today } from "../../Utils/Fecha";
import { get_all } from "../../services/main";
import { SET_PRODUCTOS } from '../ActionMain';
// import { _today } from "../../Utils/Fecha";


export const mapStateToProps = ({MainReducer}) => {
   //console.log(reducer);
   const { resumen_orden, articulos_seleccionados, user, clientes_selecionado, datos_ticket, reimprime } = MainReducer;
    return { resumen_orden, articulos_seleccionados, user, clientes_selecionado, datos_ticket, reimprime
        //    entrada_selected: reducer.entrada_selected,
        //    productos: reducer.productos,
        //    unidades: reducer.unidades,
        //    almacenes: reducer.almacenes,
        //    almacen_selected: reducer.almacen_selected,
        //    user: reducer.user,
        //    productos_catalogos: reducer.productos_catalogos
    }
  }
  
 export const mapDispatchToProps = dispatch =>({

  backdrop(value){
    dispatch({
      type:SET_BACKDROP,
      payload: value
      });
  },

  resetValue(){
    dispatch({
      type: SET_CART,
      payload: []
    });
  
    dispatch({
      type: SET_RESUME,
      payload: { subtotal: 0,descuento: 0,impuesto:0, total:0}
  });
  },


/*   checkout(articulos_seleccionados, resumen_orden, user, clientes_selecionado, almorigen, almdestino){
    //values, table, user, almacen, tipos
    console.log("articulos_seleccionados==>",articulos_seleccionados);
    console.log("user ==>",user);
    console.log("almorigen ==>",almorigen);
    console.log("almdestino ==>",almdestino);
  let tableToInsert = [];
  //"idAlm": tipo ?parseInt(values.almdestino): parseInt(almacen.id_store),// parseInt(almacen.id_store),
  for (let i = 0; i<articulos_seleccionados.length; i++) {
    //console.log("cantidad",table[i].cantidad) 
    //console.log("cantidad2",table[i].cantidad2)
    var sub_cantidad = articulos_seleccionados[i].item[0].facConvert > 0 &&  articulos_seleccionados[i].sub_cantidad.length !== 0 ?  articulos_seleccionados[i].sub_cantidad / articulos_seleccionados[i].item[0].facConvert : 0;
    //var cantidad1 = table[i].cantidad.length !== 0 ? parseInt(table[i].cantidad) <10 ? "0".concat(table[i].cantidad): table[i].cantidad.toString() : "0";
    var cantidad = articulos_seleccionados[i].cantidad.length !== 0 ? articulos_seleccionados[i].cantidad.toString() : 0;
    console.log("cantidad",cantidad) 
    console.log("sub_cantidad",sub_cantidad)
    //parseInt(56),
    tableToInsert.push({
                  "idAlm": parseInt(almdestino), 
                  "idProd":articulos_seleccionados[i].idProd,
                  "codigoSku":articulos_seleccionados[i].item[0].codigoSku,
                  "cantidad":parseFloat(cantidad)+parseFloat(sub_cantidad), 
                });
        
    }
//"cantidad":cantidad2.toString().concat(".", cantidad1), 
                  //"almOrigen": parseInt(almorigen),//parseInt(user.almacen),
                  //"almDestino":parseInt(almdestino),//parseInt(56),
     var itemToInsert = JSON.stringify({
                "almCargaVO":{
                  "almOrigen": parseInt(almorigen),
                  "almDestino":parseInt(almdestino),
                  "fechaCarga":_today(),
                  "statusCarga": "OK",
                  "notas":"Movimiento desde el PV"+almorigen,
                  "user": user.sysusrNombre.toUpperCase(),
                  "tipoCarga":"PEDIDO",
                  "codigo":"PEDIDO",
                },
              "almCargaProds":tableToInsert
            });    

              //  dispatch({
              //       type:SET_BACKDROP,
              //       payload: false
              //     })
           console.log(itemToInsert);
         save_carga(itemToInsert).then(data => {  
                  console.log(data);

                  if(data.tipo === "success"){

                    
                    dispatch({
                      type:SET_BACKDROP,
                      payload: false
                    })
                    //registro existoso
                    dispatch({
                      type: SET_SNACKBAR,
                      payload:{open:true,text:'Carga Guardada Correctamente.',severity:'success'}
                    })
                     
          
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
              console.log(err)
              dispatch({
                type:SET_BACKDROP,
                payload: false
              })
                      dispatch({
                        type: SET_SNACKBAR,
                        payload:{open:true,text:'Error al Guardar.',severity:'error'}
                    });
              }) 
    
   }, */

   backdrop(value){
    dispatch({
      type:SET_BACKDROP,
      payload: value
      });
  },

  alertas(value, tipo){
    dispatch({
      type: SET_SNACKBAR,
      payload:{open:true,text:value,severity: tipo}
  });
  },

  setDatosTicket(pedidoid, idAlmacen,descriptionAlm, location, cantidad){
    dispatch({
      type: SET_DATOS_TICKET,
      payload:{ pedidoid: pedidoid,alm_id: idAlmacen,alm_txt:descriptionAlm,alm_loc:location, cantidad: cantidad, }
  });
  },
  



  })