 import {SET_CART, SET_RESUME, SET_SNACKBAR, SET_BACKDROP, SET_ALM_MOVS_CORTE, SET_TOTALES_MOVS_CORTE,SET_ALM_MOVS_TOTALES, 
  SET_ALM_MOVS, SET_TOTALES_MOVS_RES, SET_MODAL_ARTICULOS,SET_ARTICULOS_ENCONTRADOS} from '../ActionMain';
// import { save, get_all, _delete, update, save_carga, get_stock_alm, get_movimientos } from "../../services/almacenes";
 import { getValueSplit } from "./../../Utils/Validator";
 import { _fechaini, _fechafin, _setfechafin } from "./../../Utils/Fecha";
 import { filterContain, ccyFormat, calcula_impuestos } from "./../../Utils/Utils";
 import { get_img_by_id, get_all_movs_det, get_all_gpoimpuestos_producto, busqueda_productos_options } from "./../../services/main";
 //get_img_by_id
 import {filtracionPorID, _getData, formato_Numero} from '../../Utils/Utils';
 import { options_busqueda_producto } from '../../data';
 
 
export const mapStateToProps = ({MainReducer}) => {
    // console.log(MainReducer);
    const {articulos, articulos_seleccionados, alm_mov_detalle, user, openModal,
      articulosEncontrados, alm_movimientos_totales} = MainReducer;
     return { 
         articulos, articulos_seleccionados, alm_mov_detalle, user, openModal,
         articulosEncontrados, alm_movimientos_totales 
     }
   }
   
  export const mapDispatchToProps = dispatch =>({
 
 //   handleChange_entradas(value){
 //     dispatch({
 //         type: HANDLE_CHANGE_ENTRADAS,
 //         payload: value
 //     })
 // },
 backdrop(value){
  dispatch({
    type:SET_BACKDROP,
    payload: value
    });
},

alertas(value, tipo){
  dispatch({
    type: SET_SNACKBAR,
    payload:{open:true,text:value,severity: tipo}
});
},
resetTotales(){
dispatch({
  type:SET_ALM_MOVS_TOTALES,
  payload:  {
         "grandTotal":0,
         "totales":[],    
     }
  });
},

 add_cart_subunidades(newValue, articulos_seleccionados, row){

  
  console.log("===>add_cart_subunidades");
   console.log("===>newValue", newValue);
   console.log("===>Data",articulos_seleccionados);
   console.log("===>row",row);

  let _tableArticulos = articulos_seleccionados;
  let filtrados = [];
  let _subtotal = 0;
  let _descuento = 0;
  let _total = 0;
  let _impuesto = 0;
  let _importe = 0;


  //consulta de impuestos
  var itemsImpuestos = [];
  var itemToFind = {
    "idImpuesto":newValue.idProd
  }
/*     get_all_gpoimpuestos_producto(itemToFind).then(data => {
      console.log("impuestos",data);
      
      if(data.tipo === "success"){
                
        console.log("get_all_gpoimpuestos_producto",data.value);
        console.log("impuesto",data.value.impuesto)
        if(data.value.impuesto != null){
          itemsImpuestos = data.value.impuesto;
        } */
     /*
//fin if success impuestos
}else{
                        
  dispatch({
    type: SET_SNACKBAR,
    payload:{open:true,text:"Error al consultar impuestos",severity: "error"}
  });   
}
 }) //fin consulta impuestos
.catch(err => {
  console.log(err)
 dispatch({
   type:SET_BACKDROP,
   payload: false
   });
 dispatch({
  type: SET_SNACKBAR,
  payload:{open:true,text:err,severity: "error"}
});
}); // fin catch de impuestos  */


  if(newValue.listaPrecioVO !== null){
    //articulo con precio
    console.log("articulo con precio")
 if(newValue.facConvert > 1){
   //articulo con factor de conversion
    console.log("articulo con factor de conversion")
      if(row.length !== 0 ){
     console.log("***esta en la tabla****");
     
     for (let i = 0; i < _tableArticulos.length; i++) {
      // recorremos toda la tabla
       if(_tableArticulos[i].idProd === row[0].idProd){
         console.log("encuentra item a actualizar");
         var valorSubcantidad = parseInt(_tableArticulos[i].sub_cantidad) + 1;
         console.log("subcantidad===>",_tableArticulos[i].sub_cantidad);
         console.log("valorSubcantidad===>",valorSubcantidad)
        filtrados.push({
            "idProd":_tableArticulos[i].idProd,
            "cantidad":  _tableArticulos[i].cantidad,
            "sub_cantidad":  valorSubcantidad,
            "subunidad":  _tableArticulos[i].subunidad,
            "descuento" : _tableArticulos[i].descuento,
            "error" : valorSubcantidad >= _tableArticulos[i].item.facConvert ? true : false, // _tableArticulos[i].error, 
            "img": _tableArticulos[i].img,
            "item": _tableArticulos[i].item, 
            "impuestos": _tableArticulos[i].impuestos 
          });
       //console.log("<<<<<< Esta en la tabla >>>>");
           //actualiza sub unidades
            var precio_unitario = 0;
            var csubunidad = 0;
             if(_tableArticulos[i].item.facConvert !== 0){
                precio_unitario = _tableArticulos[i].item.listaPrecioVO.precioVta / _tableArticulos[i].item.facConvert;

                  _descuento=  0;
                  //_importe  = precio_unitario;
                  _importe  = 0;
                  let calculos = calcula_impuestos(_tableArticulos[i].impuestos,precio_unitario,valorSubcantidad);
                  console.log("Resultado: ===>", calculos);
                  _subtotal= _subtotal +  calculos.base;
                  _impuesto = _impuesto + calculos.iva + calculos.ieps;
                  //_total= _importe;
                  _total= _subtotal + _impuesto;
                  /**console.log("precio_unitario",precio_unitario)
                 csubunidad = valorSubcantidad * precio_unitario;
                  console.log("csubunidad", csubunidad); 
                 //_subtotal= _subtotal + csubunidad;
                 _descuento= _descuento + 0;
               //impuestos
               //_importe  = csubunidad;  
               _importe  = 0;  
               console.log("_tableArticulos[i] entra",_tableArticulos[i]);
               _tableArticulos[i].impuestos.forEach(item => {
                 //console.log("item==>", item)
                 if(item.flag == 1){
                   //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                   _importe = _importe  + (csubunidad * ( (item.porcentaje / 100) ) );
                   console.log("Importe: ==>>>>>>>",_importe);
                 }
               });
               //_total=  _total + _importe; 
               //_impuesto = _total - _subtotal;
               _impuesto = _impuesto + _importe;
               console.log("Importe Final: ==>>>>>>>",_importe);
               //Fin impuestos
                _total= _total+csubunidad;
                _subtotal = _total - _impuesto; **/
             }
             //actualiza precio para unidades
             //var precio_unidad  = 

             _descuento=  0;
             //_importe  = precio_unitario;
             _importe  = 0;
             let calculos = calcula_impuestos(_tableArticulos[i].impuestos,_tableArticulos[i].item.listaPrecioVO.precioVta,_tableArticulos[i].cantidad);
             console.log("Resultado: ===>", calculos);
             _subtotal= _subtotal +  calculos.base;
             _impuesto = _impuesto + calculos.iva + calculos.ieps;
             //_total= _importe;
             _total= _subtotal + _impuesto ;
             /**
              var unidades_subtotal = ((_tableArticulos[i].cantidad === "" ? 0 : _tableArticulos[i].cantidad) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
            //_subtotal= _subtotal+ unidades_subtotal
            _descuento= _descuento + 0;
            
            //impuestos
            //_importe  = unidades_subtotal;  
            _importe  = 0;  
            _tableArticulos[i].impuestos.forEach(item => {
             //console.log("item==>", item)
             if(item.flag == 1){
               //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
               _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
               
             }
           });
           
           //_total= _total + _importe;  
           //_impuesto = _total - _subtotal;
           //console.log("_impuesto: ==>>>>>>>",_impuesto);
           _impuesto = _impuesto + _importe;
           //console.log("_impuesto: ==>>>>>>>",_impuesto);
        //console.log("Importe Final: ==>>>>>>>",_importe);
        //Fin impuestos*
         _total= _total + unidades_subtotal;
         //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
         //console.log("_total Final: ==>>>>>>>",_total);
         _subtotal = _total - _impuesto; **/
           //_total=  _total + _importe; 
           //_impuesto = _total - _subtotal;
           /**Fin impuestos**/
          //_total= _total+csubunidad;
           /**Fin impuestos**/
            
            //_total= _total+((_tableArticulos[i].cantidad === "" ? 0 : _tableArticulos[i].cantidad) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);

            console.log("termina editar encontrado");
       }else{
         //items que no editara
         console.log("items que no editara")
        filtrados.push(_tableArticulos[i]);
       
         //actualiza sub unidades
         var precio_unitario = 0;
         var csubunidad = 0;
           if(_tableArticulos[i].item.facConvert !== 0){
               precio_unitario = _tableArticulos[i].item.listaPrecioVO.precioVta / _tableArticulos[i].item.facConvert;
               _descuento=  0;
               //_importe  = precio_unitario;
               _importe  = 0;
               let calculos = calcula_impuestos(_tableArticulos[i].impuestos,precio_unitario,_tableArticulos[i].sub_cantidad);
               console.log("Resultado: ===>", calculos);
               _subtotal= _subtotal +  calculos.base;
               _impuesto = _impuesto + calculos.iva + calculos.ieps;
               //_total= _importe;
               _total= _subtotal + _impuesto ;
               /**csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
               //_subtotal= _subtotal + csubunidad;
               _descuento= _descuento + 0;
               //impuestos
               //_importe  = csubunidad;  
               _importe  = 0;  
               console.log("_tableArticulos[i] entra",_tableArticulos[i]);
               _tableArticulos[i].impuestos.forEach(item => {
                 //console.log("item==>", item)
                 if(item.flag == 1){
                   //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                   _importe = _importe  + (csubunidad * ( (item.porcentaje / 100) ) );
                 }
               });
               //_total=  _total + _importe; 
               //_impuesto = _total - _subtotal;
               //console.log("_impuesto: ==>>>>>>>",_impuesto);
               _impuesto = _impuesto + _importe;
               //console.log("_impuesto: ==>>>>>>>",_impuesto);
            //console.log("Importe Final: ==>>>>>>>",_importe);
            //Fin impuestos
             _total= _total + csubunidad;
             //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
             //console.log("_total Final: ==>>>>>>>",_total);
             _subtotal = _total - _impuesto; **/
               //_total=  _total + _importe; 
               //_impuesto = _total - _subtotal;
               /**Fin impuestos**/
              //_total= _total+csubunidad;
               /**Fin impuestos**/
               //_total= _total+csubunidad;
           }
           
           // calculo de unidades que no editará

           _descuento=  0;
           //_importe  = precio_unitario;
           _importe  = 0;
           let calculos = calcula_impuestos(_tableArticulos[i].impuestos,_tableArticulos[i].item.listaPrecioVO.precioVta,_tableArticulos[i].cantidad);
           console.log("Resultado: ===>", calculos);
           _subtotal= _subtotal +  calculos.base;
           _impuesto = _impuesto + calculos.iva + calculos.ieps;
           //_total= _importe;
           _total= _subtotal + _impuesto ;
           /** 
        var unidades_subtotal = (_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
         _subtotal= _subtotal + unidades_subtotal;
         _descuento= _descuento + 0;
           //impuestos
           //_importe  = unidades_subtotal;  
           _importe  = 0;  
           _tableArticulos[i].impuestos.forEach(item => {
            //console.log("item==>", item)
            if(item.flag == 1){
              //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
              _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
            }
          });
          //console.log("_impuesto: ==>>>>>>>",_impuesto);
          _impuesto = _impuesto + _importe;
          //console.log("_impuesto: ==>>>>>>>",_impuesto);
       //console.log("Importe Final: ==>>>>>>>",_importe);
       //Fin impuestos
        _total= _total + unidades_subtotal;
        //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
        //console.log("_total Final: ==>>>>>>>",_total);
        _subtotal = _total - _impuesto; **/
          //_total=  _total + _importe; 
          //_impuesto = _total - _subtotal;
          /**Fin impuestos**/
         //_total= _total+csubunidad;
          //_total= _total + _importe;  
          //_impuesto = _total - _subtotal;
          /**Fin impuestos**/
         //_total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
       }
        //Actualiza totales
            dispatch({
              type: SET_RESUME,
              payload: { subtotal: ccyFormat(_subtotal),descuento: _descuento, impuesto: ccyFormat(_impuesto), total:ccyFormat(_total)}
              });
              
              dispatch({
                type: SET_CART,
                payload: filtrados
              });
              
              dispatch({
                type:SET_BACKDROP,
                payload: false
                });

    } //fin for
    console.log("termina for ");
    }else{ // fin if fila encontrada
    console.log("no esta en la tabla");
    //articulo con factor de conversion

  

            get_img_by_id(newValue.idProd).then(data_img => {
              //busca su imagen 
              
              get_all_gpoimpuestos_producto(itemToFind).then(data => {
                console.log("impuestos",data);
                
                if(data.tipo === "success"){
                          
                  console.log("get_all_gpoimpuestos_producto",data.value);
                  console.log("impuesto",data.value.impuesto)
                  if(data.value.impuesto != null){
                    itemsImpuestos = data.value.impuesto;
                  }
            
                  if(_tableArticulos.length > 0){
                //     // tabla con datos
                  console.log("===>tabla con datos")
                  
                  var itemExist = _tableArticulos.filter(row => row['idProd'] == newValue.idProd);
                  
                  //valida que no este en la tabla
                      if (itemExist.length === 0 ) { 
                        console.log("===>no esta en la tabla");
                        for (let i = 0; i < _tableArticulos.length; i++) {
                          filtrados.push(_tableArticulos[i]);
                            // actualiza totales para los que estan en la tabla
                            
                            var precio_unitario = 0;
                            var csubunidad = 0;
                            if(_tableArticulos[i].item.facConvert !== 0){
                                //calculo de importes para subunidades
                                precio_unitario = _tableArticulos[i].item.listaPrecioVO.precioVta / _tableArticulos[i].item.facConvert;
                                _descuento=  0;
                                //_importe  = precio_unitario;
                                _importe  = 0;
                                let calculos = calcula_impuestos(_tableArticulos[i].impuestos,precio_unitario,_tableArticulos[i].sub_cantidad);
                                console.log("Resultado: ===>", calculos);
                                _subtotal= _subtotal +  calculos.base;
                                _impuesto = _impuesto + calculos.iva + calculos.ieps;
                                //_total= _importe;
                                _total= _subtotal + _impuesto ;
                                
                                /**csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                                _subtotal= _subtotal + csubunidad;
                                _descuento= _descuento + 0;
                                
                                //impuestos
                                 //_importe  = csubunidad;  
                                 _importe  = 0;  
                                 console.log("_tableArticulos[i] entra",_tableArticulos[i]);
                                 _tableArticulos[i].impuestos.forEach(item => {
                                  //console.log("item==>", item)
                                  if(item.flag == 1){
                                    //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                                    _importe = _importe  + (csubunidad * ( (item.porcentaje / 100) ) );
                                    
                                  }
                                });
                                //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                _impuesto = _impuesto + _importe;
                                //console.log("_impuesto: ==>>>>>>>",_impuesto);
                             //console.log("Importe Final: ==>>>>>>>",_importe);
                             //Fin impuestos
                              _total= _total + csubunidad;
                              //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                              //console.log("_total Final: ==>>>>>>>",_total);
                              _subtotal = _total - _impuesto; **/
                                //_total=  _total + _importe; 
                                //_impuesto = _total - _subtotal;
                                /**Fin impuestos**/
                               //_total= _total+csubunidad;
                                //_total=  _total + _importe; 
                                //_impuesto = _total - _subtotal;
                                /**Fin impuestos**/
                                //_total= _total+csubunidad;
                            }

                            //calculo de importes para unidades
                            _descuento=  0;
                            //_importe  = precio_unitario;
                            _importe  = 0;
                            let calculos = calcula_impuestos(_tableArticulos[i].impuestos,_tableArticulos[i].item.listaPrecioVO.precioVta,_tableArticulos[i].cantidad);
                            console.log("Resultado: ===>", calculos);
                            _subtotal= _subtotal +  calculos.base;
                            _impuesto = _impuesto + calculos.iva + calculos.ieps;
                            //_total= _importe;
                            _total= _subtotal + _impuesto ;
                            /**var unidades_subtotal = (_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                            //_subtotal= _subtotal+ unidades_subtotal;
                            _descuento= _descuento + 0;
                              
                             //impuestos
                                 //_importe  = unidades_subtotal;
                                 _importe  = 0;  
                                 _tableArticulos[i].impuestos.forEach(item => {
                                  //console.log("item==>", item)
                                  if(item.flag == 1){
                                    _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
                                  }
                                });
                                //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                _impuesto = _impuesto + _importe;
                                //console.log("_impuesto: ==>>>>>>>",_impuesto);
                             //console.log("Importe Final: ==>>>>>>>",_importe);
                             //Fin impuestos
                              _total= _total + unidades_subtotal;
                              //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                              //console.log("_total Final: ==>>>>>>>",_total);
                              _subtotal = _total - _impuesto; **/
                                //_total=  _total + _importe; 
                                //_impuesto = _total - _subtotal;
                                /**Fin impuestos**/
                               //_total= _total+csubunidad;
                                //_total= _total + _importe;  
                                //_impuesto = _total - _subtotal;
                                /**Fin impuestos**/
                            //_total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                        } //fin for
                        
                        filtrados.push(
                                  {
                                    "idProd":newValue.idProd,
                                    "cantidad":  0,
                                    "sub_cantidad":  parseInt(1),
                                    "subunidad":  false,
                                    "descuento" : 0,
                                    "error" : false, 
                                    "img": data_img == null ? [] : data_img.luImagenVO,
                                    "item": newValue, 
                                    "impuestos": itemsImpuestos 
                                  }
                                  );
                                  
                                  //actualiza sub unidades
                                    var precio_unitario = 0;
                                    var csubunidad = 0;
                                    if(newValue.facConvert !== 0){
                                        
                                        precio_unitario = newValue.listaPrecioVO.precioVta / newValue.facConvert;
                                        _descuento=  0;
                                          //_importe  = precio_unitario;
                                          _importe  = 0;
                                          let calculos = calcula_impuestos(itemsImpuestos,precio_unitario,1);
                                          console.log("Resultado: ===>", calculos);
                                          _subtotal= _subtotal +  calculos.base;
                                          _impuesto = _impuesto + calculos.iva + calculos.ieps;
                                          //_total= _importe;
                                          _total= _subtotal + _impuesto ;
                                        /** 
                                        console.log("precio_unitario",precio_unitario)
                                        csubunidad = precio_unitario;
                                        console.log("csubunidad", csubunidad); 
                                        //_subtotal=  _subtotal + csubunidad;
                                        _descuento=  _descuento + 0;
                                        //impuestos
                                          //_importe  = precio_unitario;
                                          _importe  = 0;
                                          itemsImpuestos.forEach(item => {
                                            console.log("item", item)
                                            if(item.flag == 1){
                                              console.log("itemImpuesto",item.porcentaje);
                                              //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                                              _importe = _importe  + (precio_unitario * ( (item.porcentaje / 100) ) );
                                              
                                            }
                                          });
                                          //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                          _impuesto = _impuesto + _importe;
                                          //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                       //console.log("Importe Final: ==>>>>>>>",_importe);
                                       //Fin impuestos
                                        _total= _total + precio_unitario;
                                        //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                                        //console.log("_total Final: ==>>>>>>>",_total);
                                        _subtotal = _total - _impuesto; **/
                                          //_total=  _total + _importe; 
                                          //_impuesto = _total - _subtotal;
                                          /**Fin impuestos**/
                                         //_total= _total+csubunidad;
                                          //_total= _total + _importe;  
                                          //_impuesto = _total - _subtotal;
                                          /**Fin impuestos**/
                                        //_total= _total + csubunidad;
                                    }
                              
                              
                      }else{
                      console.log("===>si  esta en la tabla");
              
                        for (let i = 0; i < _tableArticulos.length; i++) {
                          if(_tableArticulos[i].idProd === newValue.idProd){
                            //actualiza encontrado
                            
                            filtrados.push(
                                              {
                                                "idProd":newValue.idProd,
                                                "cantidad":  _tableArticulos[i].cantidad,
                                                "sub_cantidad":  parseInt(_tableArticulos[i].sub_cantidad) + 1,
                                                "subunidad":  _tableArticulos[i].subunidad,
                                                "descuento" : _tableArticulos[i].descuento,
                                                "error" : _tableArticulos[i].error, 
                                                "img": _tableArticulos[i].img,
                                                "item": _tableArticulos[i].item, 
                                                "impuestos": itemsImpuestos 
                                              }
                                              );
                                              
                                              
                                              //actualiza sub unidades
                                              var precio_unitario = 0;
                                              var csubunidad = 0;
                                                if(_tableArticulos[i].item.facConvert !== 0){
                                                    precio_unitario = _tableArticulos[i].item.listaPrecioVO.precioVta / _tableArticulos[i].item.facConvert;
                                                      _descuento=  0;
                                                      //_importe  = precio_unitario;
                                                      _importe  = 0;
                                                      let calculos = calcula_impuestos(_tableArticulos[i].impuestos,precio_unitario,_tableArticulos[i].sub_cantidad);
                                                      console.log("Resultado: ===>", calculos);
                                                      _subtotal= _subtotal +  calculos.base;
                                                      _impuesto = _impuesto + calculos.iva + calculos.ieps;
                                                      //_total= _importe;
                                                      _total= _subtotal + _impuesto ;
                                                      console.log("*******Item a Editar  / Encontrado0*********");
                                                    /** 
                                                    csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                                                    //_subtotal= _subtotal + csubunidad;
                                                    _descuento= _descuento + 0;
                                                    //impuestos
                                                        //_importe  = csubunidad;  
                                                        _importe  = 0;  
                                                        console.log("_tableArticulos[i] entra",_tableArticulos[i]);
                                                        _tableArticulos[i].impuestos.forEach(item => {
                                                          //console.log("item==>", item)
                                                          if(item.flag == 1){
                                                            //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                                                            _importe = _importe  + (csubunidad * ( (item.porcentaje / 100) ) );                                                            
                                                          }
                                                        });
                                                        //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                                        _impuesto = _impuesto + _importe;
                                                        //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                                     //console.log("Importe Final: ==>>>>>>>",_importe);
                                                     //Fin impuestos
                                                      _total= _total + csubunidad;
                                                      //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                                                      //console.log("_total Final: ==>>>>>>>",_total);
                                                      _subtotal = _total - _impuesto; **/
                                                        //_total=  _total + _importe; 
                                                        //_impuesto = _total - _subtotal;
                                                        /**Fin impuestos**/
                                                       //_total= _total+csubunidad;
                                                        //_total=  _total + _importe; 
                                                        //_impuesto = _total - _subtotal;
                                                        /**Fin impuestos**/
                                                    //_total= _total+csubunidad;
                                                }
              
                                  // actualiza unidades
                                  _descuento=  0;
                                  //_importe  = precio_unitario;
                                  _importe  = 0;
                                  let calculos = calcula_impuestos(_tableArticulos[i].impuestos,_tableArticulos[i].item.listaPrecioVO.precioVta,_tableArticulos[i].cantidad);
                                  console.log("Resultado: ===>", calculos);
                                  _subtotal= _subtotal +  calculos.base;
                                  _impuesto = _impuesto + calculos.iva + calculos.ieps;
                                  //_total= _importe;
                                  _total= _subtotal + _impuesto ;
                                  /**
                                  var unidades_subtotal = ((parseInt(_tableArticulos[i].cantidad) +1 ) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                                  _subtotal= _subtotal+ unidades_subtotal;
                                  _descuento= _descuento + 0;
                                   // impuestos
                                 ///_importe  = unidades_subtotal;  
                                 _importe  = 0;  
                                 _tableArticulos[i].impuestos.forEach(item => {
                                  //console.log("item==>", item)
                                  if(item.flag == 1){
                                    //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                                    _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
                                    
                                  }
                                });
                                //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                _impuesto = _impuesto + _importe;
                                //console.log("_impuesto: ==>>>>>>>",_impuesto);
                             //console.log("Importe Final: ==>>>>>>>",_importe);
                             // Fin impuestos
                              _total= _total + unidades_subtotal;
                              //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                              //console.log("_total Final: ==>>>>>>>",_total);
                              _subtotal = _total - _impuesto; **/
                                //_total=  _total + _importe; 
                                //_impuesto = _total - _subtotal;
                                /**Fin impuestos**/
                               //_total= _total+csubunidad;
                                //_total= _total + _importe;  
                                //_impuesto = _total - _subtotal;
                                /**Fin impuestos**/
                                //_total= _total+((parseInt(_tableArticulos[i].cantidad) + 1 ) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                                          
                          } else{
                            //actualiza los que no coinciden
                            filtrados.push(_tableArticulos[i]);
                            //actualiza subunidades     
                            var precio_unitario = 0;
                            var csubunidad = 0;
                            if(_tableArticulos[i].item.facConvert !== 0){
                              precio_unitario = _tableArticulos[i].item.listaPrecioVO.precioVta / _tableArticulos[i].item.facConvert;
                                
                                         _descuento=  0;
                                          //_importe  = precio_unitario;
                                          _importe  = 0;
                                          let calculos = calcula_impuestos(_tableArticulos[i].impuestos,precio_unitario,_tableArticulos[i].sub_cantidad);
                                          console.log("Resultado: ===>", calculos);
                                          _subtotal= _subtotal +  calculos.base;
                                          _impuesto = _impuesto + calculos.iva + calculos.ieps;
                                          //_total= _importe;
                                          _total= _subtotal + _impuesto ;
                                          console.log("*******Item Que no Editara / Encontrado0*********");
                              /**
                              csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                                //_subtotal= _subtotal + csubunidad;
                                _descuento= _descuento + 0;
                                 //impuestos
                                 //_importe  = csubunidad;  
                                 _importe  = 0;  
                                 console.log("_tableArticulos[i] entra",_tableArticulos[i]);
                                 _tableArticulos[i].impuestos.forEach(item => {
                                   //console.log("item==>", item)
                                   if(item.flag == 1){
                                     //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                                     _importe = _importe  + (csubunidad * ( (item.porcentaje / 100) ) );
                                     
                                   }
                                 });
                                 console.log("_impuesto: ==>>>>>>>",_impuesto);
                                 _impuesto = _impuesto + _importe;
                                 //console.log("_impuesto: ==>>>>>>>",_impuesto);
                              //console.log("Importe Final: ==>>>>>>>",_importe);
                              //Fin impuestos
                               _total= _total + csubunidad;
                               //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                               //console.log("_total Final: ==>>>>>>>",_total);
                               _subtotal = _total - _impuesto; **/
                                 //_total=  _total + _importe; 
                                 //_impuesto = _total - _subtotal;
                                 /**Fin impuestos**/
                                //_total= _total+csubunidad;
                                 //_total=  _total + _importe; 
                                 //_impuesto = _total - _subtotal;
                                 /**Fin impuestos**/
                                //_total= _total+csubunidad;
                            }
                            
                            // actualiza totales
                            _descuento=  0;
                            //_importe  = precio_unitario;
                            _importe  = 0;
                            let calculos = calcula_impuestos(_tableArticulos[i].impuestos,_tableArticulos[i].item.listaPrecioVO.precioVta,_tableArticulos[i].cantidad);
                            console.log("Resultado: ===>", calculos);
                            _subtotal= _subtotal +  calculos.base;
                            _impuesto = _impuesto + calculos.iva + calculos.ieps;
                            //_total= _importe;
                            _total= _subtotal + _impuesto ;
                                /** var unidades_subtotal = (_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                                //_subtotal= _subtotal+ unidades_subtotal;
                                  _descuento= _descuento + 0;
                                   //impuestos
                                 //_importe  = unidades_subtotal;  
                                 _importe  = 0;  
                                 _tableArticulos[i].impuestos.forEach(item => {
                                  //console.log("item==>", item)
                                  if(item.flag == 1){
                                    //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                                    _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
                                    
                                  }
                                });
                                //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                _impuesto = _impuesto + _importe;
                                //console.log("_impuesto: ==>>>>>>>",_impuesto);
                             //console.log("Importe Final: ==>>>>>>>",_importe);
                             //Fin impuestos
                              _total= _total + unidades_subtotal;
                              //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                              //console.log("_total Final: ==>>>>>>>",_total);
                              _subtotal = _total - _impuesto; **/
                                //_total=  _total + _importe; 
                                //_impuesto = _total - _subtotal;
                                /**Fin impuestos**/
                               //_total= _total+csubunidad;
                                //_total= _total + _importe;  
                                //_impuesto = _total - _subtotal;
                                /**Fin impuestos**/
                                //_total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                          }
              
                        }
                      }
              
                  
              
              
                  }else{  // fin if  tabla con datos  - else tabla vacia
                //   //  tabla vacia
                  console.log("===>tabla vacia sin ningun registro")
                       
                        
                            //1 >=value[0].facConvert ? parseInt(0) : parseInt(1),
                                    filtrados.push(
                                      {
                                        "idProd":newValue.idProd,
                                        "cantidad":  0,
                                        "sub_cantidad":  1,
                                        "subunidad":  false,
                                        "descuento" : 0,
                                        "error" : 1 >= newValue.facConvert ? true : false, 
                                        "img": data_img == null ? [] : data_img.luImagenVO,
                                        "item": newValue,
                                        "impuestos": itemsImpuestos 
                                      }
                                      );
                                      
                                    
                                      //actualiza sub unidades
                                      var precio_unitario = 0;
                                      var csubunidad = 0;
                                      if(newValue.facConvert !== 0){
                                          
                                          precio_unitario = newValue.listaPrecioVO.precioVta / newValue.facConvert;
                                          //console.log("precio_unitario XXX",precio_unitario);
                                          //csubunidad = precio_unitario;
                                          
                                          //console.log("csubunidad XXX", csubunidad); 
                                          //_subtotal= csubunidad;
                                          _descuento=  0;
                                          //_importe  = precio_unitario;
                                          _importe  = 0;
                                          let calculos = calcula_impuestos(itemsImpuestos,precio_unitario,1);
                                          console.log("Resultado: ===>", calculos);
                                          _subtotal= _subtotal +  calculos.base;
                                          _impuesto = _impuesto + calculos.iva + calculos.ieps;
                                          //_total= _importe;
                                          _total= _subtotal + _impuesto ;
                                          //_subtotal = _total - _impuesto;



                                          /*
                                          itemsImpuestos.forEach(item => {
                                            console.log("item", item)
                                            if(item.flag == 1){
                                              console.log("itemImpuesto",item.porcentaje);
                                              //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                                              console.log("_importe",_importe)
                                              _importe = _importe  + (precio_unitario * ( (item.porcentaje / 100) ) );
                                              console.log("(precio_unitario * ( (item.porcentaje / 100) ) )",(precio_unitario * ( (item.porcentaje / 100) ) ))

                                              console.log("(precio_unitario * ( (item.porcentaje / 100) ) )",(precio_unitario * ( (item.porcentaje / 100) ) )) 
                                            }
                                          });
                                          */
                                          //_impuesto = _importe - _subtotal;
                                          // _impuesto = _importe;
                                          // //_total= _importe;
                                          // _total= precio_unitario;
                                          // _subtotal = _total - _impuesto;
                                      }
                                  
                                      //flag: 1
                                      //porcentaje: 10.58
                                      
                       
                } // fin else tabla vacia
              
              //Actualiza totales
              
                dispatch({
                  type: SET_RESUME,
                  payload: { subtotal: ccyFormat(_subtotal),descuento: _descuento, impuesto: ccyFormat(_impuesto) ,total:ccyFormat(_total)}
              });
              
              dispatch({
                type: SET_CART,
                payload: filtrados
              });
              
              dispatch({
                type:SET_BACKDROP,
                payload: false
                });
              

                
                               //fin if success impuestos
                              }else{
                                                
                                dispatch({
                                  type: SET_SNACKBAR,
                                  payload:{open:true,text:"Error al consultar impuestos",severity: "error"}
                                });   
                              }
                              }) //fin consulta impuestos
                              .catch(err => {
                                console.log(err)
                              dispatch({
                                type:SET_BACKDROP,
                                payload: false
                                });
                              dispatch({
                                type: SET_SNACKBAR,
                                payload:{open:true,text:err,severity: "error"}
                              });
                              }); // fin catch de impuestos  
              
              }) //fin consulta img
              .catch(err => {
                // console.log(err)
                dispatch({
                  type:SET_BACKDROP,
                  payload: false
                  });
              }) // fin catch de img 

  } //fin if else fila encontrada

}else{
  //articulo sin factor de conversion

  if(row.length !== 0 ){
    console.log("esta en la tabla XD");
    for (let i = 0; i < _tableArticulos.length; i++) {
      // recorremos toda la tabla
       if(_tableArticulos[i].idProd === row[0].idProd){
         console.log("encuentra item a actualizar");
         var valorCantidad = parseInt(_tableArticulos[i].cantidad) + 1;
         
         console.log("valorCantidad===>",valorCantidad)
        filtrados.push({
            "idProd":_tableArticulos[i].idProd,
            "cantidad": valorCantidad,
            "sub_cantidad":  0,
            "subunidad":  0,
            "descuento" : _tableArticulos[i].descuento,
            "error" :  false, // _tableArticulos[i].error, 
            "img": _tableArticulos[i].img,
            "item": _tableArticulos[i].item, 
            "impuestos": _tableArticulos[i].impuestos 
          });
       
           //actualiza sub unidades


            // var precio_unitario = 0;
            // var csubunidad = 0;
            //  if(_tableArticulos[i].item[0].facConvert !== 0){
            //     precio_unitario = _tableArticulos[i].item[0].listaPrecioVO.precioVta / _tableArticulos[i].item[0].facConvert;
            //       console.log("precio_unitario",precio_unitario)
            //      csubunidad = valorSubcantidad * precio_unitario;
            //       console.log("csubunidad", csubunidad); 
            //      _subtotal= _subtotal + csubunidad;
            //      _descuento= _descuento + 0;
            //      _total= _total+csubunidad;
            //  }
             // actualiza unidades
             _descuento=  0;
             //_importe  = precio_unitario;
             _importe  = 0;
             let calculos = calcula_impuestos(_tableArticulos[i].impuestos,_tableArticulos[i].item.listaPrecioVO.precioVta,valorCantidad);
             console.log("Resultado: ===>", calculos);
             _subtotal= _subtotal +  calculos.base;
             _impuesto = _impuesto + calculos.iva + calculos.ieps;
             //_total= _importe;
             _total= _subtotal + _impuesto ;
             /**
             var unidades_subtotal = ((parseInt(_tableArticulos[i].cantidad) +1 ) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
             //_subtotal= _subtotal+ unidades_subtotal;
             _descuento= _descuento + 0;
              //impuestos
              //_importe  = unidades_subtotal;  
              _importe  = 0;
              _tableArticulos[i].impuestos.forEach(item => {
                //console.log("item==>", item)
                if(item.flag == 1){
                  //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                  _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
                  
                }
              });
              //console.log("_impuesto: ==>>>>>>>",_impuesto);
                  _impuesto = _impuesto + _importe;
                  //console.log("_impuesto: ==>>>>>>>",_impuesto);
               //console.log("Importe Final: ==>>>>>>>",_importe);
               //Fin impuestos
                _total= _total + unidades_subtotal;
                //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                //console.log("_total Final: ==>>>>>>>",_total);
                _subtotal = _total - _impuesto; **/
                  //_total=  _total + _importe; 
                  //_impuesto = _total - _subtotal;
                  /**Fin impuestos**/
                 //_total= _total+csubunidad;
              //_total= _total + _importe;  
              //_impuesto = _total - _subtotal;
              /**Fin impuestos**/
            //_total= _total+((parseInt(_tableArticulos[i].cantidad) + 1 ) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
            // _subtotal= _subtotal+((_tableArticulos[i].cantidad === "" ? 0 : _tableArticulos[i].cantidad) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
            // _descuento= _descuento + 0;
            // _total= _total+((_tableArticulos[i].cantidad === "" ? 0 : _tableArticulos[i].cantidad) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
            console.log("termina editar encontrado");
       }else{
         //items que no editara
         console.log("items que no editara")
        filtrados.push(_tableArticulos[i]);
       
         //actualiza sub unidades
         var precio_unitario = 0;
         var csubunidad = 0;
           if(_tableArticulos[i].item.facConvert !== 0){
               precio_unitario = _tableArticulos[i].item.listaPrecioVO.precioVta / _tableArticulos[i].item.facConvert;
               _descuento=  0;
               //_importe  = precio_unitario;
               _importe  = 0;
               let calculos = calcula_impuestos(_tableArticulos[i].impuestos,precio_unitario,_tableArticulos[i].sub_cantidad);
               console.log("Resultado: ===>", calculos);
               _subtotal= _subtotal +  calculos.base;
               _impuesto = _impuesto + calculos.iva + calculos.ieps;
               //_total= _importe;
               _total= _subtotal + _impuesto ;

               /** 
               csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
               //_subtotal= _subtotal + csubunidad;
               _descuento= _descuento + 0;
               //impuestos
                //_importe  = csubunidad;  
                _importe  = 0;  
                console.log("_tableArticulos[i] entra",_tableArticulos[i]);
                _tableArticulos[i].impuestos.forEach(item => {
                //console.log("item==>", item)
                if(item.flag == 1){
                  //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                  _importe = _importe  + (csubunidad * ( (item.porcentaje / 100) ) );
                  
                }
              });
              
              //console.log("_impuesto: ==>>>>>>>",_impuesto);
                  _impuesto = _impuesto + _importe;
                //  console.log("_impuesto: ==>>>>>>>",_impuesto);
               //console.log("Importe Final: ==>>>>>>>",_importe);
               //Fin impuestos
                _total= _total + csubunidad;
                //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                //console.log("_total Final: ==>>>>>>>",_total);
                _subtotal = _total - _impuesto; **/
                  //_total=  _total + _importe; 
                  //_impuesto = _total - _subtotal;
                  /**Fin impuestos**/
                 //_total= _total+csubunidad;
              //_total=  _total + _importe; 
              //_impuesto = _total - _subtotal;
              /**Fin impuestos**/
               //_total= _total+csubunidad;
           }
           //Update unidades
           _descuento=  0;
           //_importe  = precio_unitario;
           _importe  = 0;
           let calculos = calcula_impuestos(_tableArticulos[i].impuestos,_tableArticulos[i].item.listaPrecioVO.precioVta,_tableArticulos[i].cantidad);
           console.log("Resultado: ===>", calculos);
           _subtotal= _subtotal +  calculos.base;
           _impuesto = _impuesto + calculos.iva + calculos.ieps;
           //_total= _importe;
           _total= _subtotal + _impuesto ;
         /**var unidades_subtotal = (_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
           //_subtotal= _subtotal + unidades_subtotal;
         _descuento= _descuento + 0;
           //impuestos
           //_importe  = unidades_subtotal;  
           _importe  = 0; 
           _tableArticulos[i].impuestos.forEach(item => {
             //console.log("item==>", item)
             if(item.flag == 1){
               //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
               _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
             }
           });
                  //console.log("_impuesto: ==>>>>>>>",_impuesto);
                  _impuesto = _impuesto + _importe;
                  //console.log("_impuesto: ==>>>>>>>",_impuesto);
               //console.log("Importe Final: ==>>>>>>>",_importe);
               //Fin impuestos
                _total= _total + unidades_subtotal;
                //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                //console.log("_total Final: ==>>>>>>>",_total);
                _subtotal = _total - _impuesto; **/
                  //_total=  _total + _importe; 
                  //_impuesto = _total - _subtotal;
                  /**Fin impuestos**/
                 //_total= _total+csubunidad;
           //_total= _total + _importe;  
           //_impuesto = _total - _subtotal;
           /**Fin impuestos**/
         //_total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
       }
        //Actualiza totales
            dispatch({
              type: SET_RESUME,
              payload: { subtotal: ccyFormat(_subtotal),descuento: _descuento, impuesto: ccyFormat(_impuesto),total:ccyFormat(_total)}
              });
              
              dispatch({
                type: SET_CART,
                payload: filtrados
              });
              
              dispatch({
                type:SET_BACKDROP,
                payload: false
                });

    } //fin for
    console.log("termina for ");
    /* console.log("esta en la tabla");
    
    for (let i = 0; i < _tableArticulos.length; i++) {
     // recorremos toda la tabla
      if(_tableArticulos[i].idProd === row[0].idProd){
        console.log("encuentra item a actualizar");
        var valorSubcantidad = parseInt(_tableArticulos[i].sub_cantidad) + 1;
        console.log("subcantidad===>",_tableArticulos[i].sub_cantidad);
        console.log("valorSubcantidad===>",valorSubcantidad)
       filtrados.push({
           "idProd":_tableArticulos[i].idProd,
           "cantidad":  _tableArticulos[i].cantidad,
           "sub_cantidad":  valorSubcantidad,
           "subunidad":  _tableArticulos[i].subunidad,
           "descuento" : _tableArticulos[i].descuento,
           "error" : valorSubcantidad >= _tableArticulos[i].item[0].facConvert ? true : false, // _tableArticulos[i].error, 
           "img": _tableArticulos[i].img,
           "item": _tableArticulos[i].item 
         });
      
          //actualiza sub unidades
           var precio_unitario = 0;
           var csubunidad = 0;
            if(_tableArticulos[i].item[0].facConvert !== 0){
               precio_unitario = _tableArticulos[i].item[0].listaPrecioVO.precioVta / _tableArticulos[i].item[0].facConvert;
                 console.log("precio_unitario",precio_unitario)
                csubunidad = valorSubcantidad * precio_unitario;
                 console.log("csubunidad", csubunidad); 
                _subtotal= _subtotal + csubunidad;
                _descuento= _descuento + 0;
                _total= _total+csubunidad;
            }
           _subtotal= _subtotal+((_tableArticulos[i].cantidad === "" ? 0 : _tableArticulos[i].cantidad) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
           _descuento= _descuento + 0;
           _total= _total+((_tableArticulos[i].cantidad === "" ? 0 : _tableArticulos[i].cantidad) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
           console.log("termina editar encontrado");
      }else{
        //items que no editara
        console.log("items que no editara")
       filtrados.push(_tableArticulos[i]);
      
        //actualiza sub unidades
        var precio_unitario = 0;
        var csubunidad = 0;
          if(_tableArticulos[i].item[0].facConvert !== 0){
              precio_unitario = _tableArticulos[i].item[0].listaPrecioVO.precioVta / _tableArticulos[i].item[0].facConvert;
              csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
              _subtotal= _subtotal + csubunidad;
              _descuento= _descuento + 0;
              _total= _total+csubunidad;
          }
        _subtotal= _subtotal+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
        _descuento= _descuento + 0;
        _total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
      }
       //Actualiza totales
           dispatch({
             type: SET_RESUME,
             payload: { subtotal: getValueSplit(_subtotal),descuento: _descuento, total:getValueSplit(_total)}
             });
             
             dispatch({
               type: SET_CART,
               payload: filtrados
             });
             
             dispatch({
               type:SET_BACKDROP,
               payload: false
               });

   } //fin for
   console.log("termina for "); */
 }else{ // fin if fila encontrada
   console.log("no esta en la tabla");

   /*     get_all_gpoimpuestos_producto(itemToFind).then(data => {
      console.log("impuestos",data);
      
      if(data.tipo === "success"){
                
        console.log("get_all_gpoimpuestos_producto",data.value);
        console.log("impuesto",data.value.impuesto)
        if(data.value.impuesto != null){
          itemsImpuestos = data.value.impuesto;
        } */

   get_img_by_id(newValue.idProd).then(data_img => {
     //busca su imagen 
     
     get_all_gpoimpuestos_producto(itemToFind).then(data => {
      console.log("impuestos",data);
      
      if(data.tipo === "success"){
                
        console.log("get_all_gpoimpuestos_producto",data.value);
        console.log("impuesto",data.value.impuesto)
        if(data.value.impuesto != null){
          itemsImpuestos = data.value.impuesto;
        }
    
         if(_tableArticulos.length > 0){
       //     // tabla con datos
         console.log("===>tabla con datos")
         // console.log("===>no esta en la tabla");
         for (let i = 0; i < _tableArticulos.length; i++) {
          filtrados.push(_tableArticulos[i]);
            // console.log("_tableArticulos[i]",  _tableArticulos[i])
            // actualiza totales para los que estan en la tabla
            
            var precio_unitario = 0;
            var csubunidad = 0;
             if(_tableArticulos[i].item.facConvert !== 0){
                // console.log("====>factor con dato") 
                // console.log("_tableArticulos[i]",_tableArticulos[i])
                // console.log("precio venta", _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                // console.log("factor", _tableArticulos[i].item[0].facConvert);
                precio_unitario = _tableArticulos[i].item.listaPrecioVO.precioVta / _tableArticulos[i].item.facConvert;
                _descuento=  0;
                //_importe  = precio_unitario;
                _importe  = 0;
                let calculos = calcula_impuestos(_tableArticulos[i].impuestos,precio_unitario,_tableArticulos[i].sub_cantidad);
                console.log("Resultado: ===>", calculos);
                _subtotal= _subtotal +  calculos.base;
                _impuesto = _impuesto + calculos.iva + calculos.ieps;
                //_total= _importe;
                _total= _subtotal + _impuesto ;
                // console.log("precio_unitario",precio_unitario)
                /**csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                // console.log("csubunidad", csubunidad); 
                //_subtotal= _subtotal + csubunidad;
                _descuento= _descuento + 0;
                //impuestos
                //_importe  = csubunidad;  
                _importe  = 0;  
                console.log("_tableArticulos[i] entra",_tableArticulos[i]);
                _tableArticulos[i].impuestos.forEach(item => {
                 //console.log("item==>", item)
                 if(item.flag == 1){
                   //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                   _importe = _importe  + (csubunidad * ( (item.porcentaje / 100) ) );
                   
                 }
               });
               //console.log("_impuesto: ==>>>>>>>",_impuesto);
               _impuesto = _impuesto + _importe;
               //console.log("_impuesto: ==>>>>>>>",_impuesto);
            //console.log("Importe Final: ==>>>>>>>",_importe);
            //Fin impuestos
             _total= _total + csubunidad;
             //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
             //console.log("_total Final: ==>>>>>>>",_total);
             _subtotal = _total - _impuesto; **/
               //_total=  _total + _importe; 
               //_impuesto = _total - _subtotal;
               /**Fin impuestos**/
              //_total= _total+csubunidad;
               //_total=  _total + _importe; 
              // _impuesto = _total - _subtotal;
               /**Fin impuestos**/
                //_total= _total+csubunidad;
             }
             //unidades
             _descuento=  0;
             //_importe  = precio_unitario;
             _importe  = 0;
             let calculos = calcula_impuestos(_tableArticulos[i].impuestos,_tableArticulos[i].item.listaPrecioVO.precioVta,_tableArticulos[i].cantidad);
             console.log("Resultado: ===>", calculos);
             _subtotal= _subtotal +  calculos.base;
             _impuesto = _impuesto + calculos.iva + calculos.ieps;
             //_total= _importe;
             _total= _subtotal + _impuesto ;
             /**
             var unidades_subtotal = (_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
             //_subtotal= _subtotal+ unidades_subtotal;
             _descuento= _descuento + 0;
               //impuestos
               //_importe  = unidades_subtotal; 
               _importe  = 0;  
               _tableArticulos[i].impuestos.forEach(item => {
                //console.log("item==>", item)
                if(item.flag == 1){
                  //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                  _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
                  
                }
              });
              //console.log("_impuesto: ==>>>>>>>",_impuesto);
              _impuesto = _impuesto + _importe;
              //console.log("_impuesto: ==>>>>>>>",_impuesto);
           //console.log("Importe Final: ==>>>>>>>",_importe);
           //Fin impuestos
            _total= _total + unidades_subtotal;
            //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
            //console.log("_total Final: ==>>>>>>>",_total);
            _subtotal = _total - _impuesto; **/
              //_total=  _total + _importe; 
              //_impuesto = _total - _subtotal;
              /**Fin impuestos**/
             //_total= _total+csubunidad;
              //_total= _total + _importe;  
              //_impuesto = _total - _subtotal;
              /**Fin impuestos**/
             //_total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
        } //fin for
        //filtrados.push(articulos_seleccionados);
        filtrados.push(
                  {
                    "idProd":newValue.idProd,
                    "cantidad":  1,
                    "sub_cantidad":  0,
                    "subunidad":  false,
                    "descuento" : 0,
                    "error" : false, 
                    "img": data_img == null ? [] : data_img.luImagenVO,
                    "item": newValue, 
                    "impuestos": itemsImpuestos 
                  }
                  );
                  // // console.log("cantidad==>",value[0].cantidad)
                  // // console.log("precioVta==>",value[0].listaPrecioVO.precioVta)
                  // // actualiza totales 
                  //precio_unitario = value[0].listaPrecioVO.precioVta / value[0].facConvert;
                  _descuento=  0;
                  //_importe  = precio_unitario;
                  _importe  = 0;
                  let calculos = calcula_impuestos(itemsImpuestos,newValue.listaPrecioVO.precioVta,1);
                  console.log("Resultado: ===>", calculos);
                  _subtotal= _subtotal +  calculos.base;
                  _impuesto = _impuesto + calculos.iva + calculos.ieps;
                  //_total= _importe;
                  _total= _subtotal + _impuesto ;
                  /**
                  var unidades_subtotal = 1 * (value[0].listaPrecioVO.precioVta);

                  _subtotal= _subtotal+ unidades_subtotal
                  _descuento= _descuento + 0;
                  //impuestos
                  //_importe  = unidades_subtotal;
                  _importe  = 0;
                  itemsImpuestos.forEach(item => {
                    console.log("item", item)
                    if(item.flag == 1){
                      console.log("itemImpuesto",item.porcentaje);
                      //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                      _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
                      
                    }
                  });
                  //console.log("_impuesto: ==>>>>>>>",_impuesto);
                  _impuesto = _impuesto + _importe;
                  //console.log("_impuesto: ==>>>>>>>",_impuesto);
               //console.log("Importe Final: ==>>>>>>>",_importe);
               //Fin impuestos
                _total= _total + unidades_subtotal;
                //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                //console.log("_total Final: ==>>>>>>>",_total);
                _subtotal = _total - _impuesto; **/
                  //_total=  _total + _importe; 
                  //_impuesto = _total - _subtotal;
                  /**Fin impuestos**/
                 //_total= _total+csubunidad;
                  //_total= _total + _importe;  
                  //_impuesto = _total - _subtotal;
                  /**Fin impuestos**/
                 //_total= _total+(value[0].listaPrecioVO.precioVta);
         /* var itemExist = _tableArticulos.filter(row => row['idProd'] == value[0].idProd);
         
         //valida que no este en la tabla
             if (itemExist.length === 0 ) { 
                console.log("===>no esta en la tabla");
               for (let i = 0; i < _tableArticulos.length; i++) {
                 filtrados.push(_tableArticulos[i]);
                   // actualiza totales para los que estan en la tabla
                   
                   var precio_unitario = 0;
                   var csubunidad = 0;
                    if(_tableArticulos[i].item[0].facConvert !== 0){
                       precio_unitario = _tableArticulos[i].item[0].listaPrecioVO.precioVta / _tableArticulos[i].item[0].facConvert;
                       csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                       _subtotal= _subtotal + csubunidad;
                       _descuento= _descuento + 0;
                       _total= _total+csubunidad;
                    }
                    _subtotal= _subtotal+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                    _descuento= _descuento + 0;
                    _total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
               } //fin for
               
               filtrados.push(
                         {
                           "idProd":value[0].idProd,
                           "cantidad":  0,
                           "sub_cantidad":  parseInt(1),
                           "subunidad":  false,
                           "descuento" : 0,
                           "error" : false, 
                           "img": data_img == null ? [] : data_img.luImagenVO,
                           "item": value 
                         }
                         );
                         
                         //actualiza sub unidades
                           var precio_unitario = 0;
                           var csubunidad = 0;
                           if(value[0].facConvert !== 0){
                               
                               precio_unitario = value[0].listaPrecioVO.precioVta / value[0].facConvert;
                               console.log("precio_unitario",precio_unitario)
                               csubunidad = precio_unitario;
                               console.log("csubunidad", csubunidad); 
                               _subtotal=  _subtotal + csubunidad;
                               _descuento=  _descuento + 0;
                               _total= _total + csubunidad;
                           }
                      
                      
             }else{
                 console.log("===>si  esta en la tabla");
     
               for (let i = 0; i < _tableArticulos.length; i++) {
                 if(_tableArticulos[i].idProd === value[0].idProd){
                   
                   filtrados.push(
                                     {
                                       "idProd":value[0].idProd,
                                       "cantidad":  _tableArticulos[i].cantidad,
                                       "sub_cantidad":  parseInt(_tableArticulos[i].sub_cantidad) + 1,
                                       "subunidad":  _tableArticulos[i].subunidad,
                                       "descuento" : _tableArticulos[i].descuento,
                                       "error" : _tableArticulos[i].error, 
                                       "img": _tableArticulos[i].img,
                                       "item": _tableArticulos[i].item 
                                     }
                                     );
                                     
                                     
                                     //actualiza sub unidades
                                     var precio_unitario = 0;
                                     var csubunidad = 0;
                                       if(_tableArticulos[i].item[0].facConvert !== 0){
                                           precio_unitario = _tableArticulos[i].item[0].listaPrecioVO.precioVta / _tableArticulos[i].item[0].facConvert;
                                           csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                                           _subtotal= _subtotal + csubunidad;
                                           _descuento= _descuento + 0;
                                           _total= _total+csubunidad;
                                       }
     
                         // actualiza unidades
                         _subtotal= _subtotal+((parseInt(_tableArticulos[i].cantidad) +1 ) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                         _descuento= _descuento + 0;
                        _total= _total+((parseInt(_tableArticulos[i].cantidad) + 1 ) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                                 
                 } else{
                   filtrados.push(_tableArticulos[i]);
                    //actualiza subunidades     
                   var precio_unitario = 0;
                   var csubunidad = 0;
                    if(_tableArticulos[i].item[0].facConvert !== 0){
                      precio_unitario = _tableArticulos[i].item[0].listaPrecioVO.precioVta / _tableArticulos[i].item[0].facConvert;
                       csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                       _subtotal= _subtotal + csubunidad;
                       _descuento= _descuento + 0;
                       _total= _total+csubunidad;
                    }
                   
                   // actualiza totales
                        _subtotal= _subtotal+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                         _descuento= _descuento + 0;
                        _total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                 }
     
               }
             } */
     
          
     
     
         }else{  // fin if  tabla con datos  - else tabla vacia
       //   //  tabla vacia
       filtrados.push(
        {
          "idProd":newValue.idProd,
          "cantidad":  1,
          "sub_cantidad":  0,
          "subunidad":  false,
          "descuento" : 0,
          "error" : false, 
          "img": data_img == null ? [] : data_img.luImagenVO,
          "item": newValue,
          "impuestos": itemsImpuestos
        }
        );
        // console.log("cantidad==>",value[0].cantidad)
        // console.log("precioVta==>",value[0].listaPrecioVO.precioVta)
        // actualiza totales
        //_subtotal= _subtotal+(value[0].listaPrecioVO.precioVta);
        _descuento=  0;
        //_importe  = precio_unitario;
        _importe  = 0;
        let calculos = calcula_impuestos(itemsImpuestos,newValue.listaPrecioVO.precioVta,1);
        console.log("Resultado: ===>", calculos);
        _subtotal= _subtotal +  calculos.base;
        _impuesto = _impuesto + calculos.iva + calculos.ieps;
        //_total= _importe;
        _total= _subtotal + _impuesto ;
        /**
        var unidades_subtotal = 1 * (value[0].listaPrecioVO.precioVta);
        _subtotal= _subtotal+ unidades_subtotal
        _descuento= _descuento + 0;
        //impuestos
        //_importe  = unidades_subtotal;
        _importe  = 0;
        itemsImpuestos.forEach(item => {
          console.log("item", item)
          if(item.flag == 1){
            console.log("itemImpuesto",item.porcentaje);
            _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
            
          }
        });
         
        _total=  unidades_subtotal; //_total + _importe;  
        _impuesto =  _importe;//_total - _subtotal;
        _subtotal = _total - _impuesto; **/
        /**Fin impuestos**/
       //_total= _total+( value[0].listaPrecioVO.precioVta);
          // console.log("===>tabla vacia")
          // filtrados.push(
          //  {
          //    "idProd":value[0].idProd,
          //    "cantidad":  1,
          //    "sub_cantidad":  1 >=value[0].facConvert ? parseInt(0) : parseInt(1),
          //    "subunidad":  false,
          //    "descuento" : 0,
          //    "error" : 1 >= value[0].facConvert ? true : false, 
          //    "img": data_img == null ? [] : data_img.luImagenVO,
          //    "item": value 
          //  }
          //  );
           
          //  //actualiza sub unidades
          //  var precio_unitario = 0;
          //  var csubunidad = 0;
          //   if(value[0].facConvert !== 0){
               
          //       precio_unitario = value[0].listaPrecioVO.precioVta / value[0].facConvert;
          //       console.log("precio_unitario",precio_unitario)
          //       csubunidad = precio_unitario;
          //       console.log("csubunidad", csubunidad); 
          //       _subtotal= csubunidad;
          //       _descuento=  0;
          //       _total= csubunidad;
          //   }
        
     
       }
     
     //Actualiza totales
     
       dispatch({
         type: SET_RESUME,
         payload: { subtotal: ccyFormat(_subtotal),descuento: _descuento, impuesto: ccyFormat(_impuesto), total:ccyFormat(_total)}
     });
     
     dispatch({
       type: SET_CART,
       payload: filtrados
     });
     
     dispatch({
       type:SET_BACKDROP,
       payload: false
       });
     
          //fin if success impuestos
          }else{
                                                    
            dispatch({
              type: SET_SNACKBAR,
              payload:{open:true,text:"Error al consultar impuestos",severity: "error"}
            });   
          }
          }) //fin consulta impuestos
          .catch(err => {
            console.log(err)
          dispatch({
            type:SET_BACKDROP,
            payload: false
            });
          dispatch({
            type: SET_SNACKBAR,
            payload:{open:true,text:err,severity: "error"}
          });
          }); // fin catch de impuestos
     }) //fin consulta img
     .catch(err => {
       // console.log(err)
       dispatch({
         type:SET_BACKDROP,
         payload: false
         });
     }) // fin catch de img 

     
 } //fin if else fila encontrada


  dispatch({
    type: SET_SNACKBAR,
    payload:{open:true,text:'Articulo sin factor de conversion',severity:'error'}
  });
  // dispatch({
  //   type:SET_BACKDROP,
  //   payload: false
  //   });
}

}else{ //fin if lista de precio
  dispatch({
    type: SET_SNACKBAR,
    payload:{open:true,text:'Articulo sin precio',severity:'error'}
  });
  dispatch({
    type:SET_BACKDROP,
    payload: false
    });
} // fin lista de precio

 }, // fin add cart 
 
 updateValueSubUnidad(value, row, articulos_seleccionados){
    // console.log("===>updateValue", value);
    // console.log("===>row", row);
    // console.log("===>Data",articulos_seleccionados);
    let _tableArticulos = articulos_seleccionados;
    let filtrados = [];
    let _subtotal = 0;
  let _descuento = 0;
  let _total = 0;


//if(value.length >= 0  ){
    for (let i = 0; i < _tableArticulos.length; i++) {
      //
       if(_tableArticulos[i].idProd === row.idProd){
         // console.log("encuentra item a actualizar");
        filtrados.push({
            "idProd":_tableArticulos[i].idProd,
            "cantidad":  _tableArticulos[i].cantidad,
            "sub_cantidad":  value,
            "subunidad":  _tableArticulos[i].subunidad,
            "descuento" : _tableArticulos[i].descuento,
            "error" : value >= _tableArticulos[i].item.facConvert ? true : false, // _tableArticulos[i].error, 
            "img": _tableArticulos[i].img,
            "item": _tableArticulos[i].item 
          });
       
           //actualiza sub unidades
            var precio_unitario = 0;
            var csubunidad = 0;
             if(_tableArticulos[i].item.facConvert !== 0){
                 // console.log("====>factor con dato") 
                 // console.log("_tableArticulos[i]",_tableArticulos[i])
                 // console.log("precio venta", _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                 // console.log("factor", _tableArticulos[i].item[0].facConvert);
                 // console.log("value", value);
                 precio_unitario = _tableArticulos[i].item.listaPrecioVO.precioVta / _tableArticulos[i].item.facConvert;
                 // console.log("precio_unitario",precio_unitario)
                 csubunidad = value * precio_unitario;
                 // console.log("csubunidad", csubunidad); 
                 //_subtotal= _subtotal + csubunidad;
                 _descuento= _descuento + 0;
                 _total= _total+csubunidad;
             }
          // console.log("cantidad==>",value)
          // console.log("precioVta==>",_tableArticulos[i].item[0].listaPrecioVO.precioVta)
            _subtotal= _subtotal+((_tableArticulos[i].cantidad === "" ? 0 : _tableArticulos[i].cantidad) * _tableArticulos[i].item.listaPrecioVO.precioVta);
            _descuento= _descuento + 0;
            _total= _total+((_tableArticulos[i].cantidad === "" ? 0 : _tableArticulos[i].cantidad) * _tableArticulos[i].item.listaPrecioVO.precioVta);
       }else{
         // console.log("items que no editara")
        filtrados.push(_tableArticulos[i]);
       
         //actualiza sub unidades
         var precio_unitario = 0;
         var csubunidad = 0;
           if(_tableArticulos[i].item.facConvert !== 0){
               // console.log("====>factor con dato") 
               // console.log("_tableArticulos[i]",_tableArticulos[i])
               // console.log("precio venta", _tableArticulos[i].item[0].listaPrecioVO.precioVta);
               // console.log("factor", _tableArticulos[i].item[0].facConvert);
               precio_unitario = _tableArticulos[i].item.listaPrecioVO.precioVta / _tableArticulos[i].item.facConvert;
               // console.log("precio_unitario",precio_unitario)
               csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
               // console.log("csubunidad", csubunidad); 
               _subtotal= _subtotal + csubunidad;
               _descuento= _descuento + 0;
               _total= _total+csubunidad;
           }
         _subtotal= _subtotal+(_tableArticulos[i].cantidad * _tableArticulos[i].item.listaPrecioVO.precioVta);
         _descuento= _descuento + 0;
         _total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item.listaPrecioVO.precioVta);
       }

      

    }

  
  dispatch({
    type: SET_CART,
    payload: filtrados
  });

  dispatch({
    type: SET_RESUME,
    payload: { subtotal: getValueSplit(_subtotal),descuento: _descuento, total:getValueSplit(_total)}
});



  },
 

 consultacorteZ(user){
    console.log("user ==>",user)
    // get_all().then(data => {  
    //  console.log(data);

    console.log("_fechaini",_fechaini());
    console.log("_fechafin",_fechafin());
    //var travelTime = moment().add(2, 'hours').format('hh:mm A')
    //console.log(travelTime);
   var fecha1= _fechaini();
   var fecha2= _fechafin();
    get_all_movs_det(user.almacen, fecha1, fecha2 ).then(data => {

      console.log("data:",data)
      console.log("data.tipo", data.tipo);
      if(data.tipo === "success"){

        //if(response.id != 0){
       
          console.log("data.value.", data.value);
          console.log("data.value.movimientoAlmVOs", data.value.movimientoAlmVOs);
          var filterArray = filterContain(data.value.movimientoAlmVOs, "tipoCarga","PEDIDO");
          console.log("filtrados:", filterArray);

          dispatch({
            type:SET_ALM_MOVS_CORTE,
            payload:  filterArray
            });
          //data.value.movimientoAlmVOs
          var total = 0;

              for(var i = 0; i < filterArray.length; i++){
              console.log("filterArray["+i+"]",filterArray[i])
              
                for(var j = 0; j < filterArray[i].almDetalleVOs.length; j++){

                  //{row.item[0].desCortaProd} secondary={row.cantidad+"."+row.sub_cantidad}
                  //console.log("filterArray["+j+"].almDetalleVOs[j]",filterArray[i].almDetalleVOs[j]);
                  // console.log("codigoSku",filterArray[i].almDetalleVOs[j].codigoSku);
                  // console.log("cantidad",filterArray[i].almDetalleVOs[j].cantidad);
                  // console.log("facConvert",filterArray[i].almDetalleVOs[j].facConvert);
                  // console.log("precioVta",filterArray[i].almDetalleVOs[j].precioVta);
                   total = total +(filterArray[i].almDetalleVOs[j].cantidad * filterArray[i].almDetalleVOs[j].precioVta);
                  // console.log("total ind"+filterArray[i].almDetalleVOs[j].cantidad * filterArray[i].almDetalleVOs[j].precioVta);
                  // + 
                    // (filterArray[i].almDetalleVOs[j].facConvert !== 0 ? 
                    // (filterArray[i].almDetalleVOs[j].sub_cantidad * 
                    // (filterArray[i].almDetalleVOs[j].precioVta / filterArray[i].almDetalleVOs[j].item[0].facConvert  )): 0)
              
              }
              
            }
            
            console.log("total"+total);
            //SET_TOTALES_MOVS_CORTE
            dispatch({
              type:SET_TOTALES_MOVS_CORTE,
              payload:  {
                     "totalcorte":total,
                     "fecha": _fechaini()
                    }
              });

        //}else{
          
          //seterrorlg("Usuario Invalido.")
          
        //}
       }else{
         console.log(data.value.message); 
        //backdrop(false);
        //set_mensage("Error:"+data.value.message,"error")
        
            dispatch({
              type: SET_SNACKBAR,
              payload:{open:true,text:data.value.message,severity: "error"}
          });
       }
         


     })
     .catch(err => {
       console.log(err)
       dispatch({
                             type:SET_BACKDROP,
                             payload: false
                           })
     })

  
  dispatch({
    type:SET_BACKDROP,
    payload: false
  })

},

consultamovimientosxdia(user, fecha){
  console.log("user ==>",user)
  // get_all().then(data => {  
  //  console.log(data);

  //console.log("_fechaini",_fechaini());
  //console.log("_fechafin",_fechafin());
  //var travelTime = moment().add(2, 'hours').format('hh:mm A')
  //console.log(travelTime);
 var fecha1= fecha + " 06:00:00.0";//_fechaini();
 var fecha2= _setfechafin(fecha);//_fechafin();

 console.log("fecha1", fecha1);
 console.log("fecha2", fecha2);
 dispatch({
  type:SET_ALM_MOVS,
  payload:  []
  });
  dispatch({
    type:SET_TOTALES_MOVS_RES,
    payload:  {
           "totalcorte":0,
           "fecha": fecha
          }
    });
  get_all_movs_det(user.almacen, fecha1, fecha2 ).then(data => {

    console.log("data:",data)
    console.log("data.tipo", data.tipo);
    if(data.tipo === "success"){

      //if(response.id != 0){
     
        console.log("data.value.", data.value);
        console.log("data.value.movimientoAlmVOs", data.value.movimientoAlmVOs);
        var filterArray = filterContain(data.value.movimientoAlmVOs, "tipoCarga","PEDIDO");
        console.log("filtrados:", filterArray);

        dispatch({
          type:SET_ALM_MOVS,
          payload:  filterArray
          });
        //data.value.movimientoAlmVOs
        var total = 0;

            for(var i = 0; i < filterArray.length; i++){
            console.log("filterArray["+i+"]",filterArray[i])
            
              for(var j = 0; j < filterArray[i].almDetalleVOs.length; j++){

                //{row.item[0].desCortaProd} secondary={row.cantidad+"."+row.sub_cantidad}
                //console.log("filterArray["+j+"].almDetalleVOs[j]",filterArray[i].almDetalleVOs[j]);
                // console.log("codigoSku",filterArray[i].almDetalleVOs[j].codigoSku);
                // console.log("cantidad",filterArray[i].almDetalleVOs[j].cantidad);
                // console.log("facConvert",filterArray[i].almDetalleVOs[j].facConvert);
                // console.log("precioVta",filterArray[i].almDetalleVOs[j].precioVta);
                 total = total +(filterArray[i].almDetalleVOs[j].cantidad * filterArray[i].almDetalleVOs[j].precioVta);
                // console.log("total ind"+filterArray[i].almDetalleVOs[j].cantidad * filterArray[i].almDetalleVOs[j].precioVta);
                // + 
                  // (filterArray[i].almDetalleVOs[j].facConvert !== 0 ? 
                  // (filterArray[i].almDetalleVOs[j].sub_cantidad * 
                  // (filterArray[i].almDetalleVOs[j].precioVta / filterArray[i].almDetalleVOs[j].item[0].facConvert  )): 0)
            
            }
            
          }
          
          console.log("total"+total);
          //SET_TOTALES_MOVS_CORTE
          dispatch({
            type:SET_TOTALES_MOVS_RES,
            payload:  {
                   "totalcorte":total,
                   "fecha": fecha
                  }
            });
            dispatch({
              type:SET_BACKDROP,
              payload: false
            })

      //}else{
        
        //seterrorlg("Usuario Invalido.")
        
      //}
     }else{
       console.log(data.value.message); 
      //backdrop(false);
      //set_mensage("Error:"+data.value.message,"error")
      dispatch({
        type:SET_ALM_MOVS,
        payload:  []
        });
        dispatch({
          type:SET_BACKDROP,
          payload: false
        })
      dispatch({
        type:SET_TOTALES_MOVS_RES,
        payload:  {
               "totalcorte":0,
               "fecha": fecha
              }
        });
          dispatch({
            type: SET_SNACKBAR,
            payload:{open:true,text:data.value.message,severity: "error"}
        });
     }
       


   })
   .catch(err => {
     console.log(err)
     dispatch({
                           type:SET_BACKDROP,
                           payload: false
                         })
   })


dispatch({
  type:SET_BACKDROP,
  payload: false
})

},
  


_busqueda(strBusqueda, indexTxt, user, articulos_seleccionados){
  console.log(strBusqueda);
  console.log(user);
  console.log(strBusqueda.length);
  console.log("indexTxt",indexTxt);
  
  /* var articulo = filtracionPorID(articulos,'idProd',strBusqueda);
    console.log("articulo encontrado ==>", articulo);
    if(articulo.length == 1){
      console.log("===>articulo si encontrado");
      var row = filtracionPorID(articulos_seleccionados,'idProd',articulo[0].idProd);
      console.log("row seleccionada ==>", row);
      add_cart_subunidades(articulo,articulos_seleccionados, row);
      _busqueda(valBusqueda, selectedIndex, user);
      //backdrop(false);
    }else{
      backdrop(false);
      console.log("===>articulo no encontrado");
      alertas('Articulo no encontrado.','error')
    } */

    var index  = options_busqueda_producto.indexOf(indexTxt);  
  if(strBusqueda.length >= 2){   // mayor a 2 caracteres

 
  // var itemToFind = {
  //   "producDesccorta":strBusqueda.toUpperCase()
  // };
  
  //get_all_productos_precio_by_desc(itemToFind).then(data => { 
    busqueda_productos_options(strBusqueda.toUpperCase(), index, user.almacen).then(data => { 
    console.log("data", data);

    
  if(data.prodSalesVO  !== []){

        if(data.prodSalesVO.length === 1){
          //solo un articulo
          var row = filtracionPorID(articulos_seleccionados,'idProd',data.prodSalesVO[0].idProd);
          console.log("row seleccionada ==>", row);
          
          //add_cart_subunidades(articulo,articulos_seleccionados, row) Lux;
          //add_cart_subunidades(strBusqueda, articulos_seleccionados, row){
            var  itemToInsert = data.prodSalesVO[0];
  
            console.log("===>add_cart_subunidades");
             console.log("===>newValue", strBusqueda);
             console.log("===>Data",articulos_seleccionados);
             console.log("===>row",row);
          
            let _tableArticulos = articulos_seleccionados;
            let filtrados = [];
            let _subtotal = 0;
            let _descuento = 0;
            let _total = 0;
            let _impuesto = 0;
            let _importe = 0;
          
          
            //consulta de impuestos
            var itemsImpuestos = [];
            var itemToFind = {
              "idImpuesto":itemToInsert.idProd
            }
          /*     get_all_gpoimpuestos_producto(itemToFind).then(data => {
                console.log("impuestos",data);
                
                if(data.tipo === "success"){
                          
                  console.log("get_all_gpoimpuestos_producto",data.value);
                  console.log("impuesto",data.value.impuesto)
                  if(data.value.impuesto != null){
                    itemsImpuestos = data.value.impuesto;
                  } */
               /*
          //fin if success impuestos
          }else{
                                  
            dispatch({
              type: SET_SNACKBAR,
              payload:{open:true,text:"Error al consultar impuestos",severity: "error"}
            });   
          }
           }) //fin consulta impuestos
          .catch(err => {
            console.log(err)
           dispatch({
             type:SET_BACKDROP,
             payload: false
             });
           dispatch({
            type: SET_SNACKBAR,
            payload:{open:true,text:err,severity: "error"}
          });
          }); // fin catch de impuestos  */
          
          
            if(itemToInsert.listaPrecioVO !== null){
              //articulo con precio
              console.log("articulo con precio")
           if(itemToInsert.facConvert > 1){
             //articulo con factor de conversion
              console.log("articulo con factor de conversion")
                if(row.length !== 0 ){
               console.log("***esta en la tabla****");
               
               for (let i = 0; i < _tableArticulos.length; i++) {
                // recorremos toda la tabla
                 if(_tableArticulos[i].idProd === row[0].idProd){
                   console.log("encuentra item a actualizar");
                   var valorSubcantidad = parseInt(_tableArticulos[i].sub_cantidad) + 1;
                   console.log("subcantidad===>",_tableArticulos[i].sub_cantidad);
                   console.log("valorSubcantidad===>",valorSubcantidad)
                  filtrados.push({
                      "idProd":_tableArticulos[i].idProd,
                      "cantidad":  _tableArticulos[i].cantidad,
                      "sub_cantidad":  valorSubcantidad,
                      "subunidad":  _tableArticulos[i].subunidad,
                      "descuento" : _tableArticulos[i].descuento,
                      "error" : valorSubcantidad >= _tableArticulos[i].item.facConvert ? true : false, // _tableArticulos[i].error, 
                      "img": _tableArticulos[i].img,
                      "item": _tableArticulos[i].item, 
                      "impuestos": _tableArticulos[i].impuestos 
                    });
                 //console.log("<<<<<< Esta en la tabla >>>>");
                     //actualiza sub unidades
                      var precio_unitario = 0;
                      var csubunidad = 0;
                       if(_tableArticulos[i].item.facConvert !== 0){
                          precio_unitario = _tableArticulos[i].item.listaPrecioVO.precioVta / _tableArticulos[i].item.facConvert;
          
                            _descuento=  0;
                            //_importe  = precio_unitario;
                            _importe  = 0;
                            let calculos = calcula_impuestos(_tableArticulos[i].impuestos,precio_unitario,valorSubcantidad);
                            console.log("Resultado: ===>", calculos);
                            _subtotal= _subtotal +  calculos.base;
                            _impuesto = _impuesto + calculos.iva + calculos.ieps;
                            //_total= _importe;
                            _total= _subtotal + _impuesto;
                            /**console.log("precio_unitario",precio_unitario)
                           csubunidad = valorSubcantidad * precio_unitario;
                            console.log("csubunidad", csubunidad); 
                           //_subtotal= _subtotal + csubunidad;
                           _descuento= _descuento + 0;
                         //impuestos
                         //_importe  = csubunidad;  
                         _importe  = 0;  
                         console.log("_tableArticulos[i] entra",_tableArticulos[i]);
                         _tableArticulos[i].impuestos.forEach(item => {
                           //console.log("item==>", item)
                           if(item.flag == 1){
                             //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                             _importe = _importe  + (csubunidad * ( (item.porcentaje / 100) ) );
                             console.log("Importe: ==>>>>>>>",_importe);
                           }
                         });
                         //_total=  _total + _importe; 
                         //_impuesto = _total - _subtotal;
                         _impuesto = _impuesto + _importe;
                         console.log("Importe Final: ==>>>>>>>",_importe);
                         //Fin impuestos
                          _total= _total+csubunidad;
                          _subtotal = _total - _impuesto; **/
                       }
                       //actualiza precio para unidades
                       //var precio_unidad  = 
          
                       _descuento=  0;
                       //_importe  = precio_unitario;
                       _importe  = 0;
                       let calculos = calcula_impuestos(_tableArticulos[i].impuestos,_tableArticulos[i].item.listaPrecioVO.precioVta,_tableArticulos[i].cantidad);
                       console.log("Resultado: ===>", calculos);
                       _subtotal= _subtotal +  calculos.base;
                       _impuesto = _impuesto + calculos.iva + calculos.ieps;
                       //_total= _importe;
                       _total= _subtotal + _impuesto ;
                       /**
                        var unidades_subtotal = ((_tableArticulos[i].cantidad === "" ? 0 : _tableArticulos[i].cantidad) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                      //_subtotal= _subtotal+ unidades_subtotal
                      _descuento= _descuento + 0;
                      
                      //impuestos
                      //_importe  = unidades_subtotal;  
                      _importe  = 0;  
                      _tableArticulos[i].impuestos.forEach(item => {
                       //console.log("item==>", item)
                       if(item.flag == 1){
                         //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                         _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
                         
                       }
                     });
                     
                     //_total= _total + _importe;  
                     //_impuesto = _total - _subtotal;
                     //console.log("_impuesto: ==>>>>>>>",_impuesto);
                     _impuesto = _impuesto + _importe;
                     //console.log("_impuesto: ==>>>>>>>",_impuesto);
                  //console.log("Importe Final: ==>>>>>>>",_importe);
                  //Fin impuestos*
                   _total= _total + unidades_subtotal;
                   //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                   //console.log("_total Final: ==>>>>>>>",_total);
                   _subtotal = _total - _impuesto; **/
                     //_total=  _total + _importe; 
                     //_impuesto = _total - _subtotal;
                     /**Fin impuestos**/
                    //_total= _total+csubunidad;
                     /**Fin impuestos**/
                      
                      //_total= _total+((_tableArticulos[i].cantidad === "" ? 0 : _tableArticulos[i].cantidad) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
          
                      console.log("termina editar encontrado");
                 }else{
                   //items que no editara
                   console.log("items que no editara")
                  filtrados.push(_tableArticulos[i]);
                 
                   //actualiza sub unidades
                   var precio_unitario = 0;
                   var csubunidad = 0;
                     if(_tableArticulos[i].item.facConvert !== 0){
                         precio_unitario = _tableArticulos[i].item.listaPrecioVO.precioVta / _tableArticulos[i].item.facConvert;
                         _descuento=  0;
                         //_importe  = precio_unitario;
                         _importe  = 0;
                         let calculos = calcula_impuestos(_tableArticulos[i].impuestos,precio_unitario,_tableArticulos[i].sub_cantidad);
                         console.log("Resultado: ===>", calculos);
                         _subtotal= _subtotal +  calculos.base;
                         _impuesto = _impuesto + calculos.iva + calculos.ieps;
                         //_total= _importe;
                         _total= _subtotal + _impuesto ;
                         /**csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                         //_subtotal= _subtotal + csubunidad;
                         _descuento= _descuento + 0;
                         //impuestos
                         //_importe  = csubunidad;  
                         _importe  = 0;  
                         console.log("_tableArticulos[i] entra",_tableArticulos[i]);
                         _tableArticulos[i].impuestos.forEach(item => {
                           //console.log("item==>", item)
                           if(item.flag == 1){
                             //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                             _importe = _importe  + (csubunidad * ( (item.porcentaje / 100) ) );
                           }
                         });
                         //_total=  _total + _importe; 
                         //_impuesto = _total - _subtotal;
                         //console.log("_impuesto: ==>>>>>>>",_impuesto);
                         _impuesto = _impuesto + _importe;
                         //console.log("_impuesto: ==>>>>>>>",_impuesto);
                      //console.log("Importe Final: ==>>>>>>>",_importe);
                      //Fin impuestos
                       _total= _total + csubunidad;
                       //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                       //console.log("_total Final: ==>>>>>>>",_total);
                       _subtotal = _total - _impuesto; **/
                         //_total=  _total + _importe; 
                         //_impuesto = _total - _subtotal;
                         /**Fin impuestos**/
                        //_total= _total+csubunidad;
                         /**Fin impuestos**/
                         //_total= _total+csubunidad;
                     }
                     
                     // calculo de unidades que no editará
          
                     _descuento=  0;
                     //_importe  = precio_unitario;
                     _importe  = 0;
                     let calculos = calcula_impuestos(_tableArticulos[i].impuestos,_tableArticulos[i].item.listaPrecioVO.precioVta,_tableArticulos[i].cantidad);
                     console.log("Resultado: ===>", calculos);
                     _subtotal= _subtotal +  calculos.base;
                     _impuesto = _impuesto + calculos.iva + calculos.ieps;
                     //_total= _importe;
                     _total= _subtotal + _impuesto ;
                     /** 
                  var unidades_subtotal = (_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                   _subtotal= _subtotal + unidades_subtotal;
                   _descuento= _descuento + 0;
                     //impuestos
                     //_importe  = unidades_subtotal;  
                     _importe  = 0;  
                     _tableArticulos[i].impuestos.forEach(item => {
                      //console.log("item==>", item)
                      if(item.flag == 1){
                        //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                        _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
                      }
                    });
                    //console.log("_impuesto: ==>>>>>>>",_impuesto);
                    _impuesto = _impuesto + _importe;
                    //console.log("_impuesto: ==>>>>>>>",_impuesto);
                 //console.log("Importe Final: ==>>>>>>>",_importe);
                 //Fin impuestos
                  _total= _total + unidades_subtotal;
                  //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                  //console.log("_total Final: ==>>>>>>>",_total);
                  _subtotal = _total - _impuesto; **/
                    //_total=  _total + _importe; 
                    //_impuesto = _total - _subtotal;
                    /**Fin impuestos**/
                   //_total= _total+csubunidad;
                    //_total= _total + _importe;  
                    //_impuesto = _total - _subtotal;
                    /**Fin impuestos**/
                   //_total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                 }
                  //Actualiza totales
                      dispatch({
                        type: SET_RESUME,
                        payload: { subtotal: ccyFormat(_subtotal),descuento: _descuento, impuesto: ccyFormat(_impuesto), total:ccyFormat(_total)}
                        });
                        
                        dispatch({
                          type: SET_CART,
                          payload: filtrados
                        });
                        
                        dispatch({
                          type:SET_BACKDROP,
                          payload: false
                          });
          
              } //fin for
              console.log("termina for ");
              }else{ // fin if fila encontrada
              console.log("no esta en la tabla");
              //articulo con factor de conversion
          
            
          
                      get_img_by_id(itemToInsert.idProd).then(data_img => {
                        //busca su imagen 
                        
                        get_all_gpoimpuestos_producto(itemToFind).then(data => {
                          console.log("impuestos",data);
                          
                          if(data.tipo === "success"){
                                    
                            console.log("get_all_gpoimpuestos_producto",data.value);
                            console.log("impuesto",data.value.impuesto)
                            if(data.value.impuesto != null){
                              itemsImpuestos = data.value.impuesto;
                            }
                      
                            if(_tableArticulos.length > 0){
                          //     // tabla con datos
                            console.log("===>tabla con datos")
                            
                            var itemExist = _tableArticulos.filter(row => row['idProd'] == itemToInsert.idProd);
                            
                            //valida que no este en la tabla
                                if (itemExist.length === 0 ) { 
                                  console.log("===>no esta en la tabla");
                                  for (let i = 0; i < _tableArticulos.length; i++) {
                                    filtrados.push(_tableArticulos[i]);
                                      // actualiza totales para los que estan en la tabla
                                      
                                      var precio_unitario = 0;
                                      var csubunidad = 0;
                                      if(_tableArticulos[i].item.facConvert !== 0){
                                          //calculo de importes para subunidades
                                          precio_unitario = _tableArticulos[i].item.listaPrecioVO.precioVta / _tableArticulos[i].item.facConvert;
                                          _descuento=  0;
                                          //_importe  = precio_unitario;
                                          _importe  = 0;
                                          let calculos = calcula_impuestos(_tableArticulos[i].impuestos,precio_unitario,_tableArticulos[i].sub_cantidad);
                                          console.log("Resultado: ===>", calculos);
                                          _subtotal= _subtotal +  calculos.base;
                                          _impuesto = _impuesto + calculos.iva + calculos.ieps;
                                          //_total= _importe;
                                          _total= _subtotal + _impuesto ;
                                          
                                          /**csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                                          _subtotal= _subtotal + csubunidad;
                                          _descuento= _descuento + 0;
                                          
                                          //impuestos
                                           //_importe  = csubunidad;  
                                           _importe  = 0;  
                                           console.log("_tableArticulos[i] entra",_tableArticulos[i]);
                                           _tableArticulos[i].impuestos.forEach(item => {
                                            //console.log("item==>", item)
                                            if(item.flag == 1){
                                              //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                                              _importe = _importe  + (csubunidad * ( (item.porcentaje / 100) ) );
                                              
                                            }
                                          });
                                          //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                          _impuesto = _impuesto + _importe;
                                          //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                       //console.log("Importe Final: ==>>>>>>>",_importe);
                                       //Fin impuestos
                                        _total= _total + csubunidad;
                                        //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                                        //console.log("_total Final: ==>>>>>>>",_total);
                                        _subtotal = _total - _impuesto; **/
                                          //_total=  _total + _importe; 
                                          //_impuesto = _total - _subtotal;
                                          /**Fin impuestos**/
                                         //_total= _total+csubunidad;
                                          //_total=  _total + _importe; 
                                          //_impuesto = _total - _subtotal;
                                          /**Fin impuestos**/
                                          //_total= _total+csubunidad;
                                      }
          
                                      //calculo de importes para unidades
                                      _descuento=  0;
                                      //_importe  = precio_unitario;
                                      _importe  = 0;
                                      let calculos = calcula_impuestos(_tableArticulos[i].impuestos,_tableArticulos[i].item.listaPrecioVO.precioVta,_tableArticulos[i].cantidad);
                                      console.log("Resultado: ===>", calculos);
                                      _subtotal= _subtotal +  calculos.base;
                                      _impuesto = _impuesto + calculos.iva + calculos.ieps;
                                      //_total= _importe;
                                      _total= _subtotal + _impuesto ;
                                      /**var unidades_subtotal = (_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                                      //_subtotal= _subtotal+ unidades_subtotal;
                                      _descuento= _descuento + 0;
                                        
                                       //impuestos
                                           //_importe  = unidades_subtotal;
                                           _importe  = 0;  
                                           _tableArticulos[i].impuestos.forEach(item => {
                                            //console.log("item==>", item)
                                            if(item.flag == 1){
                                              _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
                                            }
                                          });
                                          //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                          _impuesto = _impuesto + _importe;
                                          //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                       //console.log("Importe Final: ==>>>>>>>",_importe);
                                       //Fin impuestos
                                        _total= _total + unidades_subtotal;
                                        //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                                        //console.log("_total Final: ==>>>>>>>",_total);
                                        _subtotal = _total - _impuesto; **/
                                          //_total=  _total + _importe; 
                                          //_impuesto = _total - _subtotal;
                                          /**Fin impuestos**/
                                         //_total= _total+csubunidad;
                                          //_total= _total + _importe;  
                                          //_impuesto = _total - _subtotal;
                                          /**Fin impuestos**/
                                      //_total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                                  } //fin for
                                  
                                  filtrados.push(
                                            {
                                              "idProd":itemToInsert.idProd,
                                              "cantidad":  0,
                                              "sub_cantidad":  parseInt(1),
                                              "subunidad":  false,
                                              "descuento" : 0,
                                              "error" : false, 
                                              "img": data_img == null ? [] : data_img.luImagenVO,
                                              "item": itemToInsert, 
                                              "impuestos": itemsImpuestos 
                                            }
                                            );
                                            
                                            //actualiza sub unidades
                                              var precio_unitario = 0;
                                              var csubunidad = 0;
                                              if(itemToInsert.facConvert !== 0){
                                                  
                                                  precio_unitario = itemToInsert.listaPrecioVO.precioVta / itemToInsert.facConvert;
                                                  _descuento=  0;
                                                    //_importe  = precio_unitario;
                                                    _importe  = 0;
                                                    let calculos = calcula_impuestos(itemsImpuestos,precio_unitario,1);
                                                    console.log("Resultado: ===>", calculos);
                                                    _subtotal= _subtotal +  calculos.base;
                                                    _impuesto = _impuesto + calculos.iva + calculos.ieps;
                                                    //_total= _importe;
                                                    _total= _subtotal + _impuesto ;
                                                  /** 
                                                  console.log("precio_unitario",precio_unitario)
                                                  csubunidad = precio_unitario;
                                                  console.log("csubunidad", csubunidad); 
                                                  //_subtotal=  _subtotal + csubunidad;
                                                  _descuento=  _descuento + 0;
                                                  //impuestos
                                                    //_importe  = precio_unitario;
                                                    _importe  = 0;
                                                    itemsImpuestos.forEach(item => {
                                                      console.log("item", item)
                                                      if(item.flag == 1){
                                                        console.log("itemImpuesto",item.porcentaje);
                                                        //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                                                        _importe = _importe  + (precio_unitario * ( (item.porcentaje / 100) ) );
                                                        
                                                      }
                                                    });
                                                    //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                                    _impuesto = _impuesto + _importe;
                                                    //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                                 //console.log("Importe Final: ==>>>>>>>",_importe);
                                                 //Fin impuestos
                                                  _total= _total + precio_unitario;
                                                  //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                                                  //console.log("_total Final: ==>>>>>>>",_total);
                                                  _subtotal = _total - _impuesto; **/
                                                    //_total=  _total + _importe; 
                                                    //_impuesto = _total - _subtotal;
                                                    /**Fin impuestos**/
                                                   //_total= _total+csubunidad;
                                                    //_total= _total + _importe;  
                                                    //_impuesto = _total - _subtotal;
                                                    /**Fin impuestos**/
                                                  //_total= _total + csubunidad;
                                              }
                                        
                                        
                                }else{
                                console.log("===>si  esta en la tabla");
                        
                                  for (let i = 0; i < _tableArticulos.length; i++) {
                                    if(_tableArticulos[i].idProd === itemToInsert.idProd){
                                      //actualiza encontrado
                                      
                                      filtrados.push(
                                                        {
                                                          "idProd":itemToInsert.idProd,
                                                          "cantidad":  _tableArticulos[i].cantidad,
                                                          "sub_cantidad":  parseInt(_tableArticulos[i].sub_cantidad) + 1,
                                                          "subunidad":  _tableArticulos[i].subunidad,
                                                          "descuento" : _tableArticulos[i].descuento,
                                                          "error" : _tableArticulos[i].error, 
                                                          "img": _tableArticulos[i].img,
                                                          "item": _tableArticulos[i].item, 
                                                          "impuestos": itemsImpuestos 
                                                        }
                                                        );
                                                        
                                                        
                                                        //actualiza sub unidades
                                                        var precio_unitario = 0;
                                                        var csubunidad = 0;
                                                          if(_tableArticulos[i].item.facConvert !== 0){
                                                              precio_unitario = _tableArticulos[i].item.listaPrecioVO.precioVta / _tableArticulos[i].item.facConvert;
                                                                _descuento=  0;
                                                                //_importe  = precio_unitario;
                                                                _importe  = 0;
                                                                let calculos = calcula_impuestos(_tableArticulos[i].impuestos,precio_unitario,_tableArticulos[i].sub_cantidad);
                                                                console.log("Resultado: ===>", calculos);
                                                                _subtotal= _subtotal +  calculos.base;
                                                                _impuesto = _impuesto + calculos.iva + calculos.ieps;
                                                                //_total= _importe;
                                                                _total= _subtotal + _impuesto ;
                                                                console.log("*******Item a Editar  / Encontrado0*********");
                                                              /** 
                                                              csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                                                              //_subtotal= _subtotal + csubunidad;
                                                              _descuento= _descuento + 0;
                                                              //impuestos
                                                                  //_importe  = csubunidad;  
                                                                  _importe  = 0;  
                                                                  console.log("_tableArticulos[i] entra",_tableArticulos[i]);
                                                                  _tableArticulos[i].impuestos.forEach(item => {
                                                                    //console.log("item==>", item)
                                                                    if(item.flag == 1){
                                                                      //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                                                                      _importe = _importe  + (csubunidad * ( (item.porcentaje / 100) ) );                                                            
                                                                    }
                                                                  });
                                                                  //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                                                  _impuesto = _impuesto + _importe;
                                                                  //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                                               //console.log("Importe Final: ==>>>>>>>",_importe);
                                                               //Fin impuestos
                                                                _total= _total + csubunidad;
                                                                //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                                                                //console.log("_total Final: ==>>>>>>>",_total);
                                                                _subtotal = _total - _impuesto; **/
                                                                  //_total=  _total + _importe; 
                                                                  //_impuesto = _total - _subtotal;
                                                                  /**Fin impuestos**/
                                                                 //_total= _total+csubunidad;
                                                                  //_total=  _total + _importe; 
                                                                  //_impuesto = _total - _subtotal;
                                                                  /**Fin impuestos**/
                                                              //_total= _total+csubunidad;
                                                          }
                        
                                            // actualiza unidades
                                            _descuento=  0;
                                            //_importe  = precio_unitario;
                                            _importe  = 0;
                                            let calculos = calcula_impuestos(_tableArticulos[i].impuestos,_tableArticulos[i].item.listaPrecioVO.precioVta,_tableArticulos[i].cantidad);
                                            console.log("Resultado: ===>", calculos);
                                            _subtotal= _subtotal +  calculos.base;
                                            _impuesto = _impuesto + calculos.iva + calculos.ieps;
                                            //_total= _importe;
                                            _total= _subtotal + _impuesto ;
                                            /**
                                            var unidades_subtotal = ((parseInt(_tableArticulos[i].cantidad) +1 ) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                                            _subtotal= _subtotal+ unidades_subtotal;
                                            _descuento= _descuento + 0;
                                             // impuestos
                                           ///_importe  = unidades_subtotal;  
                                           _importe  = 0;  
                                           _tableArticulos[i].impuestos.forEach(item => {
                                            //console.log("item==>", item)
                                            if(item.flag == 1){
                                              //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                                              _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
                                              
                                            }
                                          });
                                          //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                          _impuesto = _impuesto + _importe;
                                          //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                       //console.log("Importe Final: ==>>>>>>>",_importe);
                                       // Fin impuestos
                                        _total= _total + unidades_subtotal;
                                        //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                                        //console.log("_total Final: ==>>>>>>>",_total);
                                        _subtotal = _total - _impuesto; **/
                                          //_total=  _total + _importe; 
                                          //_impuesto = _total - _subtotal;
                                          /**Fin impuestos**/
                                         //_total= _total+csubunidad;
                                          //_total= _total + _importe;  
                                          //_impuesto = _total - _subtotal;
                                          /**Fin impuestos**/
                                          //_total= _total+((parseInt(_tableArticulos[i].cantidad) + 1 ) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                                                    
                                    } else{
                                      //actualiza los que no coinciden
                                      filtrados.push(_tableArticulos[i]);
                                      //actualiza subunidades     
                                      var precio_unitario = 0;
                                      var csubunidad = 0;
                                      if(_tableArticulos[i].item.facConvert !== 0){
                                        precio_unitario = _tableArticulos[i].item.listaPrecioVO.precioVta / _tableArticulos[i].item.facConvert;
                                          
                                                   _descuento=  0;
                                                    //_importe  = precio_unitario;
                                                    _importe  = 0;
                                                    let calculos = calcula_impuestos(_tableArticulos[i].impuestos,precio_unitario,_tableArticulos[i].sub_cantidad);
                                                    console.log("Resultado: ===>", calculos);
                                                    _subtotal= _subtotal +  calculos.base;
                                                    _impuesto = _impuesto + calculos.iva + calculos.ieps;
                                                    //_total= _importe;
                                                    _total= _subtotal + _impuesto ;
                                                    console.log("*******Item Que no Editara / Encontrado0*********");
                                        /**
                                        csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                                          //_subtotal= _subtotal + csubunidad;
                                          _descuento= _descuento + 0;
                                           //impuestos
                                           //_importe  = csubunidad;  
                                           _importe  = 0;  
                                           console.log("_tableArticulos[i] entra",_tableArticulos[i]);
                                           _tableArticulos[i].impuestos.forEach(item => {
                                             //console.log("item==>", item)
                                             if(item.flag == 1){
                                               //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                                               _importe = _importe  + (csubunidad * ( (item.porcentaje / 100) ) );
                                               
                                             }
                                           });
                                           console.log("_impuesto: ==>>>>>>>",_impuesto);
                                           _impuesto = _impuesto + _importe;
                                           //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                        //console.log("Importe Final: ==>>>>>>>",_importe);
                                        //Fin impuestos
                                         _total= _total + csubunidad;
                                         //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                                         //console.log("_total Final: ==>>>>>>>",_total);
                                         _subtotal = _total - _impuesto; **/
                                           //_total=  _total + _importe; 
                                           //_impuesto = _total - _subtotal;
                                           /**Fin impuestos**/
                                          //_total= _total+csubunidad;
                                           //_total=  _total + _importe; 
                                           //_impuesto = _total - _subtotal;
                                           /**Fin impuestos**/
                                          //_total= _total+csubunidad;
                                      }
                                      
                                      // actualiza totales
                                      _descuento=  0;
                                      //_importe  = precio_unitario;
                                      _importe  = 0;
                                      let calculos = calcula_impuestos(_tableArticulos[i].impuestos,_tableArticulos[i].item.listaPrecioVO.precioVta,_tableArticulos[i].cantidad);
                                      console.log("Resultado: ===>", calculos);
                                      _subtotal= _subtotal +  calculos.base;
                                      _impuesto = _impuesto + calculos.iva + calculos.ieps;
                                      //_total= _importe;
                                      _total= _subtotal + _impuesto ;
                                          /** var unidades_subtotal = (_tableArticulos[i].cantidad * _tableArticulos[i].item.listaPrecioVO.precioVta);
                                          //_subtotal= _subtotal+ unidades_subtotal;
                                            _descuento= _descuento + 0;
                                             //impuestos
                                           //_importe  = unidades_subtotal;  
                                           _importe  = 0;  
                                           _tableArticulos[i].impuestos.forEach(item => {
                                            //console.log("item==>", item)
                                            if(item.flag == 1){
                                              //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                                              _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
                                              
                                            }
                                          });
                                          //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                          _impuesto = _impuesto + _importe;
                                          //console.log("_impuesto: ==>>>>>>>",_impuesto);
                                       //console.log("Importe Final: ==>>>>>>>",_importe);
                                       //Fin impuestos
                                        _total= _total + unidades_subtotal;
                                        //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                                        //console.log("_total Final: ==>>>>>>>",_total);
                                        _subtotal = _total - _impuesto; **/
                                          //_total=  _total + _importe; 
                                          //_impuesto = _total - _subtotal;
                                          /**Fin impuestos**/
                                         //_total= _total+csubunidad;
                                          //_total= _total + _importe;  
                                          //_impuesto = _total - _subtotal;
                                          /**Fin impuestos**/
                                          //_total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                                    }
                        
                                  }
                                }
                        
                            
                        
                        
                            }else{  // fin if  tabla con datos  - else tabla vacia
                          //   //  tabla vacia
                            console.log("===>tabla vacia sin ningun registro")
                                 
                                  
                                      //1 >=value[0].facConvert ? parseInt(0) : parseInt(1),
                                              filtrados.push(
                                                {
                                                  "idProd":itemToInsert.idProd,
                                                  "cantidad":  0,
                                                  "sub_cantidad":  1,
                                                  "subunidad":  false,
                                                  "descuento" : 0,
                                                  "error" : 1 >= itemToInsert.facConvert ? true : false, 
                                                  "img": data_img == null ? [] : data_img.luImagenVO,
                                                  "item": itemToInsert,
                                                  "impuestos": itemsImpuestos 
                                                }
                                                );
                                                
                                              
                                                //actualiza sub unidades
                                                var precio_unitario = 0;
                                                var csubunidad = 0;
                                                if(itemToInsert.facConvert !== 0){
                                                    
                                                    precio_unitario = itemToInsert.listaPrecioVO.precioVta / itemToInsert.facConvert;
                                                    //console.log("precio_unitario XXX",precio_unitario);
                                                    //csubunidad = precio_unitario;
                                                    
                                                    //console.log("csubunidad XXX", csubunidad); 
                                                    //_subtotal= csubunidad;
                                                    _descuento=  0;
                                                    //_importe  = precio_unitario;
                                                    _importe  = 0;
                                                    let calculos = calcula_impuestos(itemsImpuestos,precio_unitario,1);
                                                    console.log("Resultado: ===>", calculos);
                                                    _subtotal= _subtotal +  calculos.base;
                                                    _impuesto = _impuesto + calculos.iva + calculos.ieps;
                                                    //_total= _importe;
                                                    _total= _subtotal + _impuesto ;
                                                    //_subtotal = _total - _impuesto;
          
          
          
                                                    /*
                                                    itemsImpuestos.forEach(item => {
                                                      console.log("item", item)
                                                      if(item.flag == 1){
                                                        console.log("itemImpuesto",item.porcentaje);
                                                        //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                                                        console.log("_importe",_importe)
                                                        _importe = _importe  + (precio_unitario * ( (item.porcentaje / 100) ) );
                                                        console.log("(precio_unitario * ( (item.porcentaje / 100) ) )",(precio_unitario * ( (item.porcentaje / 100) ) ))
          
                                                        console.log("(precio_unitario * ( (item.porcentaje / 100) ) )",(precio_unitario * ( (item.porcentaje / 100) ) )) 
                                                      }
                                                    });
                                                    */
                                                    //_impuesto = _importe - _subtotal;
                                                    // _impuesto = _importe;
                                                    // //_total= _importe;
                                                    // _total= precio_unitario;
                                                    // _subtotal = _total - _impuesto;
                                                }
                                            
                                                //flag: 1
                                                //porcentaje: 10.58
                                                
                                 
                          } // fin else tabla vacia
                        
                        //Actualiza totales
                        
                          dispatch({
                            type: SET_RESUME,
                            payload: { subtotal: ccyFormat(_subtotal),descuento: _descuento, impuesto: ccyFormat(_impuesto) ,total:ccyFormat(_total)}
                        });
                        
                        dispatch({
                          type: SET_CART,
                          payload: filtrados
                        });
                        
                        dispatch({
                          type:SET_BACKDROP,
                          payload: false
                          });
                        
          
                          
                                         //fin if success impuestos
                                        }else{
                                                          
                                          dispatch({
                                            type: SET_SNACKBAR,
                                            payload:{open:true,text:"Error al consultar impuestos",severity: "error"}
                                          });   
                                        }
                                        }) //fin consulta impuestos
                                        .catch(err => {
                                          console.log(err)
                                        dispatch({
                                          type:SET_BACKDROP,
                                          payload: false
                                          });
                                        dispatch({
                                          type: SET_SNACKBAR,
                                          payload:{open:true,text:err,severity: "error"}
                                        });
                                        }); // fin catch de impuestos  
                        
                        }) //fin consulta img
                        .catch(err => {
                          // console.log(err)
                          dispatch({
                            type:SET_BACKDROP,
                            payload: false
                            });
                        }) // fin catch de img 
          
            } //fin if else fila encontrada
          
          }else{
            //articulo sin factor de conversion
          
            if(row.length !== 0 ){
              console.log("esta en la tabla XD");
              for (let i = 0; i < _tableArticulos.length; i++) {
                // recorremos toda la tabla
                 if(_tableArticulos[i].idProd === row[0].idProd){
                   console.log("encuentra item a actualizar");
                   var valorCantidad = parseInt(_tableArticulos[i].cantidad) + 1;
                   
                   console.log("valorCantidad===>",valorCantidad)
                  filtrados.push({
                      "idProd":_tableArticulos[i].idProd,
                      "cantidad": valorCantidad,
                      "sub_cantidad":  0,
                      "subunidad":  0,
                      "descuento" : _tableArticulos[i].descuento,
                      "error" :  false, // _tableArticulos[i].error, 
                      "img": _tableArticulos[i].img,
                      "item": _tableArticulos[i].item, 
                      "impuestos": _tableArticulos[i].impuestos 
                    });
                 
                     //actualiza sub unidades
          
          
                      // var precio_unitario = 0;
                      // var csubunidad = 0;
                      //  if(_tableArticulos[i].item[0].facConvert !== 0){
                      //     precio_unitario = _tableArticulos[i].item[0].listaPrecioVO.precioVta / _tableArticulos[i].item[0].facConvert;
                      //       console.log("precio_unitario",precio_unitario)
                      //      csubunidad = valorSubcantidad * precio_unitario;
                      //       console.log("csubunidad", csubunidad); 
                      //      _subtotal= _subtotal + csubunidad;
                      //      _descuento= _descuento + 0;
                      //      _total= _total+csubunidad;
                      //  }
                       // actualiza unidades
                       _descuento=  0;
                       //_importe  = precio_unitario;
                       _importe  = 0;
                       let calculos = calcula_impuestos(_tableArticulos[i].impuestos,_tableArticulos[i].item.listaPrecioVO.precioVta,valorCantidad);
                       console.log("Resultado: ===>", calculos);
                       _subtotal= _subtotal +  calculos.base;
                       _impuesto = _impuesto + calculos.iva + calculos.ieps;
                       //_total= _importe;
                       _total= _subtotal + _impuesto ;
                       /**
                       var unidades_subtotal = ((parseInt(_tableArticulos[i].cantidad) +1 ) * _tableArticulos[i].item.listaPrecioVO.precioVta);
                       //_subtotal= _subtotal+ unidades_subtotal;
                       _descuento= _descuento + 0;
                        //impuestos
                        //_importe  = unidades_subtotal;  
                        _importe  = 0;
                        _tableArticulos[i].impuestos.forEach(item => {
                          //console.log("item==>", item)
                          if(item.flag == 1){
                            //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                            _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
                            
                          }
                        });
                        //console.log("_impuesto: ==>>>>>>>",_impuesto);
                            _impuesto = _impuesto + _importe;
                            //console.log("_impuesto: ==>>>>>>>",_impuesto);
                         //console.log("Importe Final: ==>>>>>>>",_importe);
                         //Fin impuestos
                          _total= _total + unidades_subtotal;
                          //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                          //console.log("_total Final: ==>>>>>>>",_total);
                          _subtotal = _total - _impuesto; **/
                            //_total=  _total + _importe; 
                            //_impuesto = _total - _subtotal;
                            /**Fin impuestos**/
                           //_total= _total+csubunidad;
                        //_total= _total + _importe;  
                        //_impuesto = _total - _subtotal;
                        /**Fin impuestos**/
                      //_total= _total+((parseInt(_tableArticulos[i].cantidad) + 1 ) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                      // _subtotal= _subtotal+((_tableArticulos[i].cantidad === "" ? 0 : _tableArticulos[i].cantidad) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                      // _descuento= _descuento + 0;
                      // _total= _total+((_tableArticulos[i].cantidad === "" ? 0 : _tableArticulos[i].cantidad) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                      console.log("termina editar encontrado");
                 }else{
                   //items que no editara
                   console.log("items que no editara")
                  filtrados.push(_tableArticulos[i]);
                 
                   //actualiza sub unidades
                   var precio_unitario = 0;
                   var csubunidad = 0;
                     if(_tableArticulos[i].item.facConvert !== 0){
                         precio_unitario = _tableArticulos[i].item.listaPrecioVO.precioVta / _tableArticulos[i].item.facConvert;
                         _descuento=  0;
                         //_importe  = precio_unitario;
                         _importe  = 0;
                         let calculos = calcula_impuestos(_tableArticulos[i].impuestos,precio_unitario,_tableArticulos[i].sub_cantidad);
                         console.log("Resultado: ===>", calculos);
                         _subtotal= _subtotal +  calculos.base;
                         _impuesto = _impuesto + calculos.iva + calculos.ieps;
                         //_total= _importe;
                         _total= _subtotal + _impuesto ;
          
                         /** 
                         csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                         //_subtotal= _subtotal + csubunidad;
                         _descuento= _descuento + 0;
                         //impuestos
                          //_importe  = csubunidad;  
                          _importe  = 0;  
                          console.log("_tableArticulos[i] entra",_tableArticulos[i]);
                          _tableArticulos[i].impuestos.forEach(item => {
                          //console.log("item==>", item)
                          if(item.flag == 1){
                            //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                            _importe = _importe  + (csubunidad * ( (item.porcentaje / 100) ) );
                            
                          }
                        });
                        
                        //console.log("_impuesto: ==>>>>>>>",_impuesto);
                            _impuesto = _impuesto + _importe;
                          //  console.log("_impuesto: ==>>>>>>>",_impuesto);
                         //console.log("Importe Final: ==>>>>>>>",_importe);
                         //Fin impuestos
                          _total= _total + csubunidad;
                          //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                          //console.log("_total Final: ==>>>>>>>",_total);
                          _subtotal = _total - _impuesto; **/
                            //_total=  _total + _importe; 
                            //_impuesto = _total - _subtotal;
                            /**Fin impuestos**/
                           //_total= _total+csubunidad;
                        //_total=  _total + _importe; 
                        //_impuesto = _total - _subtotal;
                        /**Fin impuestos**/
                         //_total= _total+csubunidad;
                     }
                     //Update unidades
                     _descuento=  0;
                     //_importe  = precio_unitario;
                     _importe  = 0;
                     let calculos = calcula_impuestos(_tableArticulos[i].impuestos,_tableArticulos[i].item.listaPrecioVO.precioVta,_tableArticulos[i].cantidad);
                     console.log("Resultado: ===>", calculos);
                     _subtotal= _subtotal +  calculos.base;
                     _impuesto = _impuesto + calculos.iva + calculos.ieps;
                     //_total= _importe;
                     _total= _subtotal + _impuesto ;
                   /**var unidades_subtotal = (_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                     //_subtotal= _subtotal + unidades_subtotal;
                   _descuento= _descuento + 0;
                     //impuestos
                     //_importe  = unidades_subtotal;  
                     _importe  = 0; 
                     _tableArticulos[i].impuestos.forEach(item => {
                       //console.log("item==>", item)
                       if(item.flag == 1){
                         //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                         _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
                       }
                     });
                            //console.log("_impuesto: ==>>>>>>>",_impuesto);
                            _impuesto = _impuesto + _importe;
                            //console.log("_impuesto: ==>>>>>>>",_impuesto);
                         //console.log("Importe Final: ==>>>>>>>",_importe);
                         //Fin impuestos
                          _total= _total + unidades_subtotal;
                          //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                          //console.log("_total Final: ==>>>>>>>",_total);
                          _subtotal = _total - _impuesto; **/
                            //_total=  _total + _importe; 
                            //_impuesto = _total - _subtotal;
                            /**Fin impuestos**/
                           //_total= _total+csubunidad;
                     //_total= _total + _importe;  
                     //_impuesto = _total - _subtotal;
                     /**Fin impuestos**/
                   //_total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                 }
                  //Actualiza totales
                      dispatch({
                        type: SET_RESUME,
                        payload: { subtotal: ccyFormat(_subtotal),descuento: _descuento, impuesto: ccyFormat(_impuesto),total:ccyFormat(_total)}
                        });
                        
                        dispatch({
                          type: SET_CART,
                          payload: filtrados
                        });
                        
                        dispatch({
                          type:SET_BACKDROP,
                          payload: false
                          });
          
              } //fin for
              console.log("termina for ");
              /* console.log("esta en la tabla");
              
              for (let i = 0; i < _tableArticulos.length; i++) {
               // recorremos toda la tabla
                if(_tableArticulos[i].idProd === row[0].idProd){
                  console.log("encuentra item a actualizar");
                  var valorSubcantidad = parseInt(_tableArticulos[i].sub_cantidad) + 1;
                  console.log("subcantidad===>",_tableArticulos[i].sub_cantidad);
                  console.log("valorSubcantidad===>",valorSubcantidad)
                 filtrados.push({
                     "idProd":_tableArticulos[i].idProd,
                     "cantidad":  _tableArticulos[i].cantidad,
                     "sub_cantidad":  valorSubcantidad,
                     "subunidad":  _tableArticulos[i].subunidad,
                     "descuento" : _tableArticulos[i].descuento,
                     "error" : valorSubcantidad >= _tableArticulos[i].item[0].facConvert ? true : false, // _tableArticulos[i].error, 
                     "img": _tableArticulos[i].img,
                     "item": _tableArticulos[i].item 
                   });
                
                    //actualiza sub unidades
                     var precio_unitario = 0;
                     var csubunidad = 0;
                      if(_tableArticulos[i].item[0].facConvert !== 0){
                         precio_unitario = _tableArticulos[i].item[0].listaPrecioVO.precioVta / _tableArticulos[i].item[0].facConvert;
                           console.log("precio_unitario",precio_unitario)
                          csubunidad = valorSubcantidad * precio_unitario;
                           console.log("csubunidad", csubunidad); 
                          _subtotal= _subtotal + csubunidad;
                          _descuento= _descuento + 0;
                          _total= _total+csubunidad;
                      }
                     _subtotal= _subtotal+((_tableArticulos[i].cantidad === "" ? 0 : _tableArticulos[i].cantidad) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                     _descuento= _descuento + 0;
                     _total= _total+((_tableArticulos[i].cantidad === "" ? 0 : _tableArticulos[i].cantidad) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                     console.log("termina editar encontrado");
                }else{
                  //items que no editara
                  console.log("items que no editara")
                 filtrados.push(_tableArticulos[i]);
                
                  //actualiza sub unidades
                  var precio_unitario = 0;
                  var csubunidad = 0;
                    if(_tableArticulos[i].item[0].facConvert !== 0){
                        precio_unitario = _tableArticulos[i].item[0].listaPrecioVO.precioVta / _tableArticulos[i].item[0].facConvert;
                        csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                        _subtotal= _subtotal + csubunidad;
                        _descuento= _descuento + 0;
                        _total= _total+csubunidad;
                    }
                  _subtotal= _subtotal+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                  _descuento= _descuento + 0;
                  _total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                }
                 //Actualiza totales
                     dispatch({
                       type: SET_RESUME,
                       payload: { subtotal: getValueSplit(_subtotal),descuento: _descuento, total:getValueSplit(_total)}
                       });
                       
                       dispatch({
                         type: SET_CART,
                         payload: filtrados
                       });
                       
                       dispatch({
                         type:SET_BACKDROP,
                         payload: false
                         });
          
             } //fin for
             console.log("termina for "); */
           }else{ // fin if fila encontrada
             console.log("no esta en la tabla");
          
             /*     get_all_gpoimpuestos_producto(itemToFind).then(data => {
                console.log("impuestos",data);
                
                if(data.tipo === "success"){
                          
                  console.log("get_all_gpoimpuestos_producto",data.value);
                  console.log("impuesto",data.value.impuesto)
                  if(data.value.impuesto != null){
                    itemsImpuestos = data.value.impuesto;
                  } */
          
             get_img_by_id(itemToInsert.idProd).then(data_img => {
               //busca su imagen 
               
               get_all_gpoimpuestos_producto(itemToFind).then(data => {
                console.log("impuestos",data);
                
                if(data.tipo === "success"){
                          
                  console.log("get_all_gpoimpuestos_producto",data.value);
                  console.log("impuesto",data.value.impuesto)
                  if(data.value.impuesto != null){
                    itemsImpuestos = data.value.impuesto;
                  }
              
                   if(_tableArticulos.length > 0){
                 //     // tabla con datos
                   console.log("===>tabla con datos")
                   // console.log("===>no esta en la tabla");
                   for (let i = 0; i < _tableArticulos.length; i++) {
                    filtrados.push(_tableArticulos[i]);
                      // console.log("_tableArticulos[i]",  _tableArticulos[i])
                      // actualiza totales para los que estan en la tabla
                      
                      var precio_unitario = 0;
                      var csubunidad = 0;
                       if(_tableArticulos[i].item.facConvert !== 0){
                          // console.log("====>factor con dato") 
                          // console.log("_tableArticulos[i]",_tableArticulos[i])
                          // console.log("precio venta", _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                          // console.log("factor", _tableArticulos[i].item[0].facConvert);
                          precio_unitario = _tableArticulos[i].item.listaPrecioVO.precioVta / _tableArticulos[i].item.facConvert;
                          _descuento=  0;
                          //_importe  = precio_unitario;
                          _importe  = 0;
                          let calculos = calcula_impuestos(_tableArticulos[i].impuestos,precio_unitario,_tableArticulos[i].sub_cantidad);
                          console.log("Resultado: ===>", calculos);
                          _subtotal= _subtotal +  calculos.base;
                          _impuesto = _impuesto + calculos.iva + calculos.ieps;
                          //_total= _importe;
                          _total= _subtotal + _impuesto ;
                          // console.log("precio_unitario",precio_unitario)
                          /**csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                          // console.log("csubunidad", csubunidad); 
                          //_subtotal= _subtotal + csubunidad;
                          _descuento= _descuento + 0;
                          //impuestos
                          //_importe  = csubunidad;  
                          _importe  = 0;  
                          console.log("_tableArticulos[i] entra",_tableArticulos[i]);
                          _tableArticulos[i].impuestos.forEach(item => {
                           //console.log("item==>", item)
                           if(item.flag == 1){
                             //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                             _importe = _importe  + (csubunidad * ( (item.porcentaje / 100) ) );
                             
                           }
                         });
                         //console.log("_impuesto: ==>>>>>>>",_impuesto);
                         _impuesto = _impuesto + _importe;
                         //console.log("_impuesto: ==>>>>>>>",_impuesto);
                      //console.log("Importe Final: ==>>>>>>>",_importe);
                      //Fin impuestos
                       _total= _total + csubunidad;
                       //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                       //console.log("_total Final: ==>>>>>>>",_total);
                       _subtotal = _total - _impuesto; **/
                         //_total=  _total + _importe; 
                         //_impuesto = _total - _subtotal;
                         /**Fin impuestos**/
                        //_total= _total+csubunidad;
                         //_total=  _total + _importe; 
                        // _impuesto = _total - _subtotal;
                         /**Fin impuestos**/
                          //_total= _total+csubunidad;
                       }
                       //unidades
                       _descuento=  0;
                       //_importe  = precio_unitario;
                       _importe  = 0;
                       let calculos = calcula_impuestos(_tableArticulos[i].impuestos,_tableArticulos[i].item.listaPrecioVO.precioVta,_tableArticulos[i].cantidad);
                       console.log("Resultado: ===>", calculos);
                       _subtotal= _subtotal +  calculos.base;
                       _impuesto = _impuesto + calculos.iva + calculos.ieps;
                       //_total= _importe;
                       _total= _subtotal + _impuesto ;
                       /**
                       var unidades_subtotal = (_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                       //_subtotal= _subtotal+ unidades_subtotal;
                       _descuento= _descuento + 0;
                         //impuestos
                         //_importe  = unidades_subtotal; 
                         _importe  = 0;  
                         _tableArticulos[i].impuestos.forEach(item => {
                          //console.log("item==>", item)
                          if(item.flag == 1){
                            //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                            _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
                            
                          }
                        });
                        //console.log("_impuesto: ==>>>>>>>",_impuesto);
                        _impuesto = _impuesto + _importe;
                        //console.log("_impuesto: ==>>>>>>>",_impuesto);
                     //console.log("Importe Final: ==>>>>>>>",_importe);
                     //Fin impuestos
                      _total= _total + unidades_subtotal;
                      //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                      //console.log("_total Final: ==>>>>>>>",_total);
                      _subtotal = _total - _impuesto; **/
                        //_total=  _total + _importe; 
                        //_impuesto = _total - _subtotal;
                        /**Fin impuestos**/
                       //_total= _total+csubunidad;
                        //_total= _total + _importe;  
                        //_impuesto = _total - _subtotal;
                        /**Fin impuestos**/
                       //_total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                  } //fin for
                  //filtrados.push(articulos_seleccionados);
                  filtrados.push(
                            {
                              "idProd":itemToInsert.idProd,
                              "cantidad":  1,
                              "sub_cantidad":  0,
                              "subunidad":  false,
                              "descuento" : 0,
                              "error" : false, 
                              "img": data_img == null ? [] : data_img.luImagenVO,
                              "item": itemToInsert, 
                              "impuestos": itemsImpuestos 
                            }
                            );
                            // // console.log("cantidad==>",value[0].cantidad)
                            // // console.log("precioVta==>",value[0].listaPrecioVO.precioVta)
                            // // actualiza totales 
                            //precio_unitario = value[0].listaPrecioVO.precioVta / value[0].facConvert;
                            _descuento=  0;
                            //_importe  = precio_unitario;
                            _importe  = 0;
                            let calculos = calcula_impuestos(itemsImpuestos,itemToInsert[0].listaPrecioVO.precioVta,1);
                            console.log("Resultado: ===>", calculos);
                            _subtotal= _subtotal +  calculos.base;
                            _impuesto = _impuesto + calculos.iva + calculos.ieps;
                            //_total= _importe;
                            _total= _subtotal + _impuesto ;
                            /**
                            var unidades_subtotal = 1 * (itemToInsert.listaPrecioVO.precioVta);
          
                            _subtotal= _subtotal+ unidades_subtotal
                            _descuento= _descuento + 0;
                            //impuestos
                            //_importe  = unidades_subtotal;
                            _importe  = 0;
                            itemsImpuestos.forEach(item => {
                              console.log("item", item)
                              if(item.flag == 1){
                                console.log("itemImpuesto",item.porcentaje);
                                //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                                _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
                                
                              }
                            });
                            //console.log("_impuesto: ==>>>>>>>",_impuesto);
                            _impuesto = _impuesto + _importe;
                            //console.log("_impuesto: ==>>>>>>>",_impuesto);
                         //console.log("Importe Final: ==>>>>>>>",_importe);
                         //Fin impuestos
                          _total= _total + unidades_subtotal;
                          //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                          //console.log("_total Final: ==>>>>>>>",_total);
                          _subtotal = _total - _impuesto; **/
                            //_total=  _total + _importe; 
                            //_impuesto = _total - _subtotal;
                            /**Fin impuestos**/
                           //_total= _total+csubunidad;
                            //_total= _total + _importe;  
                            //_impuesto = _total - _subtotal;
                            /**Fin impuestos**/
                           //_total= _total+(value[0].listaPrecioVO.precioVta);
                   /* var itemExist = _tableArticulos.filter(row => row['idProd'] == value[0].idProd);
                   
                   //valida que no este en la tabla
                       if (itemExist.length === 0 ) { 
                          console.log("===>no esta en la tabla");
                         for (let i = 0; i < _tableArticulos.length; i++) {
                           filtrados.push(_tableArticulos[i]);
                             // actualiza totales para los que estan en la tabla
                             
                             var precio_unitario = 0;
                             var csubunidad = 0;
                              if(_tableArticulos[i].item[0].facConvert !== 0){
                                 precio_unitario = _tableArticulos[i].item[0].listaPrecioVO.precioVta / _tableArticulos[i].item[0].facConvert;
                                 csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                                 _subtotal= _subtotal + csubunidad;
                                 _descuento= _descuento + 0;
                                 _total= _total+csubunidad;
                              }
                              _subtotal= _subtotal+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                              _descuento= _descuento + 0;
                              _total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                         } //fin for
                         
                         filtrados.push(
                                   {
                                     "idProd":value[0].idProd,
                                     "cantidad":  0,
                                     "sub_cantidad":  parseInt(1),
                                     "subunidad":  false,
                                     "descuento" : 0,
                                     "error" : false, 
                                     "img": data_img == null ? [] : data_img.luImagenVO,
                                     "item": value 
                                   }
                                   );
                                   
                                   //actualiza sub unidades
                                     var precio_unitario = 0;
                                     var csubunidad = 0;
                                     if(value[0].facConvert !== 0){
                                         
                                         precio_unitario = value[0].listaPrecioVO.precioVta / value[0].facConvert;
                                         console.log("precio_unitario",precio_unitario)
                                         csubunidad = precio_unitario;
                                         console.log("csubunidad", csubunidad); 
                                         _subtotal=  _subtotal + csubunidad;
                                         _descuento=  _descuento + 0;
                                         _total= _total + csubunidad;
                                     }
                                
                                
                       }else{
                           console.log("===>si  esta en la tabla");
               
                         for (let i = 0; i < _tableArticulos.length; i++) {
                           if(_tableArticulos[i].idProd === value[0].idProd){
                             
                             filtrados.push(
                                               {
                                                 "idProd":value[0].idProd,
                                                 "cantidad":  _tableArticulos[i].cantidad,
                                                 "sub_cantidad":  parseInt(_tableArticulos[i].sub_cantidad) + 1,
                                                 "subunidad":  _tableArticulos[i].subunidad,
                                                 "descuento" : _tableArticulos[i].descuento,
                                                 "error" : _tableArticulos[i].error, 
                                                 "img": _tableArticulos[i].img,
                                                 "item": _tableArticulos[i].item 
                                               }
                                               );
                                               
                                               
                                               //actualiza sub unidades
                                               var precio_unitario = 0;
                                               var csubunidad = 0;
                                                 if(_tableArticulos[i].item[0].facConvert !== 0){
                                                     precio_unitario = _tableArticulos[i].item[0].listaPrecioVO.precioVta / _tableArticulos[i].item[0].facConvert;
                                                     csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                                                     _subtotal= _subtotal + csubunidad;
                                                     _descuento= _descuento + 0;
                                                     _total= _total+csubunidad;
                                                 }
               
                                   // actualiza unidades
                                   _subtotal= _subtotal+((parseInt(_tableArticulos[i].cantidad) +1 ) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                                   _descuento= _descuento + 0;
                                  _total= _total+((parseInt(_tableArticulos[i].cantidad) + 1 ) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                                           
                           } else{
                             filtrados.push(_tableArticulos[i]);
                              //actualiza subunidades     
                             var precio_unitario = 0;
                             var csubunidad = 0;
                              if(_tableArticulos[i].item[0].facConvert !== 0){
                                precio_unitario = _tableArticulos[i].item[0].listaPrecioVO.precioVta / _tableArticulos[i].item[0].facConvert;
                                 csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                                 _subtotal= _subtotal + csubunidad;
                                 _descuento= _descuento + 0;
                                 _total= _total+csubunidad;
                              }
                             
                             // actualiza totales
                                  _subtotal= _subtotal+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                                   _descuento= _descuento + 0;
                                  _total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                           }
               
                         }
                       } */
               
                    
               
               
                   }else{  // fin if  tabla con datos  - else tabla vacia
                 //   //  tabla vacia
                 filtrados.push(
                  {
                    "idProd":itemToInsert.idProd,
                    "cantidad":  1,
                    "sub_cantidad":  0,
                    "subunidad":  false,
                    "descuento" : 0,
                    "error" : false, 
                    "img": data_img == null ? [] : data_img.luImagenVO,
                    "item": itemToInsert,
                    "impuestos": itemsImpuestos
                  }
                  );
                  // console.log("cantidad==>",value[0].cantidad)
                  // console.log("precioVta==>",value[0].listaPrecioVO.precioVta)
                  // actualiza totales
                  //_subtotal= _subtotal+(value[0].listaPrecioVO.precioVta);
                  _descuento=  0;
                  //_importe  = precio_unitario;
                  _importe  = 0;
                  let calculos = calcula_impuestos(itemsImpuestos,itemToInsert.listaPrecioVO.precioVta,1);
                  console.log("Resultado: ===>", calculos);
                  _subtotal= _subtotal +  calculos.base;
                  _impuesto = _impuesto + calculos.iva + calculos.ieps;
                  //_total= _importe;
                  _total= _subtotal + _impuesto ;
                  /**
                  var unidades_subtotal = 1 * (value[0].listaPrecioVO.precioVta);
                  _subtotal= _subtotal+ unidades_subtotal
                  _descuento= _descuento + 0;
                  //impuestos
                  //_importe  = unidades_subtotal;
                  _importe  = 0;
                  itemsImpuestos.forEach(item => {
                    console.log("item", item)
                    if(item.flag == 1){
                      console.log("itemImpuesto",item.porcentaje);
                      _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
                      
                    }
                  });
                   
                  _total=  unidades_subtotal; //_total + _importe;  
                  _impuesto =  _importe;//_total - _subtotal;
                  _subtotal = _total - _impuesto; **/
                  /**Fin impuestos**/
                 //_total= _total+( value[0].listaPrecioVO.precioVta);
                    // console.log("===>tabla vacia")
                    // filtrados.push(
                    //  {
                    //    "idProd":value[0].idProd,
                    //    "cantidad":  1,
                    //    "sub_cantidad":  1 >=value[0].facConvert ? parseInt(0) : parseInt(1),
                    //    "subunidad":  false,
                    //    "descuento" : 0,
                    //    "error" : 1 >= value[0].facConvert ? true : false, 
                    //    "img": data_img == null ? [] : data_img.luImagenVO,
                    //    "item": value 
                    //  }
                    //  );
                     
                    //  //actualiza sub unidades
                    //  var precio_unitario = 0;
                    //  var csubunidad = 0;
                    //   if(value[0].facConvert !== 0){
                         
                    //       precio_unitario = value[0].listaPrecioVO.precioVta / value[0].facConvert;
                    //       console.log("precio_unitario",precio_unitario)
                    //       csubunidad = precio_unitario;
                    //       console.log("csubunidad", csubunidad); 
                    //       _subtotal= csubunidad;
                    //       _descuento=  0;
                    //       _total= csubunidad;
                    //   }
                  
               
                 }
               
               //Actualiza totales
               
                 dispatch({
                   type: SET_RESUME,
                   payload: { subtotal: ccyFormat(_subtotal),descuento: _descuento, impuesto: ccyFormat(_impuesto), total:ccyFormat(_total)}
               });
               
               dispatch({
                 type: SET_CART,
                 payload: filtrados
               });
               
               dispatch({
                 type:SET_BACKDROP,
                 payload: false
                 });
               
                    //fin if success impuestos
                    }else{
                                                              
                      dispatch({
                        type: SET_SNACKBAR,
                        payload:{open:true,text:"Error al consultar impuestos",severity: "error"}
                      });   
                    }
                    }) //fin consulta impuestos
                    .catch(err => {
                      console.log(err)
                    dispatch({
                      type:SET_BACKDROP,
                      payload: false
                      });
                    dispatch({
                      type: SET_SNACKBAR,
                      payload:{open:true,text:err,severity: "error"}
                    });
                    }); // fin catch de impuestos
               }) //fin consulta img
               .catch(err => {
                 // console.log(err)
                 dispatch({
                   type:SET_BACKDROP,
                   payload: false
                   });
               }) // fin catch de img 
          
               
           } //fin if else fila encontrada
          
          
            dispatch({
              type: SET_SNACKBAR,
              payload:{open:true,text:'Articulo sin factor de conversion',severity:'error'}
            });
            // dispatch({
            //   type:SET_BACKDROP,
            //   payload: false
            //   });
          }
          
          }else{ //fin if lista de precio
            dispatch({
              type: SET_SNACKBAR,
              payload:{open:true,text:'Articulo sin precio',severity:'error'}
            });
            dispatch({
              type:SET_BACKDROP,
              payload: false
              });
          } // fin lista de precio
          
          dispatch({
            type:SET_BACKDROP,
            payload: false
            });
          //backdrop(false) //Lux;

        }else{
          console.log("prodSalesVO",data.prodSalesVO)
          dispatch({
            type:SET_ARTICULOS_ENCONTRADOS,
            payload: data.prodSalesVO
            });
            dispatch({
              type:SET_BACKDROP,
              payload: false
              });
              
                dispatch({
                  type:SET_MODAL_ARTICULOS,
                  payload: true
                  });
        }

    }else{
      //error
    }

    // dispatch({
    //      type:SET_BACKDROP,
    //      payload: false
    //      });
    //      dispatch({
    //       type:BUSQUEDA_PRODUCTO,
    //       payload: data.listaPrecioVO.luProductoVO
    //       });
      /*       dispatch({
              type:BUSQUEDA_PRODUCTO,
              payload: []
              });
              dispatch({
                type:BUSQUEDA_PRODUCTO,
                payload: data.LuProductoVOs
                });
                  dispatch({
                    type:SET_BACKDROP,
                    payload: false
                    }); */

    /*     var itemsFilter =[];
        var i =1;
        data.listaPrecioVO.forEach(element => {
                
                //    console.log  (element.luProductoVO);
                itemsFilter.push(element.luProductoVO);
                //console.log(i);
                //console.log(data.listaPrecioVO.length);
                if(i == data.listaPrecioVO.length){
                    //console.log("itemsFilter",itemsFilter);
              dispatch({
                type:BUSQUEDA_PRODUCTO,
                payload: itemsFilter
                });
                  dispatch({
                    type:SET_BACKDROP,
                    payload: false
                    });
                }
                i++;
                // return element.luProductoVO;
              }); */
  })
  .catch(err => {
    console.log(err);

    dispatch({
      type:SET_BACKDROP,
      payload: false
      });
      dispatch({
        type: SET_SNACKBAR,
        payload:{open:true,text:'Error al Buscar un Producto por '+indexTxt,severity:'error'}
    });
  });


}else{
  dispatch({
    type:SET_BACKDROP,
    payload: false
    });
    dispatch({
      type: SET_SNACKBAR,
      payload:{open:true,text:'Favor de Buscar por una valor mas largo.',severity:'error'}
  });
/*   get_all_productos_pagination(0,100).then(data => {
    console.log(data);
    dispatch({
      type:SET_PRODUCTOS,
      payload: data.LuProductoVOs
      });
      dispatch({
        type:SET_BACKDROP,
        payload: false
        });
  })
  .catch(err => {  
    dispatch({
      type:SET_BACKDROP,
      payload: false
      });
      dispatch({
        type: SET_SNACKBAR,
        payload:{open:true,text:'Error al Buscar un Producto.',severity:'error'}
    });
  }) */
}
  // dispatch({
  //   type:BUSQUEDA_PRODUCTO_PRECIO,
  //   payload: getFilteredByKey(list, "producDesccorta", value)
  // });
},


set_movimientos(user){
  console.log("user ==>",user)      
  console.log("_fechaini",_fechaini());
  console.log("_fechafin",_fechafin());

 var fecha1= _fechaini();
 var fecha2= _fechafin();
 dispatch({
   type:SET_ALM_MOVS,
   payload:  []
   });
  get_all_movs_det(user.almacen, fecha1, fecha2 ).then(data => {

    console.log("data:",data)
    console.log("data.tipo", data.tipo);
    if(data.tipo === "success"){  


      //if(response.id != 0){
     
        //console.log("data.value.", data.value);
        //console.log("data.value.movimientoAlmVOs", data.value.movimientoAlmVOs);
        //console.log("filtrados:", filterContain(data.value.movimientoAlmVOs, "tipoCarga","PEDIDO"));
        const filtrados = filterContain(data.value.movimientoAlmVOs, "tipoCarga","PEDIDO");
        console.log("filtrados:", filtrados);
        var grandTotal=0;
        var importesList=[];
        var total = 0;

        dispatch({
          type:SET_ALM_MOVS,
          payload:  filtrados
          });


        filtrados.map((item, i) => {
          //console.log(item);
           total = 0;
          item.almDetalleVOs.map((itemDetalle, j) => {
            console.log("Detalle "+j+" : "+itemDetalle);
            var importe = formato_Numero(((itemDetalle.cantidad * itemDetalle.facConvert ) * itemDetalle.precioVta),2, '.', ',');
            //console.log("Importe Lux:"+ importe);
            total = parseFloat(total) + parseFloat(importe);
            grandTotal = parseFloat(grandTotal) + parseFloat(importe); 
           
          })
          importesList.push({
            "id": item.id,
            "total": total
          });
        })
        
      //   
        
          dispatch({
            type:SET_ALM_MOVS_TOTALES,
            payload:  {
                   "grandTotal":grandTotal,
                   "totales":importesList,    
               }
            });
          //SET_ALM_MOVS_TOTALES
          dispatch({
            type:SET_BACKDROP,
            payload: false
          })
        
//data.value.movimientoAlmVOs
      //}else{
        
        //seterrorlg("Usuario Invalido.")
        
      //}
     }else{
       console.log(data.value.message); 
      //backdrop(false);
      //set_mensage("Error:"+data.value.message,"error")
      dispatch({
        type:SET_BACKDROP,
        payload: false
      })
          dispatch({
            type: SET_SNACKBAR,
            payload:{open:true,text:data.value.message,severity: "error"}
        });
     }
       


   })
   .catch(err => {
     console.log(err)
     dispatch({
                           type:SET_BACKDROP,
                           payload: false
                         })
   })       
/*   get_movimientos(value.almacen).then(data => {
   
   
   console.log("data movimientos ==>",data)
       if(data.tipo === "success"){

         dispatch({
           type:SET_ALM_MOVS,
           payload: filterContain(data.value.movimientoAlmVOs, "tipoCarga","PEDIDO")
           });
           //data.value.movimientoAlmVOsdata.value.movimientoAlmVOs
           dispatch({
             type:SET_BACKDROP,
             payload: false
             });
          
        }else{
         dispatch({
           type:SET_BACKDROP,
           payload: false
         })
             dispatch({
               type: SET_SNACKBAR,
               payload:{open:true,text:data.value.message,severity: "error"}
           });
        }
   
   })
   .catch(err =>{ 
     console.log(err)
   //   dispatch({
   //     type: SET_SNACKBAR,
   //     payload:{open:true,text:data.value.message,severity: "error"}
   // });
   dispatch({
     type:SET_BACKDROP,
     payload: false
   })
   }) */

 
},
  //Agregar a carrito por unidad
 /*  add_cart(value, articulos_seleccionados){

    console.log("===>newValue", value);
    console.log("===>Data",articulos_seleccionados);
   let _tableArticulos = articulos_seleccionados;
   let filtrados = [];
   let _subtotal = 0;
   let _descuento = 0;
   let _total = 0;
  
   if(value[0].listaPrecioVO !== null){
  
  get_img_by_id(value[0].idProd).then(data_img => {
  
       
  
  //// console.log("img data",data_img);
  
  
     if(_tableArticulos.length > 0){
   //     // tabla con datos
     // console.log("===>tabla con datos")
     
     var itemExist = _tableArticulos.filter(row => row['idProd'] == value[0].idProd);
     // console.log("===>itemExist",itemExist)
     //valida que no este en la tabla
         if (itemExist.length === 0 ) { 
           // console.log("===>no esta en la tabla");
           for (let i = 0; i < _tableArticulos.length; i++) {
             filtrados.push(_tableArticulos[i]);
               // console.log("_tableArticulos[i]",  _tableArticulos[i])
               // actualiza totales para los que estan en la tabla
               
               var precio_unitario = 0;
               var csubunidad = 0;
                if(_tableArticulos[i].item[0].facConvert !== 0){
                   // console.log("====>factor con dato") 
                   // console.log("_tableArticulos[i]",_tableArticulos[i])
                   // console.log("precio venta", _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                   // console.log("factor", _tableArticulos[i].item[0].facConvert);
                   precio_unitario = _tableArticulos[i].item[0].listaPrecioVO.precioVta / _tableArticulos[i].item[0].facConvert;
                   // console.log("precio_unitario",precio_unitario)
                   csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                   // console.log("csubunidad", csubunidad); 
                   _subtotal= _subtotal + csubunidad;
                   _descuento= _descuento + 0;
                   _total= _total+csubunidad;
                }
                _subtotal= _subtotal+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                _descuento= _descuento + 0;
                _total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
           } //fin for
           //filtrados.push(articulos_seleccionados);
           filtrados.push(
                     {
                       "idProd":value[0].idProd,
                       "cantidad":  1,
                       "sub_cantidad":  0,
                       "subunidad":  false,
                       "descuento" : 0,
                       "error" : false, 
                       "img": data_img == null ? [] : data_img.luImagenVO,
                       "item": value 
                     }
                     );
                     // // console.log("cantidad==>",value[0].cantidad)
                     // // console.log("precioVta==>",value[0].listaPrecioVO.precioVta)
                     // // actualiza totales 
                     _subtotal= _subtotal+(value[0].listaPrecioVO.precioVta);
                     _descuento= _descuento + 0;
                    _total= _total+(value[0].listaPrecioVO.precioVta);
                  
         }else{
           // console.log("===>si  esta en la tabla");
  
           for (let i = 0; i < _tableArticulos.length; i++) {
             //filtrados.push(_tableArticulos[i]);
             if(_tableArticulos[i].idProd === value[0].idProd){
               // console.log("==> encontro el valor sumar 1");
               filtrados.push(
                                 {
                                   "idProd":value[0].idProd,
                                   "cantidad":  parseInt(_tableArticulos[i].cantidad) + 1,
                                   "sub_cantidad":  _tableArticulos[i].sub_cantidad,
                                   "subunidad":  _tableArticulos[i].subunidad,
                                   "descuento" : _tableArticulos[i].descuento,
                                   "error" : _tableArticulos[i].error, 
                                   "img": _tableArticulos[i].img,
                                   "item": _tableArticulos[i].item 
                                 }
                                 );
                                 //console.log("cantidad==>",_tableArticulos[i].cantidad)
                                 //console.log("precioVta==>",_tableArticulos[i].item[0].  listaPrecioVO.precioVta)  
                                 
                                 //actualiza sub unidades
                                 var precio_unitario = 0;
                                 var csubunidad = 0;
                                   if(_tableArticulos[i].item[0].facConvert !== 0){
                                       // console.log("====>factor con dato") 
                                       // console.log("_tableArticulos[i]",_tableArticulos[i])
                                       // console.log("precio venta", _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                                       // console.log("factor", _tableArticulos[i].item[0].facConvert);
                                       precio_unitario = _tableArticulos[i].item[0].listaPrecioVO.precioVta / _tableArticulos[i].item[0].facConvert;
                                       // console.log("precio_unitario",precio_unitario)
                                       csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                                       // console.log("csubunidad", csubunidad); 
                                       _subtotal= _subtotal + csubunidad;
                                       _descuento= _descuento + 0;
                                       _total= _total+csubunidad;
                                   }
  
                     // actualiza unidades
                     _subtotal= _subtotal+((parseInt(_tableArticulos[i].cantidad) +1 ) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                     _descuento= _descuento + 0;
                    _total= _total+((parseInt(_tableArticulos[i].cantidad) + 1 ) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                             
             } else{
               filtrados.push(_tableArticulos[i]);
                //actualiza subunidades     
               var precio_unitario = 0;
               var csubunidad = 0;
                if(_tableArticulos[i].item[0].facConvert !== 0){
                   // console.log("====>factor con dato") 
                   // console.log("_tableArticulos[i]",_tableArticulos[i])
                   // console.log("precio venta", _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                   // console.log("factor", _tableArticulos[i].item[0].facConvert);
                   precio_unitario = _tableArticulos[i].item[0].listaPrecioVO.precioVta / _tableArticulos[i].item[0].facConvert;
                   // console.log("precio_unitario",precio_unitario)
                   csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
                   // console.log("csubunidad", csubunidad); 
                   _subtotal= _subtotal + csubunidad;
                   _descuento= _descuento + 0;
                   _total= _total+csubunidad;
                }
               
               // actualiza totales
                    _subtotal= _subtotal+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
                     _descuento= _descuento + 0;
                    _total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
             }
  
           }
         }
  
      
  
  
     }else{
   //   //  tabla vacia
      // console.log("===>tabla vacia")
      filtrados.push(
       {
         "idProd":value[0].idProd,
         "cantidad":  1,
         "sub_cantidad":  0,
         "subunidad":  false,
         "descuento" : 0,
         "error" : false, 
         "img": data_img == null ? [] : data_img.luImagenVO,
         "item": value 
       }
       );
       // console.log("cantidad==>",value[0].cantidad)
       // console.log("precioVta==>",value[0].listaPrecioVO.precioVta)
       // actualiza totales
       _subtotal= _subtotal+(value[0].listaPrecioVO.precioVta);
       _descuento= _descuento + 0;
      _total= _total+( value[0].listaPrecioVO.precioVta);
  
   }
  
  
  
   
   //resumen_orden: { subtotal: 0,descuento: 0,total:0},
   //// console.log("_tableArticulos",_tableArticulos)
  
  
  
   // for (let i = 0; i < filtrados.length; i++) {
   //   //filtrados.push(_tableArticulos[i]);
   //   _subtotal= _subtotal+(filtrados[i].cantidad*value[0].listaPrecioVO.precioVta);
   //   _descuento= _descuento + 0;
   //   _total= _total+(filtrados[i].cantidad*value[0].listaPrecioVO.precioVta);
   // }
  
  
   dispatch({
     type: SET_RESUME,
     payload: { subtotal: getValueSplit(_subtotal),descuento: _descuento, total:getValueSplit(_total)}
  });
  
  dispatch({
   type: SET_CART,
   payload: filtrados
  });
  
  dispatch({
   type:SET_BACKDROP,
   payload: false
   });
  
  //fin consulta img
  })
  .catch(err => {
   // console.log(err)
   dispatch({
     type:SET_BACKDROP,
     payload: false
     });
  })
  
  }else{
   dispatch({
     type: SET_SNACKBAR,
     payload:{open:true,text:'Articulo sin precio',severity:'error'}
   });
   dispatch({
     type:SET_BACKDROP,
     payload: false
     });
  }
  
    
  }, */
  _setModal(value){
    dispatch({
      type:SET_MODAL_ARTICULOS,
      payload: value
      });
  },
   })