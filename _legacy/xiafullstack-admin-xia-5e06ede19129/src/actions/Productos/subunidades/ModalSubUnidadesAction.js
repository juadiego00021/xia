import {HANDLE_CHANGE_SUBUNIDADES, SET_SUBUNIDADES, SET_SNACKBAR, SET_BACKDROP} from '../../Actions';

import { save, get_all_subunidades, _delete } from "../../../services/subunidades";

export const mapStateToProps = ({reducer}) => {
   console.log(reducer);
    return { 
           subunidades_selected: reducer.subunidades_selected,
           subunidades: reducer.subunidades,
           user: reducer.user,
     }
  }
  
 export const mapDispatchToProps = dispatch =>({

  handleChange_subunidades(value){
    dispatch({
        type: HANDLE_CHANGE_SUBUNIDADES,
        payload: value
    })
},
  register(values, user){

      var itemToInsert = JSON.stringify({
          "proundCodigo":values.codigo.toUpperCase(),
          "proundDescripcion": values.descripcion.toUpperCase(),
          "sControl": 2021,
          "sUsuario": user.sysusrNombre.toUpperCase()
        });    
        
      
       
       save(itemToInsert).then(data => {  
            console.log(data);
                dispatch({
                    type: HANDLE_CHANGE_SUBUNIDADES,
                    payload: false
                })
              dispatch({
                  type:SET_BACKDROP,
                  payload: true
              });
            
              get_all_subunidades().then(data => {
                console.log(data)
                dispatch({
                  type:SET_SUBUNIDADES,
                  payload: data.luSubUnidadVOs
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
          type: HANDLE_CHANGE_SUBUNIDADES,
          payload: false
      })
    dispatch({
        type:SET_BACKDROP,
        payload: true
    });

    get_all_subunidades().then(data => {
      console.log(data)
      dispatch({
        type:SET_SUBUNIDADES,
        payload: data.luSubUnidadVOs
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
    "proundCodigo":values.codigo.toUpperCase(),
    "proundDescripcion": values.descripcion.toUpperCase(),
    "sControl": 2021,
    "sUsuario": user.sysusrNombre.toUpperCase()
  });    

 
 save(itemToInsert).then(data => {  
//update(itemToInsert, values.item.id_store).then(data => {  
        console.log(data);
        dispatch({
            type: HANDLE_CHANGE_SUBUNIDADES,
            payload: false
        })
      dispatch({
          type:SET_BACKDROP,
          payload: true
      });

      get_all_subunidades().then(data => {
        console.log(data)
        dispatch({
          type:SET_SUBUNIDADES,
          payload: data.luSubUnidadVOs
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