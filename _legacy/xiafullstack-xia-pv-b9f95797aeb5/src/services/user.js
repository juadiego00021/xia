//import { headers,BASEURL_PRODUCTS } from "../data";
//import axios from 'axios';
import { BASEURL_AUTH,  dev, LOGIN_USER, BASEURL_SALE,BASEURL_PRODUCTOS,headers } from "./../data";
import axios from 'axios';


export const _login= (data) =>{
    var config = {
    method: 'POST',
    url: BASEURL_AUTH+'/login',
    headers: headers,
    data : data
    };
    //const response = [];
    //console.log("config ===>", config);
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
    //dataPromise
    //console.log(JSON.stringify(error))
    });
    
    return dataPromise;
};
//import { BASEURL_} from './../data';

// export const get_all= (id) =>{
//     //var data = JSON.stringify({"param1": user});
//     var config = {
//     method: 'GET',
//     url: BASEURL_PRODUCTS+'/xia/producto/getProdSales?idAlm='+id,
//     headers: headers,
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

  
//     export const get_img_by_id= (id) =>{
//       //var data = JSON.stringify({"param1": user});
//       var config = {
//       method: 'GET',
//       url: BASEURL_PRODUCTS+'/xia/producto/imagen/getById?id='+id,
//       headers: headers,
//       //data : data
//       };
//       const dataPromise = axios(config)
//       .then(function (response) {
        
//         return response.data;
//       })
//       .catch(function (error) {
//       console.log("error al consultar almacenes")
//       console.log(error);
//       });
//       return dataPromise;
//       };

//   export const save= (data) =>{
//       //var data = JSON.stringify({"param1": user});
//       var config = {
//       method: 'POST',
//       url: BASEURL_ALMACENES+'/transac/addEntity',
//       headers: headers,
//       data : data
//       };
      
//       const dataPromise = axios(config)
//       .then(function (response) {
//         return response.data;
//       })
//       .catch(function (error) {
//       console.log("error al guardar almacenes")
//       console.log(error);
//       });
//       return dataPromise;
//   };

//   export const update= (data, itemSelected) =>{
//     //var data = JSON.stringify({"param1": user});
//     var config = {
//     method: 'PUT',
//     url: BASEURL_ALMACENES+'/transac/updateById/'+itemSelected,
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

// export const _delete = (data) =>{
//   //var data = JSON.stringify({"param1": user});
//   var config = {
//   method: 'DELETE',
//   url: BASEURL_ALMACENES+'/transac/delete/'+data,
//   headers: headers,
//   //data : data
//   };
  
//   const dataPromise = axios(config)
//   .then(function (response) {
//     return response.data;
//   })
//   .catch(function (error) {
//   console.log("error al borrar almacenes")
//   console.log(error);
//   });
//   return dataPromise;
// };


// export const _toXLS = () =>{
//   //var data = JSON.stringify({"param1": user});
//   var config = {
//   method: 'GET',
//   url: BASEURL_ALMACENES+'/transac/downloadXls',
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
//   url: BASEURL_ALMACENES+'/transac/downloadPdf',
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

// ////informes
// export const get_movimientos = (id_alm) => {
    
//     var config = {
//         method: 'GET',
//         url: BASEURL_CARGAS+'/carga/getMovimientosAlm?idAlmOrigen='+id_alm,
//         headers: headers,
//       };

//       const dataPromise = axios(config)
//       .then(function (response) {
//         return response.data;
//         })
//      .catch(function (error) {
//         console.log(error);
//      });
//      return dataPromise;
//    }

// export const get_stock_alm = (id_alm) => {

//    var config = {
//         method: 'GET',
//         url: BASEURL_CARGAS+'/carga/getAlmStock?idAlm='+id_alm,
//         headers: headers,
//       };

//       const dataPromise = axios(config)
//       .then(function (response) {
//         console.log(response.data);
//         return response.data;
//         })
//      .catch(function (error) {
//         console.log(error);
//      });
//      return dataPromise;
//    }   

//    export const get_detalle_movimiento = (id_carga) => {
//     var config = {
//          method: 'GET',
//          url: BASEURL_CARGAS+'/carga/getDetalleMovimientos?idCarga='+id_carga,
//          headers: headers,
//        };
 
//        const dataPromise = axios(config)
//        .then(function (response) {
//          return response.data;
//          })
//       .catch(function (error) {
//          console.log(error);
//       });
//       return dataPromise;
//     } 

//  export const save_carga= (data) =>{

//   console.log("entra a save_carga")
//       var config = {
//       method: 'POST',
//       url: BASEURL_CARGAS+'/carga/saveAlmCarga',
//       headers: headers,
//       data : data
//       };
      
//       const dataPromise = axios(config)
//       .then(function (response) {
//         return response.data;
//       })
//       .catch(function (error) {
//       console.log("error al guardar cargas")
//       console.log(error);
//       });
//       return dataPromise;
//   };


//   export const save_movimiento= (data) =>{

//     console.log("entra a save_movimiento")
//         var config = {
//         method: 'POST',
//         url: BASEURL_CARGAS+'/carga/saveAlmCarga',
//         headers: headers,
//         data : data
//         };
        
//         const dataPromise = axios(config)
//         .then(function (response) {
//           return response.data;
//         })
//         .catch(function (error) {
//         console.log("error al guardar movimiento")
//         console.log(error);
//         });
//         return dataPromise;
//     };

  