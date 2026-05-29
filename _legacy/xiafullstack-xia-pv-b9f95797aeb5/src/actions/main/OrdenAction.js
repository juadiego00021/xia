import 
{ 
  SET_SNACKBAR, SET_BACKDROP, SET_CART, SET_RESUME
} from '../ActionMain';
import { get_all } from "../../services/main";
import { SET_PRODUCTOS } from '../ActionMain';
// import { _today } from "../../Utils/Fecha";
import { getValueSplit } from "./../../Utils/Validator";
import { ccyFormat, calcula_impuestos } from "./../../Utils/Utils";
import { get_img_by_id, get_all_movs_det, get_all_gpoimpuestos_producto } from "./../../services/main";


export const mapStateToProps = ({MainReducer}) => {
   //console.log(reducer);
   const { articulos_seleccionados } = MainReducer;
    return { articulos_seleccionados };
  }
  
 export const mapDispatchToProps = dispatch =>({

  backdrop(value){
    dispatch({
      type:SET_BACKDROP,
      payload: value
      });
  },
  remove_cart(value, articulos_seleccionados){
    // console.log("===>removeValue", value);
    // console.log("===>removeValue", value.idProd);
    // console.log("===>Data",articulos_seleccionados);
    let _tableArticulos = articulos_seleccionados;
    let filtrados = [];
    let _subtotal = 0;
    let _descuento = 0;
    let _total = 0;
    let _impuesto = 0;
    let _importe = 0;
  //consulta de impuestos
  var itemsImpuestos = [];


    for (let i = 0; i < _tableArticulos.length; i++) {
      //
       if(_tableArticulos[i].idProd !== value.idProd){
         filtrados.push(_tableArticulos[i]);
        //  _subtotal= _subtotal+(_tableArticulos[i].cantidad*312.44);
        //  _descuento= _descuento + 0;
        //  _total= _total+(_tableArticulos[i].cantidad*312.44);
        //actualiza sub unidades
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
              /**
              // console.log("precio_unitario",precio_unitario)
              csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
              // console.log("csubunidad", csubunidad); 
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
         _subtotal= _subtotal+ unidades_subtotal;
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
        // _total= _total + _importe;  
        // _impuesto = _total - _subtotal;
        /**Fin impuestos**/
        //_total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
       }

      

    }

   

    dispatch({
      type: SET_RESUME,
      payload: { subtotal: ccyFormat(_subtotal),descuento: _descuento, impuesto: ccyFormat(_impuesto), total:ccyFormat(_total)}
  });
  
  dispatch({
    type: SET_CART,
    payload: filtrados
  });

    
  },
  
  updateValue(value, row, articulos_seleccionados){
    // console.log("===>updateValue", value);
    // console.log("===>row", row);
     console.log("===>Data",articulos_seleccionados);
    let _tableArticulos = articulos_seleccionados;
    let filtrados = [];
    let _subtotal = 0;
    let _descuento = 0;
    let _total = 0;
    let _impuesto = 0;
    let _importe = 0;
 //consulta de impuestos
 var itemsImpuestos = [];
//  var itemToFind = {
//    "idImpuesto":value[0].idProd
//  }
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
//if(value.length >= 0  ){
    for (let i = 0; i < _tableArticulos.length; i++) {
      //
       if(_tableArticulos[i].idProd === row.idProd){
         // console.log("encuentra item a actualizar");
        filtrados.push({
            "idProd":_tableArticulos[i].idProd,
            "cantidad":  value,
            "sub_cantidad":   _tableArticulos[i].sub_cantidad,
            "subunidad":  _tableArticulos[i].subunidad,
            "descuento" : _tableArticulos[i].descuento,
            "error" : _tableArticulos[i].error, 
            "img": _tableArticulos[i].img,
            "item": _tableArticulos[i].item,
            "impuestos": _tableArticulos[i].impuestos  
          });
        //   _subtotal= _subtotal+((value === "" ? 0 : value)*312.44);
        //  _descuento= _descuento + 0;
        //   _total= _total+((value === "" ? 0 : value)*312.44);
          // console.log("cantidad==>",value)
          // console.log("precioVta==>",_tableArticulos[i].item[0].listaPrecioVO.precioVta)
          //actualiza sub unidades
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
                /**
                // console.log("precio_unitario",precio_unitario)
                csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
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
           
           //_total=  _total + _importe; 
           //_impuesto = _total - _subtotal;
          // console.log("_impuesto: ==>>>>>>>",_impuesto);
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

            _descuento=  0;
            //_importe  = precio_unitario;
            _importe  = 0;
            let calculos = calcula_impuestos(_tableArticulos[i].impuestos,_tableArticulos[i].item.listaPrecioVO.precioVta,(value === "" ? 0 : value));
            console.log("Resultado: ===>", calculos);
            _subtotal= _subtotal +  calculos.base;
            _impuesto = _impuesto + calculos.iva + calculos.ieps;
            //_total= _importe;
            _total= _subtotal + _impuesto ;

            /**
            var unidades_subtotal  = ((value === "" ? 0 : value) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
           _subtotal= _subtotal+ unidades_subtotal;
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
               //Fin impuestos
                _total= _total + unidades_subtotal;
                //console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                //console.log("_total Final: ==>>>>>>>",_total);
                _subtotal = _total - _impuesto; **/
                  //_total=  _total + _importe; 
                  //_impuesto = _total - _subtotal;
                  /**Fin impuestos**/
                 //_total= _total+csubunidad;
                  /**Fin impuestos**/
           //_total= _total+((value === "" ? 0 : value) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
       }else{
         // console.log("items que no editara")
        filtrados.push(_tableArticulos[i]);
        // _subtotal= _subtotal+(_tableArticulos[i].cantidad*312.44);
        // _descuento= _descuento + 0;
        // _total= _total+(_tableArticulos[i].cantidad*312.44);
        //actualiza sub unidades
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
              /**
              // console.log("precio_unitario",precio_unitario)
              csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
              // console.log("csubunidad", csubunidad); 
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
          //Calculo de Unidades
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
        
        //_total= _total + _importe;  
        ///_impuesto = _total - _subtotal;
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
        /**Fin impuestos**/
        //_total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
       }

      

    } //fin for

    // for (let i = 0; i < _tableArticulos.length; i++) {
    //   //console.log("for data",_tableArticulos[i])
    //   _subtotal= _subtotal+(_tableArticulos[i].cantidad*312.44);
    //   _descuento= _descuento + 0;
    //   _total= _total+(_tableArticulos[i].cantidad*312.44);
    // }



  
  dispatch({
    type: SET_CART,
    payload: filtrados
  });

  dispatch({
    type: SET_RESUME,
    payload: { subtotal: ccyFormat(_subtotal),descuento: _descuento, impuesto: ccyFormat(_impuesto),total:ccyFormat(_total)}
});
//}


  },


  updateValueSubUnidad(value, row, articulos_seleccionados){
     console.log("===>updateValue", value);
    // console.log("===>row", row);
    // console.log("===>Data",articulos_seleccionados);
    let _tableArticulos = articulos_seleccionados;
    let filtrados = [];
    let _subtotal = 0;
  let _descuento = 0;
  let _total = 0;
  let _impuesto = 0;
  let _importe = 0;
//consulta de impuestos
var itemsImpuestos = [];

//if(value.length >= 0  ){
    for (let i = 0; i < _tableArticulos.length; i++) {
      //
       if(_tableArticulos[i].idProd === row.idProd){
         console.log("*****encuentra item a actualizar*****");
        filtrados.push({
            "idProd":_tableArticulos[i].idProd,
            "cantidad":  _tableArticulos[i].cantidad,
            "sub_cantidad":  value,
            "subunidad":  _tableArticulos[i].subunidad,
            "descuento" : _tableArticulos[i].descuento,
            "error" : value >= _tableArticulos[i].item.facConvert ? true : false, // _tableArticulos[i].error, 
            "img": _tableArticulos[i].img,
            "item": _tableArticulos[i].item, 
            "impuestos": _tableArticulos[i].impuestos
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
                 _descuento=  0;
                 //_importe  = precio_unitario;
                 _importe  = 0;
                 let calculos = calcula_impuestos(_tableArticulos[i].impuestos,precio_unitario,value);
                 console.log("Resultado: ===>", calculos);
                 _subtotal= _subtotal +  calculos.base;
                 _impuesto = _impuesto + calculos.iva + calculos.ieps;
                 //_total= _importe;
                 _total= _subtotal + _impuesto ;
                 /**
                 // console.log("precio_unitario",precio_unitario)
                 csubunidad = value * precio_unitario;
                 console.log("value: ==>>>>>>>",value);
                 console.log("precio_unitario: ==>>>>>>>",precio_unitario);
                 console.log("csubunidad: ==>>>>>>>",csubunidad);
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

                      console.log("_importe1: ==>>>>>>>",_importe);
                      console.log("_impuesto: ==>>>>>>>", ( (item.porcentaje / 100) ) );
                      _importe = _importe  + (csubunidad * ( (item.porcentaje / 100) ) );

                      console.log("_importe2: ==>>>>>>>",_importe);
                    }
                  });
                  console.log("_impuesto: ==>>>>>>>",_impuesto);
                  _impuesto = _impuesto + _importe;
                  console.log("_impuesto: ==>>>>>>>",_impuesto);
               //console.log("Importe Final: ==>>>>>>>",_importe);
               //Fin impuestos
                _total= _total + csubunidad;
                console.log("csubunidad Final: ==>>>>>>>",csubunidad);
                console.log("_total Final: ==>>>>>>>",_total);
                _subtotal = _total - _impuesto; **/
                  //_total=  _total + _importe; 
                  //_impuesto = _total - _subtotal;
                  /**Fin impuestos**/
                 //_total= _total+csubunidad;
             }
          // console.log("cantidad==>",value)
          // console.log("precioVta==>",_tableArticulos[i].item.listaPrecioVO.precioVta)
          _descuento=  0;
          //_importe  = precio_unitario;
          _importe  = 0;
          let calculos = calcula_impuestos(_tableArticulos[i].impuestos,_tableArticulos[i].item.listaPrecioVO.precioVta,(_tableArticulos[i].cantidad === "" ? 0 : _tableArticulos[i].cantidad));
          console.log("Resultado: ===>", calculos);
          _subtotal= _subtotal +  calculos.base;
          _impuesto = _impuesto + calculos.iva + calculos.ieps;
          //_total= _importe;
          _total= _subtotal + _impuesto ;
          /**
          var unidades_subtotal = ((_tableArticulos[i].cantidad === "" ? 0 : _tableArticulos[i].cantidad) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);  
          //_subtotal= _subtotal+ unidades_subtotal;
            _descuento= _descuento + 0;
            console.log("unidades_subtotal Final: ==>>>>>>>",unidades_subtotal);
              //impuestos
              //_importe  = unidades_subtotal;  
              _importe  = 0;  
              _tableArticulos[i].impuestos.forEach(item => {
                //console.log("item==>", item)
                if(item.flag == 1){
                  //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                  console.log("_importe Final: ==>>>>>>>",_importe);
                  console.log("_impuesto: ==>>>>>>>", ( (item.porcentaje / 100) ) );
                  _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
                  console.log("_importe Final: ==>>>>>>>",_importe);
                }
              });
              _impuesto = _impuesto + _importe;
              console.log("_impuesto Final: ==>>>>>>>",_impuesto);
              _total= _total + unidades_subtotal; 
              console.log("_total Final: ==>>>>>>>",_total);
                _subtotal = _total - _impuesto;
                console.log("_subtotal Final: ==>>>>>>>",_subtotal); **/
              //_total= _total + _importe;  
              //_impuesto = _total - _subtotal;
              //Fin impuestos
            //_total= _total+((_tableArticulos[i].cantidad === "" ? 0 : _tableArticulos[i].cantidad) * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
       }else{
          console.log("***items que no editara****")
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
               // console.log("precio_unitario",precio_unitario)
               csubunidad = _tableArticulos[i].sub_cantidad * precio_unitario;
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
                  console.log("_importe: ==>>>>>>>",_importe);
                   //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
                   _importe = _importe  + (csubunidad * ( (item.porcentaje / 100) ) );
                   console.log("impuesto: ==>>>>>>>",(item.porcentaje / 100));
                   console.log("_importe: ==>>>>>>>",_importe);
                 }
               });
               
               //_total=  _total + _importe; 
//               _impuesto = _total - _subtotal;
                console.log("_impuesto: ==>>>>>>>",_impuesto);
                console.log("_importe: ==>>>>>>>",_importe);
                _impuesto = _impuesto +  _importe;
               _total= _total+csubunidad;
               console.log("_impuesto: ==>>>>>>>",_impuesto);
                _subtotal = _total - _impuesto;
                console.log("_subtotal: ==>>>>>>>",_subtotal);
               //Fin impuestos
               **/
               //_total= _total+csubunidad;
           }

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
           console.log("unidades_subtotal: ==>>>>>>>",unidades_subtotal);
         _descuento= _descuento + 0;
           //impuestos
           //_importe  = unidades_subtotal; 
           _importe  = 0;  
           _tableArticulos[i].impuestos.forEach(item => {
            //console.log("item==>", item)
            if(item.flag == 1){
              //_importe = _importe  + (_importe * ( (item.porcentaje / 100) ) );
              console.log("_importe: ==>>>>>>>",_importe);
              console.log("impuesto: ==>>>>>>>",(item.porcentaje / 100));
              _importe = _importe  + (unidades_subtotal * ( (item.porcentaje / 100) ) );
              console.log("_importe: ==>>>>>>>",_importe);
            }
          });
          
          //_total= _total + _importe;  
          //_impuesto = _total - _subtotal;
          console.log("_importe: ==>>>>>>>",_importe);
          console.log("_impuesto: ==>>>>>>>",_impuesto);
          _impuesto = _impuesto + _importe;
          //console.log("Importe Final: ==>>>>>>>",_importe);
          //Fin impuestos
           _total= _total + unidades_subtotal;
           console.log("_total: ==>>>>>>>",_total);
           _subtotal = _total - _impuesto;
           console.log("_subtotal: ==>>>>>>>",_subtotal); **/
          /**Fin impuestos**/
         //_total= _total+(_tableArticulos[i].cantidad * _tableArticulos[i].item[0].listaPrecioVO.precioVta);
       }

      

    }

  
  dispatch({
    type: SET_CART,
    payload: filtrados
  });

  dispatch({
    type: SET_RESUME,
    payload: { subtotal: ccyFormat(_subtotal),descuento: _descuento, impuesto: ccyFormat(_impuesto), total:ccyFormat(_total)}
});



  },
// updateTotales(articulos_seleccionados){
//   //console.log("===>updateValue", value);
//  // console.log("===>row", row);

//   let _tableArticulos = articulos_seleccionados;
//   let _subtotal = 0;
//   let _descuento = 0;
//   let _total = 0;
//   console.log("update ===>Data",articulos_seleccionados);
//       for (let i = 0; i < _tableArticulos.length; i++) {
//       //console.log("for data",_tableArticulos[i])
//       _subtotal= _subtotal+(_tableArticulos[i].cantidad*312.44);
//       _descuento= _descuento + 0;
//       _total= _total+(_tableArticulos[i].cantidad*312.44);
//     }


  
//     dispatch({
//       type: SET_RESUME,
//       payload: { subtotal: getValueSplit(_subtotal),descuento: _descuento, total:getValueSplit(_total)}
//   });
// }
//       get_all().then(data => {  
//        console.log(data);
//        get_all().then(data => {

//            dispatch({
//              type:SET_PRODUCTOS,
//              payload: data.LuProductoVOs
//              });


//        })
//        .catch(err => {
//          console.log(err)
//          dispatch({
//                                type:SET_BACKDROP,
//                                payload: false
//                              })
//        })

//        //registro existoso
//     //    dispatch({
//     //     type: SET_SNACKBAR,
//     //     payload:{open:true,text:'Borrado Exitoso',severity:'success'}
//     // });
//     dispatch({
//       type:SET_BACKDROP,
//       payload: false
//     })
//   })
//   .catch(err => {
//     console.log(err)
//     // dispatch({
//     //   type: SET_SNACKBAR,
//     //   payload:{open:true,text:'Error al Guardar.',severity:'error'}
//     // });
//     dispatch({
//       type:SET_BACKDROP,
//       payload: false
//     })
//   })
// },

   


  })