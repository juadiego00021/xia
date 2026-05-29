import { ADD_ITEMS,MINUS_ITEMS,REMOVE_FAVS,REMOVE_CART, GET_TOTAL_AMOUNT, ADD_CART, ADD_FAVS,GET_ITEMS,SIGN_IN,OPEN_MODAL,CLOSE_MODAL,ADD_CART_F,LOGOUT } from './../actions/ActionLogin';
//  import { getItems } from './../api';

//import axios from 'axios';
import {initialStore} from "./../store/store";

function LoginReducer(state = initialStore, action){
    console.log({state, action})

      // if(action.type === ADD_ITEMS){
      //   console.log("add items cart")
      // }
      // if(action.type === MINUS_ITEMS){
      //   console.log("minus items cart")
      // }
      // if(action.type === REMOVE_FAVS){
      //     return {
      //       ...state,
      //       favoritos: state.favoritos.filter(j => j.id !== action.item.id),
      //       favItems: state.favItems -1
      //   }
      // }
      
      // if(action.type === REMOVE_CART){
      //   return {
      //     ...state,
      //     carrito: state.carrito.filter(j => j.id !== action.item.id),
      //     cartItems: state.cartItems -1
      //  }
      // }
      // if(action.type === GET_TOTAL_AMOUNT){

      //   console.log("get totals")
      // }

      // if(action.type === ADD_CART){
      //     return{
      //       ...state,
      //       carrito : state.carrito.concat(action.item),
      //       cartItems: state.cartItems +1
      //   }
      // }
    //   if(action.type === ADD_CART_F){
    //   console.log("add_f"+action.item)
    //     return{
    //       ...state,
    //       carrito : state.carrito.concat(action.item),
    //       cartItems: state.cartItems +1,
    //       favoritos: state.favoritos.filter(j => j.id !== action.item.id),
    //       favItems: state.favItems -1
    //   }
    // }
      // if(action.type === ADD_FAVS){
      //     return {
      //       ...state,
      //       favoritos: state.favoritos.concat(action.item),
      //       favItems: state.favItems +1
      //   }
      // }
      // if(action.type === GET_ITEMS){
         
        //const url = BASEURL + "/productos/getAll";
      //  const luxio =  axios.get(url)
      //     .then(res => {
      //       const articulos = res.data.LuProductoVOs;
      //       console.log(articulos);
      //       //   return {
      //       //     ...state,
      //       //     articulos_nuevos: articulos
      //       //  }
      //     })
       //  console.log("lasldaslasldaslsdal " +luxio);
        //console.log("items")
        //const items_all = getItems();
       //console.log(items_all);
       //getItems()
      // let todos = action.payload;
       //console.log("todos" +todos);
       //let filtrados = [];
    //    for (let i = 0; i < 10; i++) {
    //       filtrados.push(todos[i]);
    //    }
    // console.log(filtrados);

        
      // const newArray = action.payload.filter(({j,i}) => i <= 10)
  //       return {
  //         ...state,
  //         articulos: action.payload,
  //         articulos_nuevos: action.payload
  //     }
  //   }

  //   if(action.type === SIGN_IN){
  //     //console.log("entra 1")
  //     return{
  //       ...state,
  //       isLogged: true,
  //       isOpen: false,
  //   }
  // }
  //   if(action.type === OPEN_MODAL){
  //     //console.log("entra 1")
  //     return{
  //       ...state,
  //       isOpen: true,
  //   }
  // }
  //   if(action.type === CLOSE_MODAL){
  //     //console.log("entra 1")
  //     return{
  //       ...state,
  //       isOpen: false,
  //   }
  // }

  // if(action.type === LOGOUT){
  //   //console.log("entra 1")
  //   return{
  //     ...state,
  //     isLogged: false,
  // }
//}
  
  //   if(action.type === REMOVE_CART){
  //     return {
  //         ...state,
  //         favoritos: state.favoritos.concat(action.item)
  //     }
  // }

  // switch (action.type){
  //   case REMOVE_CART:
  //     return {
  //         ...state,
  //         cart: []
  //     };
  //     default: 
  //     return state; 
  // }

    if(action.type === ADD_ITEMS){
        console.log("add items cart")
        //if(!
        const pos = getPosElemento(state.carrito,state.selected);
        const newCart = state.carrito;
        newCart[pos].cantidad = newCart[pos].cantidad + 1;
        newCart[pos].total = newCart[pos].cantidad * newCart[pos].precio ;
        
             return {
                ...state,
                carrito: newCart,
                total: state.total + newCart[pos].precio,
                //favItems: state.favItems -1
            }
        //){}
        //getPosElemento
      }
      if(action.type === MINUS_ITEMS){
        console.log("minus items cart")
        //if(!
        const pos = getPosElemento(state.carrito,state.selected);
        const newCart = state.carrito;
        newCart[pos].cantidad = newCart[pos].cantidad - 1;
        newCart[pos].total = newCart[pos].cantidad * newCart[pos].precio ;
               return {
                    ...state,
                    carrito: newCart,
                    total: state.total - newCart[pos].precio,
                  //  favItems: state.favItems -1
                }
          //){}
        //getPosElemento
      }
      // if(action.type === REMOVE_FAVS){
      //     return {
      //       ...state,
      //       favoritos: state.favoritos.filter(j => j.id !== action.item.id),
      //       favItems: state.favItems -1
      //   }
      // }
      
      if(action.type === REMOVE_CART){
        return {
          ...state,
          carrito: state.carrito.filter(j => j.id !== state.selected),
          //carrito: state.carrito.filter(j => j.id !== action.item.id),
          //total: state.total - action.item.total,
          selected: 0,
          cartItems: state.cartItems -1
       }
       }
      // if(action.type === GET_TOTAL_AMOUNT){

      //   console.log("get totals")
      // }

      if(action.type === ADD_CART){

        console.log("entra add cart");
        const itemToInsert ={
          id:action.item.id,
          descripcion:action.item.producDescripcion, 
          cantidad:1, 
          precio:10.00, 
          total:10.00,
          selected: false,
        }

        if(state.carrito.length > 0){
         // console.log("1")
          // const newCart = buscaElemento(state.carrito,action.item.id);
          //console.log("pos: "+ pos)
          //  if(pos !== -1){
          //      console.log("entra");
          //      const carritoAnt=  state.carrito;
          if(!buscaElemento(state.carrito,action.item.id)){
                return{
                  ...state,
                  carrito : state.carrito.concat(itemToInsert),
          //      // carrito : state.carrito.concat(itemToInsert),
                   total: state.total + itemToInsert.total,
                 cartItems: state.cartItems +1
              }
          }
              
          //}
        }else{
            return{
              ...state,
              //carrito : state.carrito.concat(action.item),
              carrito : state.carrito.concat(itemToInsert),
              total: state.total + itemToInsert.total,
              cartItems: state.cartItems +1
          }
        }
       
       
      }

      if(action.type === ONSELECT){
        
      console.log("selected"+action.item)
        return{
            ...state,
            selected: action.item
            //carrito : state.carrito.concat(action.item),
            //carrito : state.carrito.concat(itemToInsert),
            //total: state.total + itemToInsert.total,
            //cartItems: state.cartItems +1
        }
      }


      
    //   if(action.type === ADD_CART_F){
    //   console.log("add_f"+action.item)
    //     return{
    //       ...state,
    //       carrito : state.carrito.concat(action.item),
    //       cartItems: state.cartItems +1,
    //       favoritos: state.favoritos.filter(j => j.id !== action.item.id),
    //       favItems: state.favItems -1
    //   }
    // }
      // if(action.type === ADD_FAVS){
      //     return {
      //       ...state,
      //       favoritos: state.favoritos.concat(action.item),
      //       favItems: state.favItems +1
      //   }
      // }
      // if(action.type === GET_ITEMS){
         
        //const url = BASEURL + "/productos/getAll";
      //  const luxio =  axios.get(url)
      //     .then(res => {
      //       const articulos = res.data.LuProductoVOs;
      //       console.log(articulos);
      //       //   return {
      //       //     ...state,
      //       //     articulos_nuevos: articulos
      //       //  }
      //     })
       //  console.log("lasldaslasldaslsdal " +luxio);
        //console.log("items")
        //const items_all = getItems();
       //console.log(items_all);
       //getItems()
      // let todos = action.payload;
       //console.log("todos" +todos);
       //let filtrados = [];
    //    for (let i = 0; i < 10; i++) {
    //       filtrados.push(todos[i]);
    //    }
    // console.log(filtrados);

        
      // const newArray = action.payload.filter(({j,i}) => i <= 10)
//         return {
//           ...state,
//           articulos: action.payload,
//           articulos_nuevos: action.payload
//       }
//     }

//     if(action.type === SIGN_IN){
//       //console.log("entra 1")
//       return{
//         ...state,
//         isLogged: true,
//         isOpen: false,
//     }
//   }
//     if(action.type === OPEN_MODAL){
//       //console.log("entra 1")
//       return{
//         ...state,
//         isOpen: true,
//     }
//   }
//     if(action.type === CLOSE_MODAL){
//       //console.log("entra 1")
//       return{
//         ...state,
//         isOpen: false,
//     }
//   }

  if(action.type === LOGOUT){
    console.log("entra a logout")
    return{
      ...state,
      isLogged: false,
  }
}

if(action.type === GET_ITEMS){
         
  //const url = BASEURL + "/productos/getAll";
//  const luxio =  axios.get(url)
//     .then(res => {
//       const articulos = res.data.LuProductoVOs;
//       console.log(articulos);
//       //   return {
//       //     ...state,
//       //     articulos_nuevos: articulos
//       //  }
//     })
 //  console.log("lasldaslasldaslsdal " +luxio);
  //console.log("items")
  //const items_all = getItems();
 //console.log(items_all);
 //getItems()
// let todos = action.payload;
 //console.log("todos" +todos);
 //let filtrados = [];
//    for (let i = 0; i < 10; i++) {
//       filtrados.push(todos[i]);
//    }
// console.log(filtrados);

  
// const newArray = action.payload.filter(({j,i}) => i <= 10)
  return {
    ...state,
    //articulos: action.payload.slice(0,10),
    articulos: action.payload,
    articulos_nuevos: action.payload
}
}
if(action.type === GET_CLIENTES){
         
  return {
    ...state,
    //articulos: action.payload.slice(0,10),
    clientes: action.payload,
    //articulos_nuevos: action.payload
}
}
if(action.type === ADD_CLIENTE){
    console.log("cliente"+action.cliente)
  return {
    ...state,
    //articulos: action.payload.slice(0,10),
   // clientes: action.cliente,
    //articulos_nuevos: action.payload
}
}
  //   if(action.type === REMOVE_CART){
  //     return {
  //         ...state,
  //         favoritos: state.favoritos.concat(action.item)
  //     }
  // }

  // switch (action.type){
  //   case REMOVE_CART:
  //     return {
  //         ...state,
  //         cart: []
  //     };
  //     default: 
  //     return state; 
  // }

    return state;
  }


 function buscaElemento(list, item){
  const newList = [];
  console.log("entra buscar elemento");
  for(var i = 0; i < list.length; i++) {
    console.log(list[i] + "elemento" + item)

    if (list[i].id=== item) {
      //const itemToInsert ={
        //id:list[i].id,
        //descripcion:list[i].title, 
        //list[i].cantidad= list[i].cantidad + 1;
        //precio:list[i].precio, 
        //list[i] =((list[i].cantidad + 1) * list[i].precio);
      //}
        //newList = newList.concat(itemToInsert);
        return true;
    }
    // else{
    //   newList = newList.concat(list[i]);
    // }
    
  }
  return false;
 }

 function getPosElemento(list, item){
  const newList = [];
  console.log("entra buscar elemento");
  for(var i = 0; i < list.length; i++) {
    console.log(list[i] + "elemento" + item)

    if (list[i].id=== item) {
      //const itemToInsert ={
        //id:list[i].id,
        //descripcion:list[i].title, 
        //list[i].cantidad= list[i].cantidad + 1;
        //precio:list[i].precio, 
        //list[i] =((list[i].cantidad + 1) * list[i].precio);
      //}
        //newList = newList.concat(itemToInsert);
        return i;
    }
    // else{
    //   newList = newList.concat(list[i]);
    // }
    
  }
  return -1;
    return state;
  }


 



  export default LoginReducer;