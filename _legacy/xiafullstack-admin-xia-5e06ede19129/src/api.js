//import axios from 'axios';
//import { SIGN_IN,CLOSE_MODAL_LOGIN,SET_ERROR_LOGIN, DIRECCIONES, FPAGOS, PEDIDOS, } from "./actions/Actions";
import { BASEURL_AUTH,  dev, LOGIN_USER, BASEURL_SALE,BASEURL_PRODUCTOS,headers } from "./data";
import axios from 'axios';


export const _login= (data) =>{
    var config = {
    method: 'POST',
    url: BASEURL_AUTH+'/login',
    headers: headers,
    data : data
    };
    const dataPromise = axios(config)
    .then(function (response) {
      console.log("login response ===>", response);
      //return response.data;
      return {
        tipo :'success',
        value: response.data 
      };
    })
    .catch(function (error) {
      console.log("error login")
      console.log(error);
      return {
        tipo :'failure',
        value: error 
      };
    });
    // const dataPromise = axios(config)
    // .then(function (response) {
    //   return response.data;
    // })
    // .catch(function (error) {
    // console.log("error login")
    // console.log(error);
    // });
    return dataPromise;
};


// export const get_all= () =>{
//     //var data = JSON.stringify({"param1": user});
//     var config = {
//     method: 'post',
//     url: BASEURL_PRODUCTOS+'/transac/getAllStores',
//     //headers: headers,
//     //data : data
//     };
    
//     const dataPromise = axios(config)
//     .then(function (response) {
//       return response.data;
//     })
//     .catch(function (error) {
//     console.log("error al consultar almacenes")
//     console.log(error);
//     });
//     return dataPromise;
//     };


// export const get_pedidos = (user) => {
    
//     var data = JSON.stringify({"param1": user});
//     var config = {
//         method: 'post',
//         url: BASEURL_SALE+'/pedido/pedidoscliente',
//         headers: headers,
//         data : data
//       };

//       const dataPromise = axios(config)
//       .then(function (response) {
//         //console.log(response.data)
//         return response.data;
//         })
//      .catch(function (error) {
//         console.log(error);
//      });
//      return dataPromise;
//    }

// export const get_direcciones= (user) =>{
//     var data = JSON.stringify({"param1": user});
//     var config = {
//     method: 'post',
//     url: BASEURL_SALE+'/direccion/getAllDirecciones',
//     headers: headers,
//     data : data
//     };
    
//     const dataPromise = axios(config)
//     .then(function (response) {
//       return response.data;
//     })
//     .catch(function (error) {
//     console.log("usuario invalido")
//     console.log(error);
//     });
//     return dataPromise;
//     };
  
//     export const get_fpagos= (user) =>{
//     var data = JSON.stringify({"param1": user});
//         var config = {
//             method: 'post',
//              url: BASEURL_SALE+'/fpago/getAllFPagos',
//             headers: headers,
//             data : data
//           };
    
//           const dataPromise = axios(config)
//           .then(function (response) {
//             return response.data;
//            })
//          .catch(function (error) {
//            console.log(error);
//          });
//          return dataPromise;
//     };


    // export const getItems = () => {
    //     // const url = BASEURL + "/productos/getAll";
    //      // const request = {
    //      //     method:'GET'
    //      // };
    //      // return fetch(url, request)
    //      //     .then(response => response.json());
     
    //          // let articulos = [];
    //          // const url = BASEURL + "/productos/getAll";
    //          // axios.get(url)
    //          //   .then(res => {
    //          //     articulos = res.data.LuProductoVOs;
                
    //          //   })
    //          //   console.log(articulos);
    //          //   return articulos;
    //          //console.log("items")
    //          //const items_all = getItems();
    //         //console.log(items_all);
           
        
     
    //  };



// get_pedidos(user){
//     var data = JSON.stringify({"param1": user.userid});
//     var config = {
//         method: 'post',
//         //url: BASEURL_AUTH+'/security/login',
//         url: BASEURL_SALE+'/pedido/pedidoscliente',
//         headers: headers,
//         data : data
//       };

//       axios(config)
//       .then(function (response) {
        
//          dispatch({
//                 type:PEDIDOS,
//                 payload: response.data
//               });
//         })
//      .catch(function (error) {
//        console.log("usuario invalido")
//        console.log(error);
//      });
// }, 
// get_direcciones(user){
// var data = JSON.stringify({"param1": user.userid});
// var config = {
// method: 'post',
// url: BASEURL_SALE+'/direccion/getAllDirecciones',
// headers: headers,
// data : data
// };

// axios(config)
// .then(function (response) {
// dispatch({
//         type:DIRECCIONES,
//         payload: response.data
//       });
// })
// .catch(function (error) {
// console.log("usuario invalido")
// console.log(error);
// });
// },
// get_fpagos(user){
// var data = JSON.stringify({"param1": user.userid});
//     var config = {
//         method: 'post',
//          url: BASEURL_SALE+'/fpago/getAllFPagos',
//         headers: headers,
//         data : data
//       };

//       axios(config)
//       .then(function (response) {
//         dispatch({
//                 type:FPAGOS,
//                 payload: response.data
//               });
//        })
//      .catch(function (error) {
//        console.log("usuario invalido")
//        console.log(error);
//      });
// },
//




// function get_pedidos(user){
//   var data = JSON.stringify({"param1": user.userid});
//   var config = {
//       method: 'post',
//       url: BASEURL_SALE+'/pedido/pedidoscliente',
//       headers: headers,
//       data : data
//     };

//     const dataPromise = axios(config)
//     .then(function (response) {
//       //console.log(response.data)
//       return response.data;
//       })
//    .catch(function (error) {
//       console.log(error);
//    });
//    return dataPromise;
//  }