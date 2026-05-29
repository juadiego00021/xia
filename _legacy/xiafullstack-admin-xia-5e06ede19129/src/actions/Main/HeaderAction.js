import { LOGOUT,SET_THEME } from './../Actions';
import { clear_storage, set_storage  } from "./../../store/storage";


  export const  mapStateToProps = ({reducer}) => {
    const {  user, isLogged,darkMode } = reducer;
    return { user, isLogged,darkMode  };
  }
  
 export const mapDispatchToProps = dispatch =>{
  return { 
   
    _logout(){
      clear_storage();
      dispatch({
        type:LOGOUT
      });
    },
    setDarkMode(value){
      //set_storage('darkMode',value);
      dispatch({
        type: SET_THEME,
        payload: value
      })
    }
    
  
     }  
  };