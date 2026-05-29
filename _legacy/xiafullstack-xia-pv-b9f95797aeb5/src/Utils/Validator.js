export  const validaAlpha = (e)=> {
    const re = /[0-9a-zA-Z]+/g;
    if (!re.test(e.key)) {
      e.preventDefault();
    }
  }

  export  const validaNumeros = (e)=> {
    const re = /[0-9]+/g;
    if (!re.test(e.key)) {
      e.preventDefault();
    }
  }

  export  const validaLetras = (e)=> {
    const re = /[a-zA-Z]+/g;
    if (!re.test(e.key)) {
      e.preventDefault();
    }
  }

  export  const validaFloats = (e)=> {
    const re = /^([0-9])*[.]?[0-9]*$/;
    if (!re.test(e.key)) {
      e.preventDefault();
    }
  }

  export  const valida2Decimales = (e)=> {
    const re =  /^[0-9]{2}$/;
    if (!re.test(e.key)) {
      e.preventDefault();
    }
  }

  export const getValueSplit = (value) =>{
    //console.log("value_origin",value)
    //const _values = value.toString().split('.');
    const _values = value.toString().split('.');
    //.substr(0, 10)
      if(_values !== []){

        // if(index === 1){
          //return _values.length !== 1  ? _values[1] :  "0"
        //  console.log("value1",_values[1])
          if(_values[1] == null){
            //console.log("indefinido o 0")
            return _values[0]
          }else{
          //  console.log("tiene valor")
            return _values[0].toString().concat(".",_values[1].toString().substr(0, 2))
          }
          //return "0"; //.toString().concat(".",
          //return  _values[index] == null ? "0" : parseFloat("0".concat(".",_values[index])) * parseFloat(value.facConvert);
        // }else{
        //   //return _values.length !== 1 ? _values[0] : _values
        //   console.log("value0",_values[0])
        //   //return _values[index] == null  ? "0" : _values[index] 
        //   return "0";
        //   }
      }else{
        return "0";
      }
      return "0";
  }