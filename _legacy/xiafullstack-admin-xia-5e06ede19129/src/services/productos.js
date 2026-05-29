//import axios from 'axios';
//import { SIGN_IN,CLOSE_MODAL_LOGIN,SET_ERROR_LOGIN, DIRECCIONES, FPAGOS, PEDIDOS, } from "./actions/Actions";
import { BASEURL_PRODUCTOS,headers, headersxls, headerspdf, headersimg, options_busqueda_producto2 } from "../data";
import axios from 'axios';
import download from 'downloadjs'


//servicos para productos

export const get_all_productos= () =>{
    //var data = JSON.stringify({"param1": user});
    var config = {
    method: 'GET',
    url: BASEURL_PRODUCTOS+'/producto/getAll',
    headers: headers,
    //data : data
    };
    const dataPromise = axios(config)
    .then(function (response) {
      console.log("getAll",response);
      return response.data;
    })
    .catch(function (error) {
    console.log("error al consultar productos")
    console.log(error);
    });
    return dataPromise;
    };


export const get_all_productos_catalogos= () =>{
      var config = {
      method: 'POST',
      url: BASEURL_PRODUCTOS+'/producto/whole',
      headers: headers,
      };
      const dataPromise = axios(config)
      .then(function (response) {
        console.log("whole",response);
        return response.data;
      })
      .catch(function (error) {
      console.log("error al consultar productos whole")
      console.log(error);
      });
      return dataPromise;
  };

  
export const get_all_productos_pagination= (page, size) =>{
  var config = {
  method: 'GET',
  url: BASEURL_PRODUCTOS+`/producto/getAllPagination?page=${page}&size=${size}`,
  headers: headers,
  };
  const dataPromise = axios(config)
  .then(function (response) {
    console.log("whole",response);
    return response.data;
  })
  .catch(function (error) {
  console.log("error al consultar productos whole")
  console.log(error);
  });
  return dataPromise;
};


  
  export const save= (data) =>{
      //var data = JSON.stringify({"param1": user});
      var config = {
      method: 'POST',
      url: BASEURL_PRODUCTOS+'/producto/save',
      headers: headers,
      data : data
      };
      
      const dataPromise = axios(config)
      .then(function (response) {
        console.log("save",response)
        return response.data;
      })
      .catch(function (error) {
      console.log("error al guardar productos")
      console.log(error);
      });
      return dataPromise;
  };

