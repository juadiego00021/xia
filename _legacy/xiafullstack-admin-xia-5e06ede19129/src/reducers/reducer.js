import { SET_THEME,SIGN_IN,LOGOUT,SET_ERROR_LOGIN, OPEN_ALERT,HANDLE_CHANGE_ALMACENES,
   SET_ALMACEN, SET_ALMACENES, SET_BACKDROP,SET_SNACKBAR, BUSQUEDA_ALMACEN,
    REDIRECT, SET_PRODUCTOS,SET_SEGMENTOS,SET_MARCAS,SET_PRESENTACION,SET_UNIDADES,SET_SUBUNIDADES,
     SET_FABRICANTE, HANDLE_CHANGE_PRODUCTOS, SET_PRODUCTO_SELECT, BUSQUEDA_PRODUCTO,
     HANDLE_CHANGE_MARCAS, SET_MARCA_SELECT, BUSQUEDA_MARCAS,
     BUSQUEDA_PRESENTACION, SET_PRESENTACION_SELECT, HANDLE_CHANGE_PRESENTACION,
     HANDLE_CHANGE_UNIDADES, SET_UNIDADES_SELECT, BUSQUEDA_UNIDADES,
     HANDLE_CHANGE_SUBUNIDADES, SET_SUBUNIDADES_SELECT, BUSQUEDA_SUBUNIDADES,
     HANDLE_CHANGE_FABRICANTE,SET_FABRICANTE_SELECT,BUSQUEDA_FABRICANTE,           
      HANDLE_CHANGE_SEGMENTOS, SET_SEGMENTOS_SELECT, BUSQUEDA_SEGMENTOS,
      SET_PRODUCTOS_PRECIO,HANDLE_CHANGE_PRODUCTOS_PRECIO,SET_PRODUCTO_PRECIO_SELECT,BUSQUEDA_PRODUCTO_PRECIO,SET_MPROD_OPEN, SET_IMGS_BUSQUEDA_PROD,SET_MVERIMAGENES_OPEN,
      BUSQUEDA_ENTRADA, SET_ENTRADAS,SET_ENTRADA,HANDLE_CHANGE_ENTRADAS,BUSQUEDA_SALIDA,SET_SALIDA,SET_SALIDAS,HANDLE_CHANGE_SALIDAS,salidas_busqueda, SET_PRODUCTOS_CATALOGOS,
      SET_STOCK, SET_ALM_MOVS, SET_USUARIO_SELECT, SET_USUARIO_ALMACENES, SET_USUARIOS,
      SET_IMPUESTO, HANDLE_CHANGE_IMPUESTO, SET_IMPUESTO_SELECT, BUSQUEDA_IMPUESTO,
      SET_GPOIMPUESTO, HANDLE_CHANGE_GPOIMPUESTO, SET_GPOIMPUESTO_SELECT, BUSQUEDA_GPOIMPUESTO, SET_GPOIMPUESTO_PRODUCTO,
      SET_ARTICULOS_CARGAS, SET_MODAL_ARTICULOS, SET_ARTICULOS_ENCONTRADOS
  } from '../actions/Actions';
import {initialStore} from "./../store/store";

