//import axios from 'axios';
//import { SIGN_IN,CLOSE_MODAL_LOGIN,SET_ERROR_LOGIN, DIRECCIONES, FPAGOS, PEDIDOS, } from "./actions/Actions";
import { BASEURL_PRODUCTOS,headers, headersxls, headerspdf } from "../data";
import axios from 'axios';
import download from 'downloadjs'


export const get_all_unidades= () =>{
    //var data = JSON.stringify({"param1": user});
    var config = {
    method: 'GET',
    url: BASEURL_PRODUCTOS+'/unidad/getAll',
    headers: headers,
    //data : data
    };
    const dataPromise = axios(config)
    .then(function (response) {
      return response.data;
    })
    .catch(function (error) {
    console.log("error al consultar productos")
    console.log(error);
    });
    return dataPromise;
    };

  
  export const save= (data) =>{
      //var data = JSON.stringify({"param1": user});
      var config = {
      method: 'POST',
      url: BASEURL_PRODUCTOS+'/unidad/save',
      headers: headers,
      data : data
      };
      
      const dataPromise = axios(config)
      .then(function (response) {
        return response.data;
      })
      .catch(function (error) {
      console.log("error al guardar almacenes")
      console.log(error);
      });
      return dataPromise;
  };

  export const _delete = (data) =>{
    var config = {
    method: 'POST',
    url: BASEURL_PRODUCTOS+'/unidad/remove',
    headers: headers,
    data : data
    };
    
    const dataPromise = axios(config)
    .then(function (response) {
      return response.data;
    })
    .catch(function (error) {
    console.log("error al borrar almacenes")
    console.log(error);
    });
    return dataPromise;
  };

//   export const update= (data, itemSelected) =>{
//     //var data = JSON.stringify({"param1": user});
//     var config = {
//     method: 'PUT',
//     url: BASEURL_PRODUCTOS+'/transac/updateById/'+itemSelected,
//     headers: headers,
//     data : data
//     };
    
//     const dataPromise = axios(config)
//     .then(function (response) {
//       return response.data;
//     })
//     .catch(function (error) {
//     console.log("error al editar almacenes")
//     console.log(error);
//     });
//     return dataPromise;
// };




// export const _toXLS = () =>{
//   //var data = JSON.stringify({"param1": user});
//   var config = {
//   method: 'GET',
//   url: BASEURL_PRODUCTOS+'/transac/downloadXls',
//   headers: headersxls,
//   //data : data
//   responseType: 'blob', 
//   };
  
//   const dataPromise = axios(config)
//   .then(function (response) {
//    // return response.data;
//    const content = response.headers['content-type'];
//    download(response.data,"almacenes.xls", content)
//   })
//   .catch(function (error) {
//   console.log("error al editar almacenes")
//   console.log(error);
//   });
//  // return dataPromise;
// };


// export const _toPDF = () =>{
//   //var data = JSON.stringify({"param1": user});
//   var config = {
//   method: 'GET',
//   url: BASEURL_PRODUCTOS+'/transac/downloadPdf',
//   headers: headerspdf,
//   //data : data.
//   responseType: 'blob', 
//   };
  
//   const dataPromise = axios(config)
//   .then(function (response) {
//     //return response.data;
//             const content = response.headers['content-type'];
//            download(response.data,"almacenes.pdf", content)
//   })
//   .catch(function (error) {
//   console.log("error al descargar pdf.")
//   console.log(error);
//   });
//   //return dataPromise;
// };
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