export const _delete = (data) =>{
  var config = {
  method: 'POST',
  url: BASEURL_PRODUCTOS+'/producto/remove',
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

//servicios para precios

export const get_all_productos_precio= () =>{
  //var data = JSON.stringify({"param1": user});
  var config = {
  method: 'GET',
  url: BASEURL_PRODUCTOS+'/precios/getAll',
  headers: headers,
  //data : data
  };
  const dataPromise = axios(config)
  .then(function (response) {
    return response.data;
  })
  .catch(function (error) {
  console.log("error al consultar productos precio")
  console.log(error);
  });
  return dataPromise;
  };

  export const get_all_productos_precio_by_desc= (data) =>{
    //var data = JSON.stringify({"param1": user});
    var config = {
    method: 'POST',
    url: BASEURL_PRODUCTOS+'/precios/getListPrecioProducts',
    headers: headers,
    data : data
    };
    const dataPromise = axios(config)
    .then(function (response) {
      return response.data;
    })
    .catch(function (error) {
    console.log("error al consultar productos precio x desc")
    console.log(error);
    });
    return dataPromise;
    }; 


  export const save_precio= (data) =>{

    console.log(data)
    //var data = JSON.stringify({"param1": user});
    var config = {
    method: 'POST',
    url: BASEURL_PRODUCTOS+'/precios/save',
    headers: headers,
    data : data
    };
    
    const dataPromise = axios(config)
    .then(function (response) {
      return response.data;
    })
    .catch(function (error) {
    console.log("error al guardar precios")
    console.log(error);
    });
    return dataPromise;
};

export const _delete_precio = (data) =>{
  var config = {
  method: 'POST',
  url: BASEURL_PRODUCTOS+'/precios/remove',
  headers: headers,
  data : data
  };
  
  const dataPromise = axios(config)
  .then(function (response) {
    return response.data;
  })
  .catch(function (error) {
  console.log("error al borrar precios")
  console.log(error);
  });
  return dataPromise;
};


//servicios para imagenes

export const save_img= (file, data) =>{
  let formData = new FormData();
  console.log(file)
  formData.append("imagen", file[0]);
  formData.append("descriptionShort", data.producDesccorta);
  formData.append("descriptionLong", data.producCodigo);
  formData.append("idProduct", data.id);

  var config = {
  method: 'POST',
  url: BASEURL_PRODUCTOS+'/producto/imagen/upload',
  headers: {
    "Content-Type": "multipart/form-data",
    'Access-Control-Allow-Origin': '*'
  },
  data : formData
  };
  
  const dataPromise = axios(config)
  .then(function (response) {
    return response.data;
  })
  .catch(function (error) {
  console.log("error al guardar imagenes")
  console.log(error);
  });
  return dataPromise;
};

export const get_img_by_id= (data) =>{
  //var data = JSON.stringify({"param1": user});
  var config = {
  method: 'GET',
  url: BASEURL_PRODUCTOS+'/producto/imagen/getById?id='+data,
  headers: headers,
  //data : data
  };
  const dataPromise = axios(config)
  .then(function (response) {
    return response.data;
  })
  .catch(function (error) {
  console.log("error al consultar productos precio x desc")
  console.log(error);
  });
  return dataPromise;
  }; 

export const _delete_img = (data) =>{
    var config = {
    method: 'POST',
    url: BASEURL_PRODUCTOS+'/producto/imagen/remove',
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


  export const get_precios_by_ID= (data) =>{
    var dataToFind = JSON.stringify({
      "idproducto":data
    });
    var config = {
    method: 'POST',
    url: BASEURL_PRODUCTOS+'/precios/getPrecioById',
    headers: headers,
    data : dataToFind
    };
    const dataPromise = axios(config)
    .then(function (response) {
      //return response.data;
      console.log("consulta get_precios_by_ID response ===>", response);
          return {
            tipo :'success',
            value: response.data 
          };
    })
    .catch(function (error) {
    console.log("error al consultar get_precios_by_ID")
    console.log(error);
          if(error.status === 500){
            return {
              tipo :'success',
                  value: []
            };
          }
        return {
          tipo :'failure',
          value: error 
        };
    });
    return dataPromise;
    };
  
    export const get_Stock_by_ID= (data) =>{
      //var data = JSON.stringify({"param1": user});
      var config = {
      method: 'GET',
      url: BASEURL_PRODUCTOS+'/carga/getAlmStockXId?idProd='+data,
      headers: headers,
      //data : data
      };
      const dataPromise = axios(config)
      .then(function (response) {
        //return response.data;
        console.log("get get_Stock_by_ID response ===>", response);
            return {
              tipo :'success',
              value: response.data 
            };
      })
      .catch(function (error) {
      console.log("error al consultar get_Stock_by_ID")
      console.log(error);
          return {
            tipo :'failure',
            value: error 
          };
      });
      return dataPromise;
      };


//servicios para impuestos y grupos de impuestos

export const get_all_impuestos= () =>{
  //var data = JSON.stringify({"param1": user});
  var config = {
  method: 'GET',
  url: BASEURL_PRODUCTOS+'/impuesto/getListaImpuestos',
  headers: headers,
  //data : data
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
  console.log("error al consultar get_all_impuestos")
  console.log(error);
  return {
    tipo :'failure',
    value: error 
  };
  });
  return dataPromise;
  };

  export const get_all_impuestos_by_desc= (data) =>{
    //var data = JSON.stringify({"param1": user});
    var config = {
    method: 'POST',
    url: BASEURL_PRODUCTOS+'/precios/getListPrecioProducts',
    headers: headers,
    data : data
    };
    const dataPromise = axios(config)
    .then(function (response) {
      return response.data;
    })
    .catch(function (error) {
    console.log("error al consultar productos precio x desc")
    console.log(error);
    });
    return dataPromise;
    }; 

  export const save_impuesto= (data) =>{

    console.log(data)
    //var data = JSON.stringify({"param1": user});
    var config = {
    method: 'POST',
    url: BASEURL_PRODUCTOS+'/impuesto/saveImpuesto',
    headers: headers,
    data : data
    };
    
    const dataPromise = axios(config)
    .then(function (response) {
      console.log(response.data);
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
};

export const _delete_impuesto = (data) =>{
  var config = {
  method: 'POST',
  url: BASEURL_PRODUCTOS+'/precios/remove',
  headers: headers,
  data : data
  };
  
  const dataPromise = axios(config)
  .then(function (response) {
    return response.data;
  })
  .catch(function (error) {
  console.log("error al borrar precios")
  console.log(error);
  });
  return dataPromise;
};


export const get_all_gpoimpuestos= () =>{
  //var data = JSON.stringify({"param1": user});
  var config = {
  method: 'GET',
  url: BASEURL_PRODUCTOS+'/impuesto/getListaGrupos',
  headers: headers,
  //data : data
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
  console.log("error al get_all_gpoimpuestos")
  console.log(error);
  return {
    tipo :'failure',
    value: error 
  };
  });
  return dataPromise;
  };

  export const get_all_gpoimpuestos_by_desc= (data) =>{
    //var data = JSON.stringify({"param1": user});
    var config = {
    method: 'POST',
    url: BASEURL_PRODUCTOS+'/precios/getListPrecioProducts',
    headers: headers,
    data : data
    };
    const dataPromise = axios(config)
    .then(function (response) {
      return response.data;
    })
    .catch(function (error) {
    console.log("error al consultar productos precio x desc")
    console.log(error);
    });
    return dataPromise;
    }; 

  export const save_gpoimpuesto= (data) =>{

    console.log(data)
    //var data = JSON.stringify({"param1": user});
    var config = {
    method: 'POST',
    url: BASEURL_PRODUCTOS+'/impuesto/saveGrupo',
    headers: headers,
    data : data
    };
    
    const dataPromise = axios(config)
    .then(function (response) {
      console.log(response.data);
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
};

export const save_gpoimpuestorel = (data) =>{

  console.log(data)
  
  var config = {
  method: 'POST',
  url: BASEURL_PRODUCTOS+'/impuesto/saveGrpRel',
  headers: headers,
  data : data
  };
  
  const dataPromise = axios(config)
  .then(function (response) {
    console.log(response.data);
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
};


export const save_gpoimpuestorelproduct = (data) =>{

  console.log(data)
  
  var config = {
  method: 'POST',
  url: BASEURL_PRODUCTOS+'/impuesto/saveProdGpo',
  headers: headers,
  data : data
  };
  
  const dataPromise = axios(config)
  .then(function (response) {
    console.log(response.data);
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
};


export const _delete_gpoimpuesto = (data) =>{
  var config = {
  method: 'POST',
  url: BASEURL_PRODUCTOS+'/precios/remove',
  headers: headers,
  data : data
  };
  
  const dataPromise = axios(config)
  .then(function (response) {
    return response.data;
  })
  .catch(function (error) {
  console.log("error al borrar precios")
  console.log(error);
  });
  return dataPromise;
};


export const get_all_gpoimpuestos_producto= (data) =>{
  //var data = JSON.stringify({"param1": user});
  var config = {
  method: 'POST',
  url: BASEURL_PRODUCTOS+'/impuesto/getListImpProd',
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


  export const busqueda_productos_options= (data, index) =>{
      var itemToFind = {};
      var endUrl = "/producto/getAllDescriptions";
      switch (index) {
        case 0:
          itemToFind = {
            "producDesccorta":data.toUpperCase()
          };
          endUrl = "/producto/getAllDescriptions";
        break;
        case 1:
            itemToFind = {
              "producCodbarras":data.toUpperCase()
            };
            endUrl = "/producto/getAllBarcode";
        break;
        case 2:
          itemToFind = {
            "producCodigo":data.toUpperCase()
          };
          endUrl = "/producto/getAllSku";
        break;
        default:
          itemToFind = {
            "producDesccorta":data.toUpperCase()
          };
          break;
      }
        

    var config = {
    method: 'POST',
    url: BASEURL_PRODUCTOS+endUrl,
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