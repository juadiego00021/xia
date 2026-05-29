import { SIGN_IN,CLOSE_MODAL_LOGIN,SET_ERROR_LOGIN, DIRECCIONES, FPAGOS, PEDIDOS, OPEN_ALERT, SET_SNACKBAR } from "./../ActionMain";
import { SET_PRODUCTOS, SET_BACKDROP } from '../ActionMain';
//import { BASEURL_AUTH,  dev, LOGIN_USER, headers } from "../../data";
//import { get_pedidos, get_direcciones, get_fpagos } from "../../api";
//import { redirect } from "../ui";
//import axios from 'axios';
import { set_storage, set_Object_storage } from "./../../store/storage";
import { get_all, get_alm_usr } from "../../services/main";
import { almventa, almcontable, almmerma } from "../../data";
import {  filterContain } from "./../../Utils/Utils";
  export const  mapStateToProps = ({MainReducer}) => {
    //console.log(reducer);
    const {user, 
      isLogged,
      errorlogin,
      snackbar_type } = MainReducer;
    return { user, 
        isLogged,
        errorlogin,
        snackbar_type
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

sign_in(values, almacenes){
      console.log("values signin==>",values)
      
      //get_alm_usr
     // get_alm_usr(values.id).then(response => {
       // console.log("loginData ==>",response);
     
      var alm_select =  filterContain(almacenes,"typeAlm", almventa); 
      console.log("alm_select ==>", alm_select); 
      console.log("alm_select.idAlmacen", alm_select[0].idAlmacen);

          let user ={
            "id": values.id,
            "sControl": values.sControl,
            "sFecha": values.sFecha,
            "sUsuario": values.sUsuario,
            "sysusrCodiog": values.sysusrCodiog,
            "sysusrNombre": values.sysusrNombre,
            "sysusrPassword": values.sysusrPassword,
            "almacen":  alm_select.length > 0 ? alm_select[0].idAlmacen : 0 ,
            "almacenes": almacenes,
            token: null
          };
          //email: "admin"
          //password: "JC"
      
      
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
      
                         
                              // get_all(user.almacen).then(data => {
                       
                              //     dispatch({
                              //       type:SET_PRODUCTOS,
                              //       payload: data.prodSalesVO
                              //       });
                        dispatch({
                                                      type:SET_BACKDROP,
                                                      payload: false
                                                    })
                       
                              // })
                              // .catch(err => {
                              //   console.log(err)
                              //   dispatch({
                              //                         type:SET_BACKDROP,
                              //                         payload: false
                              //                       })
                              // })
          //if(response.id != 0){
         
           // sign_in(response.value.XiaUserVO);   
            
           // console.log("Is Logged!")
           // inicio();
           

          //}else{
            
            //seterrorlg("Usuario Invalido.")
            
          //}
         

        
        


   
 },

    seterrorlg(value){
      dispatch({
            type:SET_ERROR_LOGIN,
            payload: value
        });
        dispatch({
          type:SET_BACKDROP,
          payload: false
        })
    },
    
     
  });