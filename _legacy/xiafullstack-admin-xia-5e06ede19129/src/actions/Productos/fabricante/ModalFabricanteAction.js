import {HANDLE_CHANGE_FABRICANTE, SET_FABRICANTE, SET_SNACKBAR, SET_BACKDROP} from '../../Actions';

import { save, get_all_fabricantes, _delete, update } from "../../../services/fabricante";

export const mapStateToProps = ({reducer}) => {
   console.log(reducer);
    return { 
           fabricante_selected: reducer.fabricante_selected,
           fabricantes: reducer.fabricantes,
           user: reducer.user,
    }
  }
  
 export const mapDispatchToProps = dispatch =>({

  handleChange_fabricantes(value){
    dispatch({
        type: HANDLE_CHANGE_FABRICANTE,
        payload: value
    })
},
  register(values, user){

        var itemToInsert = JSON.stringify( {
          "profteCodigo": values.codigo.toUpperCase(),
          "profteDescripcion": values.descripcion.toUpperCase(),
          "sControl": 2021,
          "sUsuario": user.sysusrNombre.toUpperCase()
    });    
      
        

       save(itemToInsert).then(data => {  
            console.log(data);
                dispatch({
                    type: HANDLE_CHANGE_FABRICANTE,
                    payload: false
                })
              dispatch({
                  type:SET_BACKDROP,
                  payload: true
              });
            
              get_all_fabricantes().then(data => {
                console.log(data)
                dispatch({
                  type:SET_FABRICANTE,
                  payload: data.LuFabricanteVO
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
          type: HANDLE_CHANGE_FABRICANTE,
          payload: false
      })
    dispatch({
        type:SET_BACKDROP,
        payload: true
    });

    get_all_fabricantes().then(data => {
      console.log(data)
      dispatch({
        type:SET_FABRICANTE,
        payload: data.LuFabricanteVO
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
          "profteCodigo": values.codigo.toUpperCase(),
          "profteDescripcion": values.descripcion.toUpperCase(),
          "sControl": 2021,
          "sUsuario": user.sysusrNombre.toUpperCase()
    });    

 
 //save(itemToInsert).then(data => {  
update(itemToInsert).then(data => {  
        console.log(data);
        dispatch({
            type: HANDLE_CHANGE_FABRICANTE,
            payload: false
        })
      dispatch({
          type:SET_BACKDROP,
          payload: true
      });

      get_all_fabricantes().then(data => {
        console.log(data)
        dispatch({
          type:SET_FABRICANTE,
          payload: data.LuFabricanteVO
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