import {HANDLE_CHANGE_MARCAS, SET_MARCAS, SET_SNACKBAR, SET_BACKDROP} from '../../Actions';

import { save, get_all_marcas, _delete } from "../../../services/marca";

export const mapStateToProps = ({reducer}) => {
   console.log(reducer);
    return { 
           marca_selected: reducer.marca_selected,
           marcas: reducer.marcas,
           user: reducer.user,
        }
  }
  
 export const mapDispatchToProps = dispatch =>({

  handleChange_marcas(value){
    dispatch({
        type: HANDLE_CHANGE_MARCAS,
        payload: value
    })
},
  register(values, user){

        var itemToInsert = JSON.stringify( {
          "promarCodigo": values.codigo.toUpperCase(),
          "promarDescripcion": values.descripcion.toUpperCase(),
          "sControl": 2021,
          "sUsuario": user.sysusrNombre.toUpperCase()
        });    
        
       
       save(itemToInsert).then(data => {  
            console.log(data);
                dispatch({
                    type: HANDLE_CHANGE_MARCAS,
                    payload: false
                })
              dispatch({
                  type:SET_BACKDROP,
                  payload: true
              });
            
              // get_all_marcas().then(data => {
              //   console.log(data)
              //   dispatch({
              //     type:SET_MARCAS,
              //     payload: data.LuProductoVOs
              //     });
              //     dispatch({
              //       type:SET_BACKDROP,
              //       payload: false
              //       });
                
              //    })
              //    .catch(err => console.log(err))
            
                 get_all_marcas().then(data => {
                  console.log(data)
                  dispatch({
                    type:SET_MARCAS,
                    payload: data.LuMarcaVOs
                    });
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
    var itemToInsert = JSON.stringify( {
          "id": value.id
      });    
      
    _delete(itemToInsert).then(data => {  
      console.log(data);
      dispatch({
          type: HANDLE_CHANGE_MARCAS,
          payload: false
      })
    dispatch({
        type:SET_BACKDROP,
        payload: true
    });

    get_all_marcas().then(data => {
      console.log(data)
      dispatch({
        type:SET_MARCAS,
        payload: data.LuMarcaVOs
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
}, 

_update(values, user){

      
  console.log(values)

  var itemToInsert = JSON.stringify( 
  {
    "id":values.item.id,
    "promarCodigo": values.codigo.toUpperCase(),
    "promarDescripcion": values.descripcion.toUpperCase(),
    "sControl": 2021,
    "sUsuario": user.sysusrNombre.toUpperCase()
  });    

 
 save(itemToInsert).then(data => {  
        console.log(data);
        dispatch({
            type: HANDLE_CHANGE_MARCAS,
            payload: false
        })
      dispatch({
          type:SET_BACKDROP,
          payload: true
      });

      get_all_marcas().then(data => {
        console.log(data)
        dispatch({
          type:SET_MARCAS,
          payload: data.LuMarcaVOs
          });
          dispatch({
            type:SET_BACKDROP,
            payload: false
            });
        
        })
        .catch(err => console.log(err))


      // get_all_productos().then(data => {
      //         dispatch({
      //           type:SET_PRODUCTOS,
      //           payload: data.LuProductoVOs
      //           });

      //       dispatch({
      //         type: HANDLE_CHANGE_PRODUCTOS,
      //         payload: false
      //     })

        

      // })
      // .catch(err => {
      //   console.log(err)
      //   dispatch({
      //       type: HANDLE_CHANGE_PRODUCTOS,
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
},
   


  })