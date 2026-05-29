import {HANDLE_CHANGE_SEGMENTOS, SET_SEGMENTOS, SET_SNACKBAR, SET_BACKDROP} from '../../Actions';
import { save, get_all_segmentos, _delete } from "../../../services/segmento";

export const mapStateToProps = ({reducer}) => {
   console.log(reducer);
    return { 
           segmento_selected: reducer.segmento_selected,
           segmentos: reducer.segmentos,
           user: reducer.user,
    }
  }
  
 export const mapDispatchToProps = dispatch =>({

  handleChange_segmentos(value){
    dispatch({
        type: HANDLE_CHANGE_SEGMENTOS,
        payload: value
    })
},
  register(values, user){

      
        var itemToInsert = JSON.stringify( {
          "prosegCodigo": values.codigo.toUpperCase(),
          "prosegDescripcion":values.descripcion.toUpperCase(),
          "sControl": 2021,
          "sUsuario": user.sysusrNombre.toUpperCase()
        });    
      
        
       save(itemToInsert).then(data => {  
            console.log(data);
                dispatch({
                    type: HANDLE_CHANGE_SEGMENTOS,
                    payload: false
                })
              dispatch({
                  type:SET_BACKDROP,
                  payload: true
              });
            
              get_all_segmentos().then(data => {
                console.log(data)
                dispatch({
                  type:SET_SEGMENTOS,
                  payload: data.LuSegmentoVOs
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
          type: HANDLE_CHANGE_SEGMENTOS,
          payload: false
      })
    dispatch({
        type:SET_BACKDROP,
        payload: true
    });

    get_all_segmentos().then(data => {
      console.log(data)
      dispatch({
        type:SET_SEGMENTOS,
        payload: data.LuSegmentoVOs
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

  var itemToInsert = JSON.stringify( {
    "id":values.item.id,
    "prosegCodigo": values.codigo.toUpperCase(),
    "prosegDescripcion":values.descripcion.toUpperCase(),
    "sControl": 2021,
    "sUsuario": user.sysusrNombre.toUpperCase()
  });    

 
 save(itemToInsert).then(data => {  
//update(itemToInsert, values.item.id_store).then(data => {  
        console.log(data);
        dispatch({
            type: HANDLE_CHANGE_SEGMENTOS,
            payload: false
        })
      dispatch({
          type:SET_BACKDROP,
          payload: true
      });

      get_all_segmentos().then(data => {
        console.log(data)
        dispatch({
          type:SET_SEGMENTOS,
          payload: data.LuSegmentoVOs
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