import { headers,BASEURL_PRODUCTS, BASEURL_CARGAS, BASEURL_ALMACENES } from "../data";
import axios from 'axios';

//import { BASEURL_} from './../data';

export const get_all= (id_alm, barcode) =>{
    //var data = JSON.stringify({"param1": user});
    var config = {
    method: 'GET',
    url: BASEURL_PRODUCTS+'/producto/getProdSales?idAlm='+id_alm+"&barcode="+barcode,
    headers: headers,
    //data : data
    };
    console.log("config==>", config)
    const dataPromise = axios(config)
    .then(function (response) {
      console.log("get all response ===>", response);
      return {
        tipo :'success',
        value: response.data 
      };
      //return response.data;
    })
    .catch(function (error) {
    console.log("error al consultar articulos ")
    console.log(error);
    return {
        tipo :'failure',
        value: error 
      };
    });
    return dataPromise;
    };

  
    export const get_img_by_id= (id) =>{
      //var data = JSON.stringify({"param1": user});
      var config = {
      method: 'GET',
      url: BASEURL_PRODUCTS+'/producto/imagen/getById?id='+id,
      headers: headers,
      //data : data
      };
      const dataPromise = axios(config)
      .then(function (response) {
        console.log("get all response ===>", response);
        return response.data;
      })
      .catch(function (error) {
      console.log("error al consultar articulos por id")
      console.log(error);
      });
      return dataPromise;
      };

export const save_carga= (data) =>{

        console.log("entra a save_carga")
            var config = {
            method: 'POST',
            url: BASEURL_CARGAS+'/carga/saveAlmCarga',
            headers: headers,
            data : data
            };
            
            const dataPromise = axios(config)
            .then(function (response) {
              console.log("save carga response ===>", response);
              return {
                tipo :'success',
                value: response.data 
              };
              //return response.data;
            })
            .catch(function (error) {
            console.log("error al guardar cargas")
            console.log(error);
              return {
                tipo :'failure',
                value: error 
              };
            });
            return dataPromise;
        };

export const cancel_carga= (idCarga, estatus) =>{

          console.log("entra a cancel_carga")
              var config = {
              method: 'GET',
              url: BASEURL_CARGAS+'/carga/updateAlmCargaStatus?idCarga='+idCarga+'&status='+estatus,
              headers: headers,
              //data : data
              };
              
              const dataPromise = axios(config)
              .then(function (response) {
                console.log("cancel_carga response ===>", response);
                return {
                  tipo :'success',
                  value: response.data 
                };
                //return response.data;
              })
              .catch(function (error) {
              console.log("error al  cancel_carga")
              console.log(error);
                return {
                  tipo :'failure',
                  value: error 
                };
              });
              return dataPromise;
          };

  ////informes
