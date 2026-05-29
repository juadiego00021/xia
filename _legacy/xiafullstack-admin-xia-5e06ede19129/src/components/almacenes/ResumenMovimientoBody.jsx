import React,{ useEffect } from 'react'
import { makeStyles } from '@material-ui/core/styles';
import Typography from '@material-ui/core/Typography';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import Grid from '@material-ui/core/Grid';
import Paper from '@material-ui/core/Paper';
import Divider from '@material-ui/core/Divider';
import { mapDispatchToProps, mapStateToProps } from "../../actions/Almacenes/InformesAction";
import { connect } from "react-redux";
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import Box from '@material-ui/core/Box';
import { getValueSplit } from "./../../Utils/Utils";
//import { formato_Numero,filtracionPorID } from "./../../Utils/Utils";
//import { _today2 } from "./../../Utils/Fecha";
import { config} from '../../data';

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
const ResumenMovimientoBody = ({  user, alm_movimientos, alm_mov_detalle, totales_mov, alm_movimientos_totales}) => {  
  const classes = useStyles();

  
 
 
  useEffect(() => {
    //backdrop(true);
    //set_movimientos(user);
     //calculaTotales(alm_movimientos);

   });


  return (
    <Grid item xs={12} md={4}>
    <Paper elevation={0} className={classes.sidebarAboutBox}>
    <Grid  className="logo_grid_ticket"  style={{ marginTop: '5px',marginLeft: '30px', align: "center",  }}>
                                        {/*     <img
                                            align="center"
                                            className={classes.logo}
                                                src={
                                                  BASERUL_IMG +config.logo_url
                                                }
                                                alt="xia Logo"
                                            /> */}
        </Grid>
    <Typography variant="h6" align="center">
    INFORME DE CARGAS Y MOVIMIENTOS {/* {totales_mov.fecha} */}
    </Typography>
    {/* <Divider /> */}
        <React.Fragment>
        <ListItem className={classes.listItem}>
              <ListItemText primary="Registros:"  />
              <Typography variant="subtitle1" >
                {alm_movimientos.length}
              </Typography>
            </ListItem>
        {/*    <Typography variant="subtitle1" gutterBottom className={classes.title2}>
          CASA DE LA BELLEZA
          </Typography>
          <Typography variant="subtitle2" gutterBottom >
          Del. Iztapala Col. Alvaro Obregon CP:09230
          </Typography>
         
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
              ${getValueSplit(totales_mov.totalcorte)} 

              </Typography>
            </ListItem>

<ListItem className={classes.listItem}>
              <ListItemText primary="Total Efectivo:"  />
              <Typography variant="subtitle1" >
              ${getValueSplit(totales_mov.totalcorte)} 
              </Typography>
            </ListItem>

          </List>
          < Divider />
          <Typography variant="subtitle1" gutterBottom align="center" className={classes.title2}>
          Desglose de pedidos Realizados
          </Typography> */}
          < Divider />
          <List disablePadding>
          
                  {alm_movimientos.map((row) => (
                    <React.Fragment key={row.id}>
                    <Table className={classes.table} >
                    <TableHead>
                    <TableRow>
                      
                      <TableCell align="left">ID</TableCell>
                      <TableCell align="left">Fecha </TableCell>
                    <TableCell align="left">Codigo </TableCell>
                    <TableCell align="left">Usuario Asignado </TableCell>
                      {/* <TableCell  align="center">Codigo SKU </TableCell> */}
                    <TableCell align="left">Descripcion </TableCell>
                      {/* <TableCell align="center">Cantidad </TableCell> */}
                      {/* <TableCell align="center">Unidad de medida UM </TableCell> */}
                    <TableCell align="left">Tipo carga  </TableCell>
                      {/* <TableCell align="center">Movimiento de mercancia </TableCell> */}
                    <TableCell align="left">Almacén origen </TableCell>
                    <TableCell align="left">Almacén destino </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                      <TableRow key={row.id}>
                      
                        <TableCell component="th" scope="row">
                          {row.id}
                        </TableCell>
                        <TableCell align="left">{row.fecha.substr(0, 10)}</TableCell>
                        <TableCell align="left">{row.codigo}</TableCell>
                        <TableCell align="left">{row.user}</TableCell>
                        {/* <TableCell align="center">{row.codigoSKU}</TableCell> */}
                          <TableCell align="left">{row.notas}</TableCell>
                          {/* <TableCell align="center">{row.cantidad}</TableCell> */}
                          {/* <TableCell align="center">{row.unidadMedida}</TableCell> */}
                          <TableCell align="left">{row.tipoCarga} </TableCell>
                          {/* <TableCell align="center">{row.movimientoMercancia}</TableCell> */}
                          <TableCell align="left">{row.almOrigenDescripcion}</TableCell>
                          <TableCell align="left">{row.almDestino}</TableCell>
                          {/* <TableCell align="center">{row. status}</TableCell> */}
                           
                        {/*<TableCell style={{ paddingBottom: 0, paddingTop: 0 , background: "#DCDCDC"}} colSpan={14}>
                          <Collapse in={open} timeout="auto" unmountOnExit>
                            <Box margin={1}>
                              <Typography variant="h6" gutterBottom component="div">
                                Productos
                              </Typography>
                              <Table size="small" aria-label="purchases">
                                <TableHead>
                                  <TableRow>
                                    <TableCell  align="left">ID</TableCell>
                                    <TableCell  align="left">Producto</TableCell>
                                    <TableCell  align="left">Cantidad Piezas</TableCell>
                                    <TableCell  align="left">SubUnidad</TableCell>
                                    <TableCell  align="left">Cantidad Cajas</TableCell>
                                    <TableCell  align="left">Unidad</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                              
                                  {detalle.map((detalleRow) => (
                                    
                                    <TableRow key={detalleRow.id}>
                                      <TableCell component="th" scope="row" style={{ width: 100 }}>{detalleRow.idProd}</TableCell>
                                      <TableCell style={{ width: 160 }} align="left">{detalleRow.desCortaProd}</TableCell>
                                      <TableCell style={{ width: 100 }}  align="left">{  getValueSplit(detalleRow, 1)
                                  }</TableCell>
                                      <TableCell style={{ width: 100 }}  align="left">{detalleRow.subUnidadMedidaDes}</TableCell>
                                      <TableCell style={{ width: 100 }}  align="left">{getValueSplit(detalleRow, 0)}</TableCell>
                                      <TableCell style={{ width: 100 }}  align="left">{detalleRow.unidadMedidaDes}</TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </Box>
                          </Collapse>
                        </TableCell> */}
                       
                    {/* <ListItem className={classes.listItem} >
                      <ListItemText primary={"No."+ pedido.id +" Codigo: "+pedido.codigo } />
                      <ListItemText secondary={"Tipo: "+ pedido.notas }/>
                      <Typography variant="body2">{ "Fecha: " +pedido.fecha.substr(0, 10)}  </Typography> 
                    </ListItem>
                    <ListItem className={classes.listItem}>
                      <ListItemText primary={"No."+ pedido.id +" Codigo: "+pedido.codigo } />
                      <ListItemText secondary={"Tipo: "+ pedido.notas }/>
                      <Typography variant="body2">{ "Fecha: " +pedido.fecha.substr(0, 10)}  </Typography> 
                    </ListItem> */}
                    {/* <ListaDetalle key={pedido.id} row={pedido} detalle={pedido.almDetalleVOs} _total={getTotalPorID(alm_movimientos_totales.totales, "id", pedido.id)}/> */}
                  
                      </TableRow>
                      </TableBody>
          </Table>
                   <TableRow>
                   {/* <ListaDetalle key={row.id} detalle={row.almDetalleVOs} /> */}
             </TableRow>
             </React.Fragment>
                  ))}

            {/* <ListItem className={classes.listItem}>
              <ListItemText primary="Total General" />
              <Typography variant="body2" className={classes.total}>
              XXX
              </Typography> 
            </ListItem>  */}
          </List>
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
  const { detalle } = props;
  //sconst [total, setTotal] = React.useState(0);
  //const total = 0;
  //const [granTotal, setGandTotal] = React.useState(0);
  //getValueSplit();
  //setTotal(formato_Numero(0));
  //console.log("total",_total);

  const _getValueSplit = (value, index) =>{
    //console.log("value_origin",value)
    //const _values = value.toString().split('.');
    const _values = value.cantidad.toString().split('.');
      //const values = detalleRow.cantidad.split('-');
      //console.log(_values);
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
          return  _values[index] == null ? "0" : parseFloat("0".concat(".",_values[index])) * parseFloat(value.facConvert);
        }else{
          //return _values.length !== 1 ? _values[0] : _values
          //console.log("value0",_values[index])
          return _values[index] == null  ? "0" : _values[index] 
          //return "0";
          }
      }else{
        return "0";
      }
      
  }

  return (
    <React.Fragment>
            {detalle.map((detalleRow, i) => (//{
              <TableRow key={i}>
              <TableCell style={{ paddingBottom: 0, paddingTop: 0 , background: "#DCDCDC"}} colSpan={14}>
                
                  <Box margin={1}>
                    <Typography variant="h6" gutterBottom component="div">
                      Productos
                    </Typography>
                    <Table size="small" aria-label="purchases">
                      <TableHead>
                        <TableRow>
                        <TableCell  align="left"></TableCell>
                          <TableCell  align="left">ID</TableCell>
                          <TableCell  align="left">Producto</TableCell>
                          <TableCell  align="left">Cantidad Piezas</TableCell>
                          <TableCell  align="left">SubUnidad</TableCell>
                          <TableCell  align="left">Cantidad Cajas</TableCell>
                          <TableCell  align="left">Unidad</TableCell>
                          <TableCell  align="left"></TableCell>
                           </TableRow>
                      </TableHead>
                      <TableBody>
                   
                        { detalle != null ?  detalle.map((detalleRow) => (
                          
                          <TableRow key={detalleRow.id}>
                            <TableCell  align="left"></TableCell>
                            <TableCell component="th" scope="row" style={{ width: 100 }}>{detalleRow.idProd}</TableCell>
                            <TableCell style={{ width: 160 }} align="left">{detalleRow.desCortaProd}</TableCell>
                            <TableCell style={{ width: 100 }}  align="left">{  getValueSplit(_getValueSplit(detalleRow, 1))
                        }</TableCell>
                            <TableCell style={{ width: 100 }}  align="left">{detalleRow.subUnidadMedidaDes}</TableCell>
                            <TableCell style={{ width: 100 }}  align="left">{ getValueSplit(_getValueSplit(detalleRow, 0))}</TableCell>
                            <TableCell style={{ width: 100 }}  align="left">{detalleRow.unidadMedidaDes}</TableCell>
                            <TableCell  align="left">&nbsp;&nbsp;</TableCell>
                            <TableCell  align="left">&nbsp;&nbsp;</TableCell>
                            <TableCell  align="left">&nbsp;&nbsp;</TableCell>
                          </TableRow>
                        )) : <TableRow><TableCell  align="left">&nbsp;&nbsp;</TableCell>
                        </TableRow> }
                      </TableBody>
                    </Table>
                  </Box>
                
              </TableCell>
              
            </TableRow>
              
               ))}
              {/*   <ListItem >
              <ListItemText primary="Total Pedido" />
              <Typography variant="body2" >
                ${_total }
              </Typography>
            </ListItem> */}
    </React.Fragment>
  );
}
// const _getData = (value, index) =>{
//   //console.log("value_origin",value)
//   //const _values = value.toString().split('.');
//   const _values = value.cantidad.toString().split('.');
//     //const values = detalleRow.cantidad.split('-');
//    // console.log( "values"+ _values);
//     // "0"//values !== [] ?  values[1] : 0 
//     //detalleRow.cantidad.split('-')
//     //facConvert
//     if(_values !== []){

//       if(index === 1){
//         //return _values.length !== 1  ? _values[1] :  "0"
//     //    console.log("value1",_values[index])
//         // if(_values[index] == null){
//         //   console.log("indefinido o 0")
//         // }else{
//         //   console.log("tiene valor")
//         // }
//         //return "0";.toString().concat(".",
//         return  getValueSplit(_values[index] == null ? "0" : parseFloat("0".concat(".",_values[index])) * parseFloat(value.facConvert));
//       }else{
//         //return _values.length !== 1 ? _values[0] : _values
//         //console.log("value0",_values[index])
//         return getValueSplit(_values[index] == null  ? "0" : _values[index]); 
//         //return "0";
//         }
//     }else{
//       return "0";
//     }
    
// }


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
// const calculaTotales = (lista) => {
//   var grandTotal = 0;
//   //const sumar = 
//   lista.map((grandT, i) => {
//     console.log(grandT);

//   })
//   // parseFloat(saldo.TOTALCUOTA))
//   //   .reduce((previous, current) => {
//   //     return previous + current;
//   //   }, 0);
//   // setVSumTotal(sumar);

// };
//export default CorteZBody
export default connect(mapStateToProps, mapDispatchToProps)(ResumenMovimientoBody)