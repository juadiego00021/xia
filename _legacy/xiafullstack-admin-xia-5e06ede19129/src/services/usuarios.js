 import { BASEURL_USUARIOS, headers
 } from "../data";
 import axios from 'axios';
// import download from 'downloadjs'


export const get_all_usrs= () =>{
    //var data = JSON.stringify({"param1": user});
    var config = {
    method: 'GET',
    url: BASEURL_USUARIOS+'/User',
    headers: headers,
    //data : data
    };
    const dataPromise = axios(config)
    .then(function (response) {
      //console.log(response.data)
      //return response.data;
        return {
            tipo :'success',
            value: response.data 
        };
    })
    .catch(function (error) {
    console.log("error al consultar usuarios")
    console.log(error);
        return {
            tipo :'failure',
            value: error 
        };
    });
    return dataPromise;
    };

  
  export const save= (data) =>{
      //var data = JSON.stringify({"param1": user});
      var config = {
      method: 'POST',
      url: BASEURL_USUARIOS+'/saveUser',
      headers: headers,
      data : data
      };
      
      const dataPromise = axios(config)
      .then(function (response) {
        //return response.data;
        return {
            tipo :'success',
            value: response.data 
        };
      })
      .catch(function (error) {
      console.log("error al guardar usuarios")
      console.log(error);
            return {
                tipo :'failure',
                value: error 
            };
      });
      return dataPromise;
  };

  export const update= (data) =>{
    //var data = JSON.stringify({"param1": user});
    var config = {
    method: 'POST',
    url: BASEURL_USUARIOS+'/updateUser',
    headers: headers,
    data : data
    };
    
    const dataPromise = axios(config)
    .then(function (response) {
      //return response.data;
      return {
        tipo :'success',
        value: response.data 
        };
    })
    .catch(function (error) {
    console.log("error al editar usuarios")
    console.log(error);
        return {
            tipo :'failure',
            value: error 
        };
    });
    return dataPromise;
};

export const _delete = (data) =>{
  //var data = JSON.stringify({"param1": user});
  var config = {
  method: 'POST',
  url: BASEURL_USUARIOS+'/removeUser',
  headers: headers,
  data : data
  };
  
  const dataPromise = axios(config)
  .then(function (response) {
    //return response.data;
    return {
        tipo :'success',
        value: response.data 
        };
  })
  .catch(function (error) {
  console.log("error al borrar usuarios")
  console.log(error);
        return {
            tipo :'failure',
            value: error 
        };
  });
  return dataPromise;
};




 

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
//     console.log("get_movimientos ==>", id_alm)
//     var config = {
//         method: 'GET',
//         url: BASEURL_CARGAS+'/carga/getMovimientosAlm?idAlmOrigen='+id_alm,
//         headers: headers,
//       };

//       const dataPromise = axios(config)
//       .then(function (response) {
//         console.log(response)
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

// //  export const save_carga= (data) =>{

// //   console.log("entra a save_carga")
// //       var config = {
// //       method: 'POST',
// //       url: BASEURL_CARGAS+'/carga/saveAlmCarga',
// //       headers: headers,
// //       data : data
// //       };
      
// //       const dataPromise = axios(config)
// //       .then(function (response) {
// //         return response.data;
// //       })
// //       .catch(function (error) {
// //       console.log("error al guardar cargas")
// //       console.log(error);
// //       });
// //       return dataPromise;
// //   };

//   export const save_carga= (data) =>{

//     console.log("entra a save_carga")
//         var config = {
//         method: 'POST',
//         url: BASEURL_CARGAS+'/carga/saveAlmCarga',
//         headers: headers,
//         data : data
//         };
        
//         const dataPromise = axios(config)
//         .then(function (response) {
//           console.log("save carga response ===>", response);
//           return {
//             tipo :'success',
//             value: response.data 
//           };
//           //return response.data;
//         })
//         .catch(function (error) {
//         console.log("error al guardar cargas")
//         console.log(error);
//           return {
//             tipo :'failure',
//             value: error 
//           };
//         });
//         return dataPromise;
//     };

//   // export const save_movimiento= (data) =>{

//   //   console.log("entra a save_movimiento")
//   //       var config = {
//   //       method: 'POST',
//   //       url: BASEURL_CARGAS+'/carga/saveAlmCarga',
//   //       headers: headers,
//   //       data : data
//   //       };
        
//   //       const dataPromise = axios(config)
//   //       .then(function (response) {
//   //         return response.data;
//   //       })
//   //       .catch(function (error) {
//   //       console.log("error al guardar movimiento")
//   //       console.log(error);
//   //       });
//   //       return dataPromise;
//   //   };
//     // export const save_movimiento= (data) =>{

//     //   console.log("entra a save_")
//     //       var config = {
//     //       method: 'POST',
//     //       url: BASEURL_CARGAS+'/carga/saveAlmCarga',
//     //       headers: headers,
//     //       data : data
//     //       };
          
//     //       const dataPromise = axios(config)
//     //       .then(function (response) {
//     //         console.log("save carga response ===>", response);
//     //         return {
//     //           tipo :'success',
//     //           value: response.data 
//     //         };
//     //         //return response.data;
//     //       })
//     //       .catch(function (error) {
//     //       console.log("error al guardar cargas")
//     //       console.log(error);
//     //         return {
//     //           tipo :'failure',
//     //           value: error 
//     //         };
//     //       });
//     //       return dataPromise;
//     //   };

  