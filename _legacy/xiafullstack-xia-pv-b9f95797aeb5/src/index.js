import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import * as serviceWorker from './serviceWorker';
import MainReducer from './reducers/MainReducer';
import LoginReducer from './reducers/LoginReducer';
import {createStore,combineReducers} from 'redux'
import { Provider } from 'react-redux'
import { BASEURL2 } from "./data";
import axios from 'axios';




const reducers = combineReducers({
  MainReducer,
  //LoginReducer
});
//const store = createStore( reducers);


const store = createStore( reducers, 
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);


// //get items
// axios.get(BASEURL2 + "/xia/producto/getAll")
//           .then(res => {
//             const articulos = res.data.LuProductoVOs;
//             console.log(articulos);
//           store.dispatch({
//             type:"GET_ITEMS",
//             payload: articulos

//           });

//           })



ReactDOM.render(
  <React.StrictMode>
      <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
  document.getElementById('root')
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
