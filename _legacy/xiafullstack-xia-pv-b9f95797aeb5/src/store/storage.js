export const set_storage= (clave, valor) =>{
        // setter
        localStorage.setItem(clave, valor);
    };

export const set_Object_storage= (clave, valor) =>{
        // setter
        localStorage.setItem(clave, JSON.stringify(valor));
};    
export const get_storage= (clave) =>{
       // getter
       return localStorage.getItem(clave);
    };

export const remove_storage= (clave) =>{
         // remove
        localStorage.removeItem(clave);
     };
 
export const clear_storage= () =>{
       // remove all
        localStorage.clear();
     };

 
