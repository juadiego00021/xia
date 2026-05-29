import moment from 'moment';



export const _today = () =>{
    moment.locale('es'); 
    return moment().format("YYYY-MM-DD");
};

export const _today2 = () =>{
    moment.locale('es'); 
    return moment().format("DD/MM/YYYY");
};


export const _fechaini = () =>{
    //var currentTime = new Date();
    //var time =  ""+currentTime.toLocaleTimeString();
    moment.locale('es'); 
    return moment().format("YYYY-MM-DD") + " 06:00:00.0";
    //return time;
};
export const _fechafin = () =>{
    moment.locale('es'); 
    //return moment().format("YYYY-MM-DD")+ " 21:59:59.0";
    return moment().add(1,'days').format("YYYY-MM-DD")+ " 05:59:59.0";
};
//2022-03-25 10:00:00.0  HH:mm:ss
//2022-03-25 16:40:00.0
export const _setfechafin = (fecha) =>{
    //console.log("fecha:",fecha);
    moment.locale('es'); 
    var date = moment(fecha, "YYYY-MM-DD");
    //return moment().format("YYYY-MM-DD")+ " 21:59:59.0";
    return date.add(1,'days').format("YYYY-MM-DD")+ " 05:59:59.0";
};

export const getNow = () =>{
    moment.locale('es'); 
    return moment().format("YYYY-MM-DD HH:mm:ss");
};