function reducer(state = initialStore, action){
    switch (action.type) {
      case REDIRECT:
        return { ...state,redirectTo: action.payload }
      case SET_THEME:
        return {
          ...state,
          darkMode: action.payload
        }
      case SIGN_IN: 
          return{
            ...state,
            user: action.payload,
            isLogged: true,
        }
      case LOGOUT: 
        return{
          ...state,
          user: [],
          isLogged: false
        }
      case  SET_ERROR_LOGIN:
        return{
          ...state,
          errorlogin:  action.payload,
          }
      
      case HANDLE_CHANGE_ALMACENES:
            return{
               ...state,
               isOpenMAlmacenes: action.payload,
           }
      case SET_ALMACENES:
            //console.log(action.payload.toString())
            return{
               ...state,
               almacenes: action.payload,
               almacenes_busqueda: action.payload,
           }
      case SET_ALMACEN:
            return{
               ...state,
               almacen_selected: action.payload,
           }
           
      case BUSQUEDA_ALMACEN:
            return {
              ...state,
              almacenes_busqueda: action.payload
            }
      case SET_STOCK:
        return{
         ...state,
         almacen_stock: action.payload,
        } 
      case SET_ALM_MOVS:
          return{
           ...state,
           alm_movimientos: action.payload,
       }          
      case SET_PRODUCTOS:
              return{
                 ...state,
                 productos: action.payload,
                 productos_busqueda: action.payload,
             }
            
      case SET_BACKDROP:
           return{
            ...state,
            backdrop:  action.payload,
            }
      case SET_SNACKBAR:
              return{
               ...state,
               snack:  action.payload,
               }      
               
      case SET_SEGMENTOS:
                return{
                 ...state,
                 segmentos:  action.payload,
                 segmentos_busqueda:  action.payload,
                 } 

      case SET_MARCAS:
                  return{
                   ...state,
                   marcas:  action.payload,
                   marcas_busqueda:  action.payload,
                   } 

      case SET_PRESENTACION:
                    return{
                     ...state,
                     presentacion:  action.payload,
                     presentacion_busqueda:  action.payload,
                     } 
      case SET_UNIDADES:
                      return{
                       ...state,
                       unidades:  action.payload,
                       unidades_busqueda:  action.payload,
                       } 
      case SET_SUBUNIDADES:
                        return{
                         ...state,
                         subunidades:  action.payload,
                         subunidades_busqueda:  action.payload,
                         } 
      case SET_FABRICANTE:
                        return{
                         ...state,
                         fabricantes:  action.payload,
                         fabricantes_busqueda:  action.payload,
                         } 
      
      case HANDLE_CHANGE_PRODUCTOS:
        return{
          ...state,
          isOpenMProductos: action.payload,
      }     
      case SET_PRODUCTO_SELECT:
        return{
           ...state,
           producto_selected: action.payload,
       }

       case BUSQUEDA_PRODUCTO:
            return {
              ...state,
              productos_busqueda: action.payload
            }
     
      case HANDLE_CHANGE_MARCAS:
            return{
                ...state,
                isOpenMMarcas: action.payload,
            }     
      case SET_MARCA_SELECT:
              return{
                 ...state,
                 marca_selected: action.payload,
             }
      
      case BUSQUEDA_MARCAS:
              return {
                ...state,
                marcas_busqueda: action.payload
              }
      
      case HANDLE_CHANGE_PRESENTACION:
                return{
                    ...state,
                    isOpenMPresentacion: action.payload,
                }     
      case SET_PRESENTACION_SELECT:
                  return{
                     ...state,
                     presentacion_selected: action.payload,
                 }
          
      case BUSQUEDA_PRESENTACION:
                  return {
                    ...state,
                    presentacion_busqueda: action.payload
                  }
      
      case HANDLE_CHANGE_UNIDADES:
                return{
                    ...state,
                    isOpenMUnidades: action.payload,
                } 
                case SET_UNIDADES_SELECT:
                  return{
                     ...state,
                     unidades_selected: action.payload,
                 }
                 case BUSQUEDA_UNIDADES:
                  return {
                    ...state,
                    unidades_busqueda: action.payload
                  }
      case HANDLE_CHANGE_SUBUNIDADES:
                  return{
                      ...state,
                      isOpenMSubUnidades: action.payload,
                  }        
                  case SET_SUBUNIDADES_SELECT:
                    return{
                       ...state,
                       subunidades_selected: action.payload,
                   }
                   case BUSQUEDA_SUBUNIDADES:
                    return {
                      ...state,
                      subunidades_busqueda: action.payload
                    }
      
      
      case HANDLE_CHANGE_FABRICANTE:
                return{
                    ...state,
                    isOpenMFabricante: action.payload,
                }     
      case SET_FABRICANTE_SELECT:
                  return{
                     ...state,
                     fabricante_selected: action.payload,
                 }
          
      case BUSQUEDA_FABRICANTE:
                  return {
                    ...state,
                    fabricantes_busqueda: action.payload
                  }       
      
      case HANDLE_CHANGE_SEGMENTOS:
                return{
                    ...state,
                    isOpenMSegmento: action.payload,
                }     
      case SET_SEGMENTOS_SELECT:
                  return{
                     ...state,
                     segmento_selected: action.payload,
                 }
        
      case BUSQUEDA_SEGMENTOS:
                  return {
                    ...state,
                    segmentos_busqueda: action.payload
                  }
                         
      case SET_PRODUCTOS_PRECIO:
        return{
                             ...state,
                             productos_precio:  action.payload,
                             productos_precio_busqueda:  action.payload,
        } 
      case HANDLE_CHANGE_PRODUCTOS_PRECIO:
                    return{
                        ...state,
                        isOpenPrecios: action.payload,
                    }     
      case SET_PRODUCTO_PRECIO_SELECT:
                      return{
                         ...state,
                         productos_precio_selected: action.payload,
                     }
              
      case BUSQUEDA_PRODUCTO_PRECIO:
                      return {
                        ...state,
                        productos_precio_busqueda: action.payload
                      }
      case SET_PRODUCTOS_CATALOGOS:
           return{
            ...state,
            productos_catalogos: action.payload,
          }                 
      case SET_MPROD_OPEN:
       return {
          ...state,
          isOpenMPIMages: action.payload
      }
      case SET_IMGS_BUSQUEDA_PROD:
        return {
           ...state,
           images_busqueda: action.payload
       }
       case SET_MVERIMAGENES_OPEN:
       return {
          ...state,
          isOpenMImagenes: action.payload
      }
      
    case HANDLE_CHANGE_ENTRADAS:
        return{
           ...state,
           isOpenMEntradas: action.payload,
       }
  case SET_ENTRADAS:
        return{
           ...state,
           entradas: action.payload,
           entradas_busqueda: action.payload,
       }
  case SET_ENTRADA:
        return{
           ...state,
           entrada_selected: action.payload,
       }
       
  case BUSQUEDA_ENTRADA:
        return {
          ...state,
          entradas_busqueda: action.payload
        }
  case HANDLE_CHANGE_SALIDAS:
          return{
             ...state,
             isOpenMSalidas: action.payload,
         }
  case SET_SALIDAS:
          return{
             ...state,
             salidas: action.payload,
             salidas_busqueda: action.payload,
         }
    case SET_SALIDA:
          return{
             ...state,
             salida_selected: action.payload,
         }
         
    case salidas_busqueda:
          return {
            ...state,
            salidas_busquedas: action.payload
          }
    case SET_USUARIO_SELECT:
            return{
               ...state,
               usuario_selected: action.payload,
           }
    case SET_USUARIO_ALMACENES:
            return{
               ...state,
               usuario_almacenes: action.payload,
           }
    case SET_USUARIOS:
      return{
        ...state,
        usuarios: action.payload,
    } 

    case SET_IMPUESTO:
      return{
                           ...state,
                           impuestos:  action.payload,
                           impuestos_busqueda:  action.payload,
      } 
    case HANDLE_CHANGE_IMPUESTO:
                  return{
                      ...state,
                      isOpenImpuesto: action.payload,
                  }     
    case SET_IMPUESTO_SELECT:
                    return{
                       ...state,
                       impuestos_selected: action.payload,
                   }
            
    case BUSQUEDA_IMPUESTO:
                    return {
                      ...state,
                      impuestos_busqueda: action.payload
                    }

                    case SET_GPOIMPUESTO:
                      return{
                                           ...state,
                                           gpoimpuestos:  action.payload,
                                           gpoimpuestos_busqueda:  action.payload,
                      } 
                    case HANDLE_CHANGE_GPOIMPUESTO:
                                  return{
                                      ...state,
                                      isOpenGpoImpuesto: action.payload,
                                  }     
                    case SET_GPOIMPUESTO_SELECT:
                                    return{
                                       ...state,
                                       gpoimpuestos_selected: action.payload,
                                   }
                            
                    case BUSQUEDA_GPOIMPUESTO:
                                    return {
                                      ...state,
                                      gpoimpuestos_busqueda: action.payload
                                    }
                    case SET_GPOIMPUESTO_PRODUCTO:
                      return {
                        ...state,
                        gpoImpuestoProducto: action.payload
                      }                

                      case SET_ARTICULOS_CARGAS:
                        return {
                          ...state,
                          articuloscargaList: action.payload
                        } 
                         
                        case SET_MODAL_ARTICULOS:
                        return {
                          ...state,
                          isOpenModalArtCargas: action.payload
                        } 
                        
                        case SET_ARTICULOS_ENCONTRADOS:
                        return {
                          ...state,
                          articulosEncontradosList: action.payload
                        } 

        default:
          return state
      }
    

    // if(action.type === SET_ERROR_LOGIN){
    //   return{
    //     ...state,
    //     errorlogin:  action.payload,
    //     }
    // }
    // if(action.type === SET_ALMACENES){
    //   console.log(action.payload)
    //   return{
    //     ...state,
    //     almacenes: action.payload,
    //     }
    // }
    return state;
  }
  


 



  export default reducer;