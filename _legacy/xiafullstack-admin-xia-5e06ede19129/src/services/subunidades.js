import { BASEURL_PRODUCTOS,headers, headersxls, headerspdf } from "../data";
import axios from 'axios';
import download from 'downloadjs'


export const get_all_subunidades= () =>{
    //var data = JSON.stringify({"param1": user});
    var config = {
    method: 'GET',
    url: BASEURL_PRODUCTOS+'/subUnidad/getAll',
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
      var config = {
      method: 'POST',
      url: BASEURL_PRODUCTOS+'/subUnidad/save',
      headers: headers,
      data : data
      };
      
      const dataPromise = axios(config)
      .then(function (response) {
        return response.data;
      })
      .catch(function (error) {
      console.log("error al guardar subunidades")
      console.log(error);
      });
      return dataPromise;
  };

  export const _delete = (data) =>{
    var config = {
    method: 'POST',
    url: BASEURL_PRODUCTOS+'/subUnidad/remove',
    headers: headers,
    data : data
    };
    
    const dataPromise = axios(config)
    .then(function (response) {
      return response.data;
    })
    .catch(function (error) {
    console.log("error al borrar subunidades")
    console.log(error);
    });
    return dataPromise;
  };

