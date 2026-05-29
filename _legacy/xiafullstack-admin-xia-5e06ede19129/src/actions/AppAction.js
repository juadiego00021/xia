import {SET_SNACKBAR, CLOSE_ALERT, SIGN_IN, LOGOUT, SET_THEME} from './Actions';
import { clear_storage } from "./../store/storage";

  export const  mapStateToProps = ({reducer}) => {
    //carrito: state.carrito,
    const { snackbar,snackbar_text, backdrop,snack, isLogged,darkMode } = reducer;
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

  reload(values){
    
                 dispatch({
                      type:SIGN_IN,
                      payload: values
                    });
                    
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
}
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