export const get_movimientos = (id_alm) => {
    
  var config = {
      method: 'GET',
      url: BASEURL_CARGAS+'/carga/getMovimientosAlm?idAlmOrigen='+id_alm,
      headers: headers,
    };
    console.log(config)
    const dataPromise = axios(config)
    .then(function (response) {
      //return response.data;
      return {
        tipo :'success',
        value: response.data 
      };
      })
   .catch(function (error) {
      console.log(error);
      return {
        tipo :'failure',
        value: error 
      };
   });
   return dataPromise;
 }

 export const get_detalle_movimiento = (id_carga) => {
  var config = {
       method: 'GET',
       url: BASEURL_CARGAS+'/carga/getDetalleMovimientos?idCarga='+id_carga,
       headers: headers,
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
       console.log(error);
       return {
        tipo :'failure',
        value: error 
      };
    });
    return dataPromise;
  } 

  export const get_alm_usr = (id_usr) => {
    
    var config = {
        method: 'GET',
        url: BASEURL_CARGAS+'/carga/getUsuarioAlmacen?idUser='+id_usr,
        headers: headers,
      };
      console.log(config)
      const dataPromise = axios(config)
      .then(function (response) {
        //return response.data;
        console.log("response")
        return {
          tipo :'success',
          value: response.data 
        };
        })
     .catch(function (error) {
        console.log(error);
        return {
          tipo :'failure',
          value: error 
        };
     });
     return dataPromise;
   }


   export const get_all_movs_det= (id_alm, fechaini, fechafin) =>{
    //var data = JSON.stringify({"param1": user});
    //http://ec2-54-201-92-136.us-west-2.compute.amazonaws.com:9080/xia/carga/getMovimientosAlmXDate?idAlmOrigen=42&date1=2022-03-25 10:00:00.0&date2=2022-03-25 16:40:00.0
    var config = {
    method: 'GET',
    url: BASEURL_PRODUCTS+'/carga/getMovimientosAlmXDate?idAlmOrigen='+id_alm+"&date1="+fechaini+"&date2="+fechafin,
    headers: headers,
    //data : data
    };
    console.log(config);
    const dataPromise = axios(config)
    .then(function (response) {
      console.log("get all movimientos response ===>", response);
      return {
        tipo :'success',
        value: response.data 
      };
      //return response.data;
    })
    .catch(function (error) {
    console.log("error al consultar movimientos detalles ")
    console.log(error);
    return {
        tipo :'failure',
        value: error 
      };
    });
    return dataPromise;
    };


    export const get_all_alms= () =>{
      //var data = JSON.stringify({"param1": user});
      var config = {
      method: 'GET',
      url: BASEURL_ALMACENES+'/transac/getAllStores',
      headers: headers,
      //data : data
      };
      const dataPromise = axios(config)
      .then(function (response) {
        console.log(response)
        return response.data;
      })
      .catch(function (error) {
      console.log("error al consultar almacenes")
      console.log(error);
      });
      return dataPromise;
      };

      export const get_all_gpoimpuestos_producto= (data) =>{
        //var data = JSON.stringify({"param1": user});
        var config = {
        method: 'POST',
        url: BASEURL_PRODUCTS+'/impuesto/getListImpProd',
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
        console.log("error al consultar productos grupo")
        console.log(error);
        return {
          tipo :'failure',
          value: error 
        };
        });
        return dataPromise;
        };


  /* nuevas busquedas */

  //http://ec2-54-201-92-136.us-west-2.compute.amazonaws.com:9080/xia/producto/getProdSales?idAlm=42&barcode=605366
 // http://ec2-54-201-92-136.us-west-2.compute.amazonaws.com::9080/xia/producto/getProdSalesDesc?idAlm=42&description=TST090622P
  //http://ec2-54-201-92-136.us-west-2.compute.amazonaws.com::9080/xia/producto/getProdSalesSku?idAlm=42&sku=TST090622
  export const busqueda_productos_options= (data, index, alm) =>{
    console.log("data",data);
    console.log("index",index);
    console.log("alm",alm);
    var itemToFind = {};
    var endUrl = "";
    switch (index) {
      case 0:
        
        endUrl = "/producto/getProdSales?idAlm="+alm+"&barcode="+data;
      break;
      case 1:
          
      endUrl = "/producto/getProdSalesDesc?idAlm="+alm+"&description="+data.toUpperCase();
      break;
      case 2:
        
        endUrl = "/producto/getProdSalesSku?idAlm="+alm+"&sku="+data.toUpperCase();
      break;
      default:
        endUrl = "/producto/getProdSales?idAlm="+alm+"&barcode="+data;
        break;
    }
      

  var config = {
  method: 'GET',
  url: BASEURL_PRODUCTS+endUrl,
  headers: headers,
  data : itemToFind
  };
  const dataPromise = axios(config)
  .then(function (response) {
    return response.data;
  })
  .catch(function (error) {
  console.log("error al consultar productos"+endUrl)
  console.log(error);
  });
  return dataPromise;
  }; 