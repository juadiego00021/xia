import { get_alm_by_user } from '../../../services/usuarios';
import {HANDLE_CHANGE_PRODUCTOS,SET_BACKDROP, SET_PRODUCTO_SELECT, SET_USUARIO_ALMACENES,BUSQUEDA_ALMACEN, BUSQUEDA_PRODUCTO, SET_ALMACENES, SET_USUARIO_SELECT, SET_SNACKBAR} from '../../Actions';


  export const  mapStateToProps = ({reducer}) => {
    const {  user, isLogged, isOpenMProductos,productos_busqueda, productos, usuarios,almacenes } = reducer;
    return { user, isLogged, isOpenMProductos,productos_busqueda,productos, usuarios, almacenes  };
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
        /*     _busqueda(value, list){
              dispatch({
                type:BUSQUEDA_PRODUCTO,
                payload: getFilteredByKey(list, "producDescripcion", value)
              });
            },


          get_almacenes(){
            get_all().then(data => {
              
            dispatch({
              type:SET_ALMACENES,
              payload: data.lsStore
              });
              dispatch({
                type:SET_BACKDROP,
                payload: false
                });
            
             })
             .catch(err => console.log(err))
          }, */

          backdrop(value){
            dispatch({
              type:SET_BACKDROP,
              payload: value
              });
          },

          set_usuario(value){
            dispatch({
                type: SET_USUARIO_SELECT,
                payload: value
            })
        },

        // consulta_alm_usuarios( usuario_selected ){
        //   get_alm_by_user(usuario_selected.id).then(data => {
        //   //console.log("data", data)
        //     if(data.tipo === "success"){
        //       //console.log(data.value.XiaUserVO)
        //       dispatch({
        //         type:SET_BACKDROP,
        //         payload: false
        //       })
        //       dispatch({
        //         type:SET_USUARIO_ALMACENES,
        //         payload: data.value.lisUserAlmacenVO
        //       })
              
            
        //       }else{
        //         dispatch({
        //           type:SET_BACKDROP,
        //           payload: false
        //         })
              
        //        dispatch({ 
        //             type: SET_SNACKBAR,
        //             payload:{open:true,text:data.value.message,severity: "error"}
        //         });
              
        //       }
          
            
        //      })
        //      .catch(err => {
        //        console.log(err)
        //        dispatch({
        //         type:SET_BACKDROP,
        //         payload: false
        //       })

        //           dispatch({
        //             type: SET_SNACKBAR,
        //             payload:{open:true,text:"Error al buscar usuarios",severity: "error"}
        //         });
                  
        //       })
        // },
  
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