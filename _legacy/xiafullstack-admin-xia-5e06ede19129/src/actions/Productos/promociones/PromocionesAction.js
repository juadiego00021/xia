import { get_all_usrs } from '../../../services/usuarios';
import {HANDLE_CHANGE_PRODUCTOS,SET_BACKDROP, SET_PRODUCTO_SELECT, BUSQUEDA_ALMACEN, BUSQUEDA_PRODUCTO, SET_MPROD_OPEN, 
  SET_IMGS_BUSQUEDA_PROD, SET_MVERIMAGENES_OPEN, SET_SNACKBAR, SET_USUARIOS} from '../../Actions';


  export const  mapStateToProps = ({reducer}) => {
    const {  user, isLogged, isOpenMProductos,productos_busqueda, productos, producto_selected,
      isOpenMPIMages,isOpenMImagenes,productos_catalogos, promocionesList } = reducer;
    return { user, isLogged, isOpenMProductos,productos_busqueda,productos, producto_selected,
      isOpenMPIMages,isOpenMImagenes,productos_catalogos, promocionesList };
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
     /*      handleChange_productos(value){
              dispatch({
                  type: HANDLE_CHANGE_PRODUCTOS,
                  payload: value
              })
          }, */
        /*   set_producto(value){
                dispatch({
                    type: SET_PRODUCTO_SELECT,
                    payload: value
                })
            },
            _busqueda(value, list){
              dispatch({
                type:BUSQUEDA_PRODUCTO,
                payload: getFilteredByKey(list, "producDescripcion", value)
              });
            }, */

            consultausuarios(){
              get_all_usrs().then(data => {
              //console.log("data", data)
                if(data.tipo === "success"){
                  //console.log(data.value.XiaUserVO)
                  dispatch({
                    type:SET_BACKDROP,
                    payload: false
                  })
                  dispatch({
                    type:SET_USUARIOS,
                    payload: data.value.XiaUserVO
                  })
                  
                
                  }else{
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
                        payload:{open:true,text:"Error al buscar usuarios",severity: "error"}
                    });
                      
                  })
            },
   /*        guardar_img(file,data){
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
           }, */

           backdrop(value){
            dispatch({
              type:SET_BACKDROP,
              payload: value
              });
          },
         
  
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