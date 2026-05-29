import Grid from '@material-ui/core/Grid';
import Paper from '@material-ui/core/Paper';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import Typography from '@material-ui/core/Typography';
import React from 'react';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import Divider from '@material-ui/core/Divider';
import Button from '@material-ui/core/Button';
import TextField from '@material-ui/core/TextField';
import IconButton from '@material-ui/core/IconButton';
import PersonAddIcon from '@material-ui/icons/PersonAdd';
import ListItemAvatar from '@material-ui/core/ListItemAvatar';
import Avatar from '@material-ui/core/Avatar';
import ListSubheader from '@material-ui/core/ListSubheader';
import { getValueSplit } from "../../Utils/Validator";
import { config, BASERUL_IMG } from '../../data';
import { makeStyles } from '@material-ui/core/styles';
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../actions/main/Checkout.js";
import {  filterContain,  getCantidad, getSubcantidad } from "./../../Utils/Utils";
import { getNow  } from "./../../Utils/Fecha";
import { almventa, almcontable, almmerma, ticket_data } from "../../data";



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

//export class Ticket extends React.PureComponent {
 
function TicketBody ({ reimprime, user }) {
  
  //resumen_orden, articulos_seleccionados, user, clientes_selecionado, reimprime}) {
const classes = useStyles();
const cantidad =0;       

const getAlmacen = () =>{
  if(user.length > 0){
    let almorigen = filterContain(user.almacenes,"typeAlm", almventa);
    console.log("user ====>",user);
     return almorigen[0];
  }else{
      return "";
    }
  //let almorigen = filterContain(user.almacenes,"typeAlm", almventa);
  //console.log("user ====>",user.almacenes);
  //return almorigen[0];
}
return (
      <div style={{marginLeft:1, marginRight: 1, alignItems:"center"}}>
       <Grid item xs={12} md={4}>
    <Paper elevation={0} className={ classes.sidebarAboutBox}>
    <Grid  className="logo_grid_ticket"  style={{ marginTop: '5px',marginLeft: '30px', align: "center" }}>
                                            <img
                                            align="center"
                                            className={ classes.logo}
                                                src={
                                                  BASERUL_IMG +config.logo_url
                                                }
                                                alt="xia Logo"
                                            />
        </Grid>
    <Typography variant="h6" align="center">
    Ticket de Venta
    </Typography>
    {/* <Divider /> idAlmacen*/}
        <React.Fragment>
          <Typography variant="subtitle1" gutterBottom className={ classes.title}>
          {ticket_data.title}
          </Typography>
          {ticket_data.isLema ?
          <Typography variant="subtitle1" gutterBottom className={ classes.title}>
           {ticket_data.lema} </Typography> : ''}
          
          <Typography variant="subtitle2" gutterBottom >
            Direccion:{ reimprime.alm_loc  }
          </Typography>
          <Typography variant="subtitle2" gutterBottom >
           RFC: {ticket_data.rfc}
          </Typography>
          <Typography variant="subtitle2" gutterBottom >
           Pedido: { reimprime.pedidoid }  
          </Typography>                                    

          <Typography variant="subtitle2" gutterBottom >
           {reimprime.fecha }
          </Typography>
          <Typography variant="subtitle2" gutterBottom >
           Usuario: { user.id } - {user.sUsuario }
          </Typography>
          <Typography variant="subtitle2" gutterBottom >
           Cliente: { "1 - Cliente Mostrador"}
          </Typography>
          
 
          < Divider />
          {/* <Typography variant="subtitle1" gutterBottom align="center" className={ classes.title}>
          Desglose de pedidos Realizados
          </Typography> */}
          <Typography variant="subtitle1" gutterBottom align="center" className={ classes.title}>
          Codigo Descripcion cantidad unidad precio importe
          </Typography>
          < Divider />
          <List disablePadding>
    
     {
      reimprime.rows.map((row) => (
          // <ListItem className={ classes.listItem} key={row.idProd} >
          //   <ListItemText primary={row.item[0].codigoSku+" "+row.item[0].desCortaProd} secondary={row.cantidad+"."+row.sub_cantidad}  />
          //   <Typography variant="body2"> ${ row.item[0].listaPrecioVO.precioVta +"   "+
          //   getValueSplit((row.cantidad * row.item[0].listaPrecioVO.precioVta)+ (row.item[0].facConvert !== 0 ? (row.sub_cantidad * (row.item[0].listaPrecioVO.precioVta / row.item[0].facConvert  )): 0))
          //   }</Typography>
          // </ListItem>
          
          <Typography variant="subtitle2" gutterBottom align="center" className={ classes.title} key={row.id}>
           {row.codigoSku+" "+row.desCortaProd} {getValueSplit(getCantidad(row.cantidad) +"."+getSubcantidad(row.cantidad,row.facConvert))} {row.unidadMedidaDes} ${ row.precioVta * row.facConvert} ${getValueSplit((row.facConvert * row.cantidad) * (row.precioVta))}
          </Typography>
        )) 
            }
      </List>
      <Divider />
          <List disablePadding>
        
        <ListItem className={ classes.listItem} >
          <ListItemText primary="Subtotal"  />
           <Typography variant="body2">${ getValueSplit(reimprime.total)}</Typography> 
        </ListItem>
        <ListItem className={ classes.listItem} >
          <ListItemText primary="Descuento"  />
      {/*     <Typography variant="body2">${ resumen_orden.descuento}</Typography> */}
        </ListItem>
       
      <ListItem className={ classes.listItem}>
        <ListItemText primary="Total" />
        <Typography variant="body2" className={ classes.total} style={{fontWeight: 'bold'}}>
           ${ getValueSplit(reimprime.total)}  
        </Typography>
      </ListItem>
      <ListItem className={ classes.listItem}>
        <ListItemText primary="Efectivo" />
        <Typography variant="body2" className={ classes.total} >
       {/*    ${ reimprime.cantidad} */} 0
        </Typography>
      </ListItem>
      <ListItem className={ classes.listItem}>
        <ListItemText primary="Cambio" />
        <Typography variant="body2" className={ classes.total} style={{fontWeight: 'bold'}}>
        {/*   ${getValueSplit( reimprime.cantidad - resumen_orden.total )} */}0
        </Typography>
      </ListItem>
      {ticket_data.isPie ?<Typography variant="subtitle1" gutterBottom >
            {ticket_data.pie} 
          </Typography> : ""}
    </List>
    
          <Grid container spacing={1}>
 
          </Grid>
        </React.Fragment>
    </Paper>
      
  </Grid>    
  
        </div>
        
        );
  }




export default connect(mapStateToProps, mapDispatchToProps)(TicketBody)
//export default Ticket