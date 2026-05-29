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
    return array.filter(function(e) {
      return e[key] == value;
    });
  }


  export const filterContain = (array, key ,value) => {
    return array.filter(name => name[key].toLowerCase().search(value.toLowerCase()) != -1);
  };

  export const ccyFormat = (num) => {
    return `${num.toFixed(2)}`;
  };

  export const getValueSplit = (value) =>{
    console.log("value_origin",value)
    //const _values = value.toString().split('.');
    const _values = value.toString().split('.');
    //.substr(0, 10)
      if(_values !== []){

        // if(index === 1){
          //return _values.length !== 1  ? _values[1] :  "0"
          console.log("value1",_values[1])
          if(_values[1] == null){
            //console.log("indefinido o 0")
            return _values[0]
          }else{
            console.log("tiene valor")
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