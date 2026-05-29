import {HANDLE_CHANGE_PRESENTACION, SET_PRESENTACION, SET_SNACKBAR, SET_BACKDROP} from '../../Actions';

import { save, get_all_presentacion, _delete } from "../../../services/presentacion";

export const mapStateToProps = ({reducer}) => {
   console.log(reducer);
    return { 
           presentacion_selected: reducer.presentacion_selected,
           presentacion: reducer.presentacion,
           user: reducer.user,
    }
  }
  
 export const mapDispatchToProps = dispatch =>({

  handleChange_presentacion(value){
    dispatch({
        type: HANDLE_CHANGE_PRESENTACION,
        payload: value
    })
},
  

register(values, user){      
        var itemToInsert = JSON.stringify( {
          "propreCodigo": values.codigo.toUpperCase(),
          "propreDescripcion":values.descripcion.toUpperCase(),
          "sControl": 2021,
          "sUsuario": user.sysusrNombre.toUpperCase()
        });    
      
       
       save(itemToInsert).then(data => {  
            console.log(data);
                dispatch({
                    type: HANDLE_CHANGE_PRESENTACION,
                    payload: false
                })
              dispatch({
                  type:SET_BACKDROP,
                  payload: true
              });
            
              get_all_presentacion().then(data => {
                console.log(data)
                dispatch({
                  type:SET_PRESENTACION,
                  payload: data.rolesVOs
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
          type: HANDLE_CHANGE_PRESENTACION,
          payload: false
      })
    dispatch({
        type:SET_BACKDROP,
        payload: true
    });

    get_all_presentacion().then(data => {
      console.log(data)
      dispatch({
        type:SET_PRESENTACION,
        payload: data.rolesVOs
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

  var itemToInsert = JSON.stringify({
    "id":values.item.id,
    "propreCodigo": values.codigo.toUpperCase(),
    "propreDescripcion":values.descripcion.toUpperCase(),
    "sControl": 2021,
    "sUsuario": user.sysusrNombre.toUpperCase()
  });    

 
 save(itemToInsert).then(data => {  
//update(itemToInsert, values.item.id_store).then(data => {  
        console.log(data);
        dispatch({
            type: HANDLE_CHANGE_PRESENTACION,
            payload: false
        })
      dispatch({
          type:SET_BACKDROP,
          payload: true
      });

      get_all_presentacion().then(data => {
        console.log(data)
        dispatch({
          type:SET_PRESENTACION,
          payload: data.rolesVOs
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