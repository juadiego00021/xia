import { SIGN_IN,CLOSE_MODAL_LOGIN,SET_ERROR_LOGIN, DIRECCIONES, SET_SNACKBAR,FPAGOS, PEDIDOS, OPEN_ALERT, SET_BACKDROP } from "./../Actions";
import { BASEURL_AUTH,  dev, LOGIN_USER, headers } from "../../data";
import { get_pedidos, get_direcciones, get_fpagos } from "../../api";
import { redirect } from "../ui";
import axios from 'axios';
import { set_storage, set_Object_storage } from "./../../store/storage";
import { get_all, get_alm_usr } from "../../services/almacenes";
  export const  mapStateToProps = ({reducer}) => {
    //console.log(reducer);
    return { 
        user: reducer.user,
        isLogged: reducer.isLogged,
        errorlogin: reducer.errorlogin,
        snackbar_type: reducer.snackbar_type
    }
  }
  
  
 export const mapDispatchToProps= dispatch => ({
  
    // closeAlert(){
    //     dispatch({
    //         type: "CLOSE_ALERT",
    //     })
    // },
    backdrop(value){
      dispatch({
        type:SET_BACKDROP,
        payload: value
        });
    },
set_mensage(value, tipo){
         dispatch({
        type: SET_SNACKBAR,
        payload:{open:true,text:value,severity: tipo}
    });
  },
    
    sign_in(values){
      console.log("values signin==>",values)
      

    //get_alm_usr(values.id).then(response => {
      //console.log("loginData ==>",response);
       //if(response.tipo === "success"){


        let user ={
          "id": values.id,
          "sControl": values.sControl,
          "sFecha": values.sFecha,
          "sUsuario": values.sUsuario,
          "sysusrCodiog": values.sysusrCodiog,
          "sysusrNombre": values.sysusrNombre,
          "sysusrPassword": values.sysusrPassword,
          "almacen":  0,
          "almacenes":[],//response.value.lisUserAlmacenVO,
          token: null
        };
    
    
        console.log("user==>",user)
        set_storage('isAuth',true);
        set_Object_storage('uid',user);
                     dispatch({
                          type:SIGN_IN,
                          payload: user
                        });
                        dispatch({
                          type:SET_ERROR_LOGIN,
                          payload: ""
                        });
  
                    dispatch({
                      type:SET_BACKDROP,
                      payload: false
                    })
                   
       
   /*   }else{
       
      dispatch({
        type: SET_SNACKBAR,
        payload:{open:true,text:"Error:"+response.value.message,severity: "error"}
    });
      
  dispatch({
                                type:SET_BACKDROP,
                                payload: false
                              })
      })
    .catch(err => {
      dispatch({
        type: SET_SNACKBAR,
        payload:{open:true,text:"Error desconocido Intentelo mas tarde",severity: "error"}
    });
      console.log(err)
    }); */
 },

    seterrorlg(value){
      dispatch({
            type:SET_ERROR_LOGIN,
            payload: value
        });
    },
    
     
  });