import {SET_SNACKBAR, CLOSE_ALERT, SIGN_IN, LOGOUT, SET_THEME, SET_BACKDROP, SET_PRODUCTOS} from './ActionMain';
import { clear_storage } from "./../store/storage";
import { get_all } from "../services/main";

  export const  mapStateToProps = ({MainReducer}) => {
    //carrito: state.carrito,
    const { snackbar,snackbar_text, backdrop,snack, isLogged,darkMode } = MainReducer;
    return { snackbar,snackbar_text, backdrop,snack,isLogged,darkMode };
  }
  
  
 //export default App;
 export const mapDispatchToProps = dispatch =>{
  return { 
    closeAlert(){
        dispatch({
            type: CLOSE_ALERT,
        })
    },

    closeSnack(snack){
      
      console.log(snack)
            dispatch({
              type: SET_SNACKBAR,
              payload:{open:false,text:'',severity:snack.severity}
          });
      
      
  },
  _backdrop(value){
    dispatch({
      type:SET_BACKDROP,
      payload: value
      });
  },

  reload(values){
    
                 dispatch({
                      type:SIGN_IN,
                      payload: values
                    });

                  //   get_all(values.almacen).then(data => {
                 
                  //     dispatch({
                  //       type:SET_PRODUCTOS,
                  //       payload: data.prodSalesVO
                  //       });
                  //       dispatch({
                  //         type:SET_BACKDROP,
                  //         payload: false
                  //       })
           
                  // })
                  // .catch(err => {
                  //   console.log(err)
                  //   dispatch({
                  //                         type:SET_BACKDROP,
                  //                         payload: false
                  //                       })
                  // })
                    
},
_logout(){
  clear_storage();
  dispatch({
    type:LOGOUT
  });
},


setDarkMode(value){
  dispatch({
    type: SET_THEME,
    payload: value
  })
},

// consultaArticulos(user){
//   console.log("user ==>",user)
//   get_all().then(data => {  
//    console.log(data);
//    get_all(user.almacen).then(data => {

//        dispatch({
//          type:SET_PRODUCTOS,
//          payload: data.prodSalesVO
//          });


//    })
//    .catch(err => {
//      console.log(err)
//      dispatch({
//                            type:SET_BACKDROP,
//                            payload: false
//                          })
//    })

//    //registro existoso
// //    dispatch({
// //     type: SET_SNACKBAR,
// //     payload:{open:true,text:'Borrado Exitoso',severity:'success'}
// // });
// dispatch({
//   type:SET_BACKDROP,
//   payload: false
// })
// })
// .catch(err => {
// console.log(err)
// // dispatch({
// //   type: SET_SNACKBAR,
// //   payload:{open:true,text:'Error al Guardar.',severity:'error'}
// // });
// dispatch({
//   type:SET_BACKDROP,
//   payload: false
// })
// })
// },
    // agregarFavoritos(item){
    //   dispatch({
    //     type: "AGREGAR_FAVORITO",
    //     item 
    //   })
    // },
    // agregarCart(item){
    //   dispatch({
    //     type:"AGREGAR_CART",
    //     item
    //   })
     }  
  };