import { getValueSplit } from "./Validator";

export const ordenarJSON = (data, key, orden) => {
   return data.sort(function (a, b) {
       var x = a[key],
       y = b[key];

       if (orden === 'asc') {
           return ((x < y) ? -1 : ((x > y) ? 1 : 0));
       }

       if (orden === 'desc') {
           return ((x > y) ? -1 : ((x < y) ? 1 : 0));
       }
   });
}

export const filtracionPorID = (array, key, value) => {
    //console.log("array", array);
    //console.log("key", key);
    //console.log("value", value);
    return array.filter(function(e) {
      return e[key] == value;
    });
  }
 
  
  export const filterContain = (array, key ,value) => {
    return array.filter(name => name[key].toLowerCase().search(value.toLowerCase()) !== -1);
  };


  

  export const beep =()=> {
    //this.playSound();
    const sound = new Audio();
    sound.src = "./../sound/beep-29.mp3";
    sound.play();
  }
  export const clearSound =() => {
    this.playSound("./../sound/button-21.mp3");
  }
  export const playSound =(src)=> {
    const sound = new Audio();
    sound.src = src;
    sound.play();
  //  sound.onended = () => delete(sound);
  }

  
  
  export const getCantidad = (value) => {
    //console.log("value ==>"+value);
    var partsArray = value.toString().split('.');
    return partsArray[0];
  };
  
  export const getSubcantidad = (value, factor) => {
    //console.log("value ==>",value);
    //console.log("factor ==>",factor);
    var partsArray = value.toString().split('.');
    //console.log("factor ==>",partsArray[1]);
    //console.log("resutl ==>",(partsArray[1] * factor ));
    return ((partsArray[1] * factor)/ 100 );
  };


  export const ccyFormat = (num) => {
    return `${num.toFixed(2)}`;
  };


  export const calcula_impuestos = (itemsImpuestos, precio, cantidad) => {
    var iva= 0;
    var ieps= 0;
    var iotros= 0;
    var precio_unitario  = precio * cantidad;
    itemsImpuestos.forEach(item => {
      console.log("impuesto a sumar==>", item)
      if(item.flag == 1){

        console.log("itemImpuesto Porcentaje ==>",item.porcentaje);
        if(item.tipoImpuesto === "IVA"){
          iva = iva + item.porcentaje
        }else if(item.tipoImpuesto === "IEPS"){
          ieps = ieps + item.porcentaje;
        }else{
          iotros = iotros + item.porcentaje;
        }
        
      }
    });
    console.log("IVA:", iva);
    console.log("IEPS:", ieps);
    console.log("IOTROS:", iotros);

    console.log("precio_unitario", precio_unitario);
    console.log("(iva / 100)", ((iva / 100) + 1));
    var base = precio_unitario / ( (iva / 100) + 1 );
    console.log("base", base);
    console.log("(iva / 100)", ((iva / 100)));
    var base_iva = base * ( (iva / 100));
    console.log("base iva", base_iva);
    console.log("base iva + base ", base_iva +"+" +base);
    var total = base + base_iva;
    console.log("total", total);
    var base_ieps = 0;
    if(ieps > 0){
      base = base / ( (ieps / 100) + 1 );
      console.log("(ieps / 100)", ((ieps / 100) + 1));
      console.log("base", base);
      console.log("(iva / 100)", ((ieps / 100)));
      base_ieps = base * ( (ieps / 100));
      console.log("base_ieps", base_ieps);
      console.log("base + base_ieps + base_iva ",base +"+"+ base_iva +"+" +base_ieps);
      total = base + base_ieps +  base_iva;
      console.log("total", total);
    }
    
    
    var itemToReturn= {
      base : base,
      ieps : base_ieps,
      iva: base_iva
    };
    return itemToReturn;
  };

  export const formato_Numero = (numero, decimales, separadorDecimal, separadorMiles) => {
    var partes, array;
    if (!isFinite(numero) || isNaN(numero = parseFloat(numero))) {
        return "";
    }
    if (typeof separadorDecimal === "undefined") {
        separadorDecimal = ",";
    }
    if (typeof separadorMiles === "undefined") {
        separadorMiles = "";
    }

    // Redondeamos
    if (!isNaN(parseInt(decimales))) {
        if (decimales >= 0) {
            numero = numero.toFixed(decimales);
        } else {
            numero = (
                    Math.round(numero / Math.pow(10, Math.abs(decimales))) * Math.pow(10, Math.abs(decimales))
                    ).toFixed();
        }
    } else {
        numero = numero.toString();
    }

    // Damos formato
    partes = numero.split(".", 2);
    array = partes[0].split("");
    for (var i = array.length - 3; i > 0 && array[i - 1] !== "-"; i -= 3) {
        array.splice(i, 0, separadorMiles);
    }
    numero = array.join("");
    if (partes.length > 1) {
        numero += separadorDecimal + partes[1];
    }

    return numero;
}


export const _getData = (value, index) =>{
  //console.log("value_origin",value)
  //const _values = value.toString().split('.');
  const _values = value.cantidad.toString().split('.');
    //const values = detalleRow.cantidad.split('-');
   // console.log( "values"+ _values);
    // "0"//values !== [] ?  values[1] : 0 
    //detalleRow.cantidad.split('-')
    //facConvert
    if(_values !== []){

      if(index === 1){
        //return _values.length !== 1  ? _values[1] :  "0"
    //    console.log("value1",_values[index])
        // if(_values[index] == null){
        //   console.log("indefinido o 0")
        // }else{
        //   console.log("tiene valor")
        // }
        //return "0";.toString().concat(".",
        return  getValueSplit(_values[index] == null ? "0" : parseFloat("0".concat(".",_values[index])) * parseFloat(value.facConvert));
      }else{
        //return _values.length !== 1 ? _values[0] : _values
        //console.log("value0",_values[index])
        return getValueSplit(_values[index] == null  ? "0" : _values[index]); 
        //return "0";
        }
    }else{
      return "0";
    }
    
}