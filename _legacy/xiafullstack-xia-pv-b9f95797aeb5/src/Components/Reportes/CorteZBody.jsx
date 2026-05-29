import React,{ useEffect } from 'react'
import { makeStyles } from '@material-ui/core/styles';
import Typography from '@material-ui/core/Typography';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import Grid from '@material-ui/core/Grid';
import Paper from '@material-ui/core/Paper';
import Divider from '@material-ui/core/Divider';
import { mapDispatchToProps, mapStateToProps } from "../../actions/CorteAction";
import { connect } from "react-redux";
import { getValueSplit } from "./../../Utils/Validator";
import { _today2 } from "./../../Utils/Fecha";
import { config, BASERUL_IMG, ticket_data } from '../../data';
import { formato_Numero } from "./../../Utils/Utils";

const useStyles = makeStyles((theme) => ({
  listItem: {
    padding: theme.spacing(1, 0),
  },
  
  total: {
    fontWeight: 700,
  },
  title: {
    marginTop: theme.spacing(2),
  },
  sidebarAboutBox: {
    padding: theme.spacing(2),
    backgroundColor: 'white',
  },
  sidebarSection: {
    marginTop: theme.spacing(3),
  },
  maintitle:{
    alignContent: "center",
    fontWeight: 700,
  },
  title2:{
    marginTop: theme.spacing(2),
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

//const CorteZBody = () => {
const CorteZBody = ({  user, alm_movimientos, alm_mov_detalle, totales_corte,    alm_movimientos_totales}) => {  

useEffect(() => {

  //console.log("Hola");
  //
  // console.log("uid ==>",JSON.parse(get_storage('uid')));
  //  if(JSON.parse(get_storage('uid')) !== []){
  //   backdrop(true);
  //   //consultaArticulos(JSON.parse(get_storage('uid')));
  // //   console.log("user ==>",JSON.parse(get_storage('uid')) !== null)
  //  }
  
}, []);
const classes = useStyles();
  return (
    <Grid item xs={12} md={4}>
    <Paper elevation={0} className={classes.sidebarAboutBox}>
    <Grid  className="logo_grid_ticket"  style={{ marginTop: '5px',marginLeft: '30px', align: "center" }}>
                                            <img
                                            align="center"
                                            className={classes.logo}
                                                src={
                                                  BASERUL_IMG +config.logo_url
                                                }
                                                alt="xia Logo"
                                            />
        </Grid>
    <Typography variant="h6" align="center">
    REPORTE DE PRODUCTIVIDAD  CORTE Z  {_today2()}
    </Typography>
    {/* <Divider /> */}
        <React.Fragment>
          <Typography variant="subtitle1" gutterBottom className={classes.title2}>
          {ticket_data.title}
          </Typography>
          {/* <Typography variant="subtitle2" gutterBottom >
          Del. Iztapala Col. Alvaro Obregon CP:09230
          </Typography> */}
          <List disablePadding>
           
            <ListItem className={classes.listItem}>
              <ListItemText primary="Usuario - ID"  />
              <Typography variant="subtitle1" >
                {user.sUsuario} - {user.id}
              </Typography>
            </ListItem>
            <ListItem className={classes.listItem}>
              <ListItemText primary="Pedidos Generados:"  />
              <Typography variant="subtitle1" >
                {alm_movimientos.length}
              </Typography>
            </ListItem>
            


<ListItem className={classes.listItem}>
              <ListItemText primary="Pagos Realizados:"  />
              <Typography variant="subtitle1" >
              ${totales_corte.totalcorte}

              </Typography>
            </ListItem>

<ListItem className={classes.listItem}>
              <ListItemText primary="Total Efectivo:"  />
              <Typography variant="subtitle1" >
              ${alm_movimientos_totales.grandTotal}
              </Typography>
            </ListItem>

          </List>
          < Divider />
          <Typography variant="subtitle1" gutterBottom align="center" className={classes.title2}>
          Desglose de pedidos Realizados
          </Typography>
          < Divider />
          <List disablePadding>
            {alm_movimientos.map((pedido) => (
              <div>
              <ListItem className={classes.listItem} key={pedido.id}>
                <ListItemText primary={pedido.codigo +" No."+ pedido.id} />
                
              </ListItem>
               <ListaDetalle key={pedido.id} row={pedido} detalle={pedido.almDetalleVOs} _total={getTotalPorID(alm_movimientos_totales.totales, "id", pedido.id)}/>
             </div>
            ))}
            <ListItem className={classes.listItem}>
              <ListItemText primary="Venta del Dia" />
              <Typography variant="body2" className={classes.total}>
              ${alm_movimientos_totales.grandTotal}
              </Typography>
            </ListItem>
          </List>
         {/*  <List disablePadding>
            {alm_mov_detalle.map((pedido) => (
              <div>
              <ListItem className={classes.listItem} key={pedido.id}>
                <ListItemText primary={pedido.codigo +" No."+ pedido.id} />
                
              </ListItem>
               <ListaDetalle key={pedido.id} row={pedido} detalle={pedido.almDetalleVOs}/>
             </div>
            ))}
            <ListItem className={classes.listItem}>
              <ListItemText primary="Total General" />
              <Typography variant="body2" className={classes.total}>
              ${getValueSplit(totales_corte.totalcorte)}
              </Typography>
            </ListItem>
          </List> */}
          <Grid container spacing={2}>
            {/* <Grid item xs={12} sm={6}>
              <Typography variant="h6" gutterBottom className={classes.title}>
                Shipping
              </Typography>
              <Typography gutterBottom>John Smith</Typography>
              <Typography gutterBottom>{addresses.join(', ')}</Typography>
            </Grid>
            <Grid item container direction="column" xs={12} sm={6}>
              <Typography variant="h6" gutterBottom className={classes.title}>
                Payment details
              </Typography>
              <Grid container>
                {payments.map((payment) => (
                  <React.Fragment key={payment.name}>
                    <Grid item xs={6}>
                      <Typography gutterBottom>{payment.name}</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography gutterBottom>{payment.detail}</Typography>
                    </Grid>
                  </React.Fragment>
                ))}
              </Grid>
            </Grid> */}
          </Grid>
        </React.Fragment>
    </Paper>
      
  </Grid> );
}


function ListaDetalle(props) {
  const {row, detalle, _total } = props;
  //sconst [total, setTotal] = React.useState(0);
  //const total = 0;
  //const [granTotal, setGandTotal] = React.useState(0);
  //getValueSplit();
  //setTotal(formato_Numero(0));
  console.log("total",_total);
  return (
    <React.Fragment>
            {detalle.map((detalleRow) => (//{

                // var importe = formato_Numero(((detalleRow.cantidad * detalleRow.facConvert ) * detalleRow.precioVta),2, '.', ',');
                // //var totalTmp = total +importe;
                // var x = formato_Numero(total) + importe;
                // //total = total + importe;
                // //this.state.setTotal(1);
                // setTotal(formato_Numero(x));
                // console.log("x:"+x);
                // console.log("total"+total);
                // console.log("importe"+importe);
                // return (
                //   <React.Fragment>
                  <ListItem  style={{padding: (1, 0)}}  key={detalleRow.id}>
                  <ListItemText secondary={detalleRow.desCortaProd +" cantidad: " + _getData(detalleRow, 0)+" CJAS"+ _getData(detalleRow, 1)+" PZAS"   } />
                  <Typography variant="body2">{ formato_Numero(((detalleRow.cantidad * detalleRow.facConvert ) * detalleRow.precioVta),2, '.', ',')}</Typography>
                </ListItem>
              //     </React.Fragment>
              //   );
              // } 
               ))}
                <ListItem >
              <ListItemText primary="Total Pedido" />
              <Typography variant="body2" >
                ${_total }
              </Typography>
            </ListItem>
    </React.Fragment>
  );
}
const _getData = (value, index) =>{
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


 const getTotalPorID = (array, key, value) => {
  //console.log("array", array);
  //console.log("key", key);
  //console.log("value", value);
  //var partsArray = value.toString().split('.');
  var itemArray = [];
   itemArray = array.filter(function(e) {
    return e[key] == value;
  });
  //console.log("itemArray",itemArray);
  console.log("itemArray cc",itemArray.length > 0  ? itemArray[0].total : 0);
  return itemArray.length > 0  ? itemArray[0].total : 0;
}
//export default CorteZBody
export default connect(mapStateToProps, mapDispatchToProps)(CorteZBody)