import React, { useRef, useEffect }   from 'react';
import PropTypes from 'prop-types';
import { connect } from "react-redux";
import { makeStyles } from '@material-ui/core/styles';
import Grid from '@material-ui/core/Grid';
import Paper from '@material-ui/core/Paper';
import Typography from '@material-ui/core/Typography';
import Link from '@material-ui/core/Link';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import Divider from '@material-ui/core/Divider';
import Button from '@material-ui/core/Button';
import TextField from '@material-ui/core/TextField';
import Tooltip from '@material-ui/core/Tooltip';
import IconButton from '@material-ui/core/IconButton';
import PersonAddIcon from '@material-ui/icons/PersonAdd';
import ListItemAvatar from '@material-ui/core/ListItemAvatar';
import Avatar from '@material-ui/core/Avatar';
import ListSubheader from '@material-ui/core/ListSubheader';
import { mapDispatchToProps, mapStateToProps } from "../../actions/main/Checkout.js";

import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';
import Input from '@material-ui/core/Input';
import InputLabel from '@material-ui/core/InputLabel';
import FormHelperText from '@material-ui/core/FormHelperText';
import FormControl from '@material-ui/core/FormControl';
import InputAdornment from '@material-ui/core/InputAdornment';
import { CancelTwoTone } from '@material-ui/icons';
import { getValueSplit } from "./../../Utils/Validator";
import { useReactToPrint } from 'react-to-print';
import { Ticket } from "./Ticket";
import useSound from 'use-sound';
import clearSfx from '../../sound/button-21.mp3';
import Clientes  from "./../Clientes/Clientes";
import {  filterContain, ccyFormat } from "./../../Utils/Utils";
import { almventa, almcontable, almmerma } from "../../data";
import { save_carga } from "../../services/main";
import { _today,  } from "../../Utils/Fecha";

const useStyles = makeStyles((theme) => ({
  sidebarAboutBox: {
    padding: theme.spacing(2),
    backgroundColor: 'white',
  },
  sidebarSection: {
    marginTop: theme.spacing(3),
  },
  listItem: {
    padding: theme.spacing(1, 0),
  },
  total: {
    fontWeight: 700,
  },
  title: {
    marginTop: theme.spacing(2),
  },
  buttons: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
  button: {
    marginTop: theme.spacing(3),
    marginLeft: theme.spacing(1),
  },
  text: {
    padding: theme.spacing(2, 2, 0),
  },
  paper: {
    paddingBottom: 50,
  },
  list: {
    marginBottom: theme.spacing(2),
  },
  subheader: {
    backgroundColor: theme.palette.background.paper,
  },
  appBar: {
    top: 'auto',
    bottom: 0,
  },
  grow: {
    flexGrow: 1,
  },
  fabButton: {
    position: 'absolute',
    zIndex: 1,
    top: -30,
    left: 0,
    right: 0,
    margin: '0 auto',
  },

  avatar: {
    margin: theme.spacing(4),
    backgroundColor: theme.palette.secondary.main,
  },
  logo: {
    width: 113,
    height: 68,
    //alignContent: "center",
  },
}));

//export default function Sidebar(props) {
const Sidebar = ({ backdrop, resumen_orden, resetValue, articulos_seleccionados, user,  clientes_selecionado, alertas, setDatosTicket }) => {  
  const classes = useStyles();
  const [open, setOpen] = React.useState(false);
  const [_cantidad, _setCantidad] = React.useState(0);
  const [pedidoid, setPedidoId] = React.useState(0);
  const [_almOrigen, setAlmOrigen] = React.useState("");
  const [play] = useSound(clearSfx);
  const componentRef = useRef();

  

  useEffect(() => {
    //const alm = user.almacenes;
    //filterContain(user.almacenes,"typeAlm", almventa);

    //console.log("alm==>",user);
  }, []);

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });


  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    focus();
  };

  const handleChange = (event) => {
    _setCantidad(event.target.value);
    console.log("cantidad ==>", event.target.value);
  };

  const cancelOrder = () =>{
    resetValue();
    _setCantidad(0);
    play();
    //document.getElementById("#busqueda").focus();
    focus();
  }

  const focus = () =>{
    //let opts = {view: window, bubbles: true, cancelable: true, buttons: 1};
    //let btn = document.querySelector('#btnfocus');
    let iptTxt = document.querySelector('#busqueda');
    console.log("btn", iptTxt);
    iptTxt.focus();
    //await simulateMouseClick(btn);
    //btn.dispatchEvent(new MouseEvent("click",opts));
    
  }

  const checkoutOrder = () =>{
    
    setOpen(false);
    
    backdrop(true);
    var almorigen = filterContain(user.almacenes,"typeAlm", almventa);
    var almdestino = filterContain(user.almacenes,"typeAlm", almcontable);
    console.log("almorigen ==>",almorigen); //[0].idAlmacen
    console.log("almdestino ==>",almdestino);//[0].idAlmacen
    //setAlmOrigen(almorigen);
    if(almorigen.length !== 0 && almdestino.length !== 0  ){
     //checkout(articulos_seleccionados, resumen_orden, user, clientes_selecionado, almorigen[0].idAlmacen, almdestino[0].idAlmacen);
     
     //checkout(articulos_seleccionados, resumen_orden, user, clientes_selecionado, almorigen, almdestino){
      //values, table, user, almacen, tipos
      console.log("articulos_seleccionados==>",articulos_seleccionados);
      console.log("user ==>",user);
      console.log("almorigen ==>",almorigen[0].idAlmacen);
      console.log("almdestino ==>",almdestino[0].idAlmacen);
    let tableToInsert = [];
    //"idAlm": tipo ?parseInt(values.almdestino): parseInt(almacen.id_store),// parseInt(almacen.id_store),
    for (let i = 0; i<articulos_seleccionados.length; i++) {
      //console.log("cantidad",table[i].cantidad) 
      //console.log("cantidad2",table[i].cantidad2)
      var sub_cantidad = articulos_seleccionados[i].item.facConvert > 0 &&  articulos_seleccionados[i].sub_cantidad.length !== 0 ?  articulos_seleccionados[i].sub_cantidad / articulos_seleccionados[i].item.facConvert : 0;
      //var cantidad1 = table[i].cantidad.length !== 0 ? parseInt(table[i].cantidad) <10 ? "0".concat(table[i].cantidad): table[i].cantidad.toString() : "0";
      var cantidad = articulos_seleccionados[i].cantidad.length !== 0 ? articulos_seleccionados[i].cantidad.toString() : 0;

      var precio_unitario = articulos_seleccionados[i].item.listaPrecioVO.precioVta / articulos_seleccionados[i].item.facConvert;
      console.log("cantidad",cantidad) 
      console.log("sub_cantidad",sub_cantidad)
      //parseInt(56),
      tableToInsert.push({
                    "idAlm": parseInt(almdestino[0].idAlmacen), 
                    "idProd":articulos_seleccionados[i].idProd,
                    "codigoSku":articulos_seleccionados[i].item.codigoSku,
                    "cantidad":parseFloat(cantidad)+parseFloat(sub_cantidad), 
                    "precioUnitario":precio_unitario
                  });
          
      }
  //"cantidad":cantidad2.toString().concat(".", cantidad1), 
                    //"almOrigen": parseInt(almorigen),//parseInt(user.almacen),
                    //"almDestino":parseInt(almdestino),//parseInt(56),
       var itemToInsert = JSON.stringify({
                  "almCargaVO":{
                    "almOrigen": parseInt(almorigen[0].idAlmacen),
                    "almDestino":parseInt(almdestino[0].idAlmacen),
                    "fechaCarga":_today(),
                    "statusCarga": "1",
                    "notas":"Movimiento desde el PV"+almorigen[0].idAlmacen,
                    "user": user.sysusrNombre.toUpperCase(),
                    "tipoCarga":"PEDIDO",
                    "codigo":"PEDIDO",
                  },
                "almCargaProds":tableToInsert
              });    
  
                //  dispatch({
                //       type:SET_BACKDROP,
                //       payload: false
                //     })
             console.log(itemToInsert);
             console.log("_cantidad ==>", _cantidad);
           //  setDatosTicket(0,almorigen[0].idAlmacen,almorigen[0].descriptionAlm,almorigen[0].location,_cantidad); //alm_id: alm.idAlmacen,alm_txt:alm.descriptionAlm,alm_loc:alm.location
           save_carga(itemToInsert).then(data => {  
                    console.log("save_carga==>",data);
  
                    if(data.tipo === "success"){
                      //setPedidoId(data.value.code);
                       backdrop(false);
                       console.log("pedidoid", pedidoid);
                       alertas('Carga Guardada Correctamente.');
                       setDatosTicket(data.value.idCarga,almorigen[0].idAlmacen,almorigen[0].descriptionAlm,almorigen[0].location,_cantidad); //alm_id: alm.idAlmacen,alm_txt:alm.descriptionAlm,alm_loc:alm.location
                       handlePrint();
                       focus();
                       resetValue();
                       _setCantidad(0);
                       setPedidoId(0);
                       setDatosTicket(0,"","","",0);
                      // dispatch({
                      //   type:SET_BACKDROP,
                      //   payload: false
                      // })
                      //registro existoso
                      // dispatch({
                      //   type: SET_SNACKBAR,
                      //   payload:{open:true,text:'Carga Guardada Correctamente.',severity:'success'}
                      // })
                       
            
                     }else{
                       //console.log(response.value.message); 
                      backdrop(false);
                      alertas("Error:"+data.value.message,"error")
                    //   dispatch({
                    //     type:SET_BACKDROP,
                    //     payload: false
                    //   })
                    //   dispatch({
                    //     type: SET_SNACKBAR,
                    //     payload:{open:true,text:data.value.message,severity: "error"}
                    // });
                     }
                
                    
  
                    
  
              })
              .catch(err => {
                console.log(err)
                backdrop(false);
                alertas('Error al Guardar.',"error");
                // dispatch({
                //   type:SET_BACKDROP,
                //   payload: false
                // })
                //         dispatch({
                //           type: SET_SNACKBAR,
                //           payload:{open:true,text:'Error al Guardar.',severity:'error'}
                //       });
                }) 
      
    //  },
     //console.log("articulos_seleccionados",articulos_seleccionados);
     //console.log("resumen_orden",resumen_orden);
     //backdrop(false);
      //handlePrint();
      // resetValue();
      // setCantidad(0);
      // focus();
    }else{
      alertas('Venta Invalida, Usuario no tiene asignado almacen correspondiente.','error');
      backdrop(false);
      focus();
    }
    
    //play();
  }

  return (
    <Grid item xs={12} md={4}>
      <Paper elevation={1} className={classes.sidebarAboutBox}>
      <Typography variant="h6" gutterBottom>
        Resumen de Orden
      </Typography>
      
    {/* importe a pagar */}
    <Divider />
      <List disablePadding>
        
          <ListItem className={classes.listItem} >
            <ListItemText primary="Subtotal"  />
            <Typography variant="body2">${resumen_orden.subtotal}</Typography>
          </ListItem>
          <ListItem className={classes.listItem} >
            <ListItemText primary="Descuento"  />
            <Typography variant="body2">${resumen_orden.descuento}</Typography>
          </ListItem>
          <ListItem className={classes.listItem} >
            <ListItemText primary="Impuesto"  />
            <Typography variant="body2">${resumen_orden.impuesto}</Typography>
          </ListItem>
        <ListItem className={classes.listItem}>
          <ListItemText primary="Total" style={{color:'#fb8886'}} />
          <Typography variant="h4" className={classes.total} style={{color:'#fb8886', fontWeight: 'bold'}}>
            ${resumen_orden.total}
          </Typography>
        </ListItem>
      </List>
      <Divider />
      {/* cliente */}
      
      <Clientes />
    
      <React.Fragment>
                
                <div className={classes.buttons}>
                    <Button  className={classes.button}
                    style={{color:'#fb8886'}}
                    onClick={cancelOrder}
                    //onClick={focus}
                    >
                      cancelar
                    </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleClickOpen}
                    className={classes.button}
                    disabled={resumen_orden.total <= 0}
                    style={{color:'#455775', backgroundColor:'#9eeecf', fontWeight:'bold'}}
                  >
                    Pagar
                  </Button>
                </div>
       </React.Fragment>

      </Paper>
      <Dialog open={open} onClose={handleClose} aria-labelledby="form-dialog-title">
        {/* <DialogTitle id="form-dialog-title">Total a Pagar</DialogTitle> */}
        <DialogContent>
        
     {/*  <Paper elevation={1} className={classes.sidebarAboutBox}> */}
      <Typography variant="h6" gutterBottom>
        Resumen de Orden
      </Typography>
      
    {/* importe a pagar */}
    <Divider />
      <List disablePadding>
        
          <ListItem className={classes.listItem} >
            <ListItemText primary="Importe Total"  />
            <Typography variant="body2">${resumen_orden.total}</Typography>
          </ListItem>
          <ListItem className={classes.listItem} >
            <ListItemText primary="Importe Ingresado"  />
            <Typography variant="body2">${_cantidad}</Typography>
          </ListItem>
         
        <ListItem className={classes.listItem}>
          <ListItemText primary="Cambio" style={{color:'#fb8886'}} />
          <Typography variant="h5" className={classes.total} style={{color:'#fb8886', fontWeight: 'bold'}}>
            ${getValueSplit(_cantidad - resumen_orden.total)}
          </Typography>
        </ListItem>
      </List>
      <Divider />
      {/* cliente */}
      
        
      <List className={classes.list}>
              <ListSubheader className={classes.subheader}>Ingresa una Cantidad</ListSubheader>
              <ListItem button>
              <FormControl fullWidth className={classes.margin}>
                <InputLabel htmlFor="standard-adornment-amount">Cantidad</InputLabel>
                <Input
                  id="standard-adornment-amount"
                  value={_cantidad}
                  onChange={handleChange}
                  startAdornment={<InputAdornment position="start">$</InputAdornment>}
                />
              </FormControl>
              </ListItem>
          
        </List>
      
                
                <div className={classes.buttons}>
                    <Button onClick={handleClose}
                    className={classes.button}
                    style={{color:'#fb8886'}}
                    >
                      Cancelar
                    </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={checkoutOrder}
                    className={classes.button}
                    disabled={ _cantidad - resumen_orden.total < 0 ? true : false }
                    style={{color:'#455775', backgroundColor:'#9eeecf', fontWeight:'bold'}}
                  >
                    Pagar
                  </Button>
                </div>
       

      {/* </Paper> */}
      
      </DialogContent>
        {/* <DialogActions>
          <Button onClick={handleClose} color="primary">
            Cancel
          </Button>
          <Button onClick={handleClose} color="primary">
            Subscribe
          </Button>
        </DialogActions> */}
      </Dialog>
      <div style={{ display: "none" }}><Ticket ref={componentRef} />
      {/* ref={componentRef} title={"Ticket"}  classes={classes} resumen_orden={resumen_orden} articulos_seleccionados={articulos_seleccionados} cantidad={cantidad} user={user} _almorigen={_almOrigen}/> */}
      </div>
    </Grid>
  );
}
export default connect(mapStateToProps, mapDispatchToProps)(Sidebar)
