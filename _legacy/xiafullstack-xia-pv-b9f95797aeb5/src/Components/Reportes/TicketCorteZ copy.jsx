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
import PageNotFound from "../../Components/NotFound/PageNotFound"

export class TicketCorteZ extends React.PureComponent {
    


    render() {
    
      return (<div style={{marginLeft:1, marginRight: 1, alignItems:"center"}}>
          
          <Grid item xs={12} md={4}>
      <Paper elevation={0} className={this.props.classes.sidebarAboutBox}>
      <Typography variant="h6" gutterBottom>
        Corte Z
      </Typography>
      <Divider />

      
      {/* <List className={this.props.classes.list}>
              <ListSubheader className={this.props.classes.subheader}>Datos de Cliente</ListSubheader>
              <ListItem button> */}
                {/* <ListItemAvatar>
                  <Avatar alt="Profile Picture" src='' />
                </ListItemAvatar> */}
                {/* <ListItemText primary={"Cliente Mostrador"} secondary={"1"} /> */}
                {/* <Typography variant="body2"> */}

                {/* <Tooltip title="Agregar Cliente" arrow> 
                    <IconButton aria-label="delete"  size="medium" style={{ marginTop:'0px'}} onClick={()=>{}}>
                        <PersonAddIcon fontSize="inherit" className={this.props.classes.icon_btn_add} style={{fontWeight: 'bold'}} />
                        </IconButton>
                    </Tooltip> */}
                {/* </Typography> */}
              {/* </ListItem>
          
        </List> */}
    {/* importe a pagar */}
    {/* <Divider />
    <List disablePadding>
    {this.props.articulos_seleccionados.map((row) => (
          <ListItem className={this.props.classes.listItem} key={row.idProd} >
            <ListItemText primary={row.item[0].desCortaProd} secondary={row.cantidad}  />
            <Typography variant="body2">${row.cantidad * row.item[0].listaPrecioVO.precioVta}</Typography>
          </ListItem>
      
        ))}
      </List>
      <Divider />
      <List disablePadding>
        
          <ListItem className={this.props.classes.listItem} >
            <ListItemText primary="Subtotal"  />
            <Typography variant="body2">${this.props.resumen_orden.subtotal}</Typography>
          </ListItem>
          <ListItem className={this.props.classes.listItem} >
            <ListItemText primary="Descuento"  />
            <Typography variant="body2">${this.props.resumen_orden.descuento}</Typography>
          </ListItem>
         
        <ListItem className={this.props.classes.listItem}>
          <ListItemText primary="Total" />
          <Typography variant="body2" className={this.props.classes.total} style={{fontWeight: 'bold'}}>
            ${this.props.resumen_orden.total}
          </Typography>
        </ListItem>
        <ListItem className={this.props.classes.listItem}>
          <ListItemText primary="Efectivo" />
          <Typography variant="body2" className={this.props.classes.total} >
            ${this.props.cantidad}
          </Typography>
        </ListItem>
        <ListItem className={this.props.classes.listItem}>
          <ListItemText primary="Cambio" />
          <Typography variant="body2" className={this.props.classes.total} style={{fontWeight: 'bold'}}>
            ${getValueSplit(this.props.cantidad -this.props.resumen_orden.total )}
          </Typography>
        </ListItem>
      </List>
      <Divider /> */}
      {/* cliente */}
      
        
     
      {/* <React.Fragment>
                
                <div className={this.props.classes.buttons}> */}
                    {/* <Button  className={this.props.classes.button}
                    style={{color:'#fb8886'}}
                    onClick={cancelOrder}
                    >
                      cancelar
                    </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={()=}
                    className={this.props.classes.button}
                    disabled={this.props.resumen_orden.total <= 0}
                    style={{color:'#455775', backgroundColor:'#9eeecf', fontWeight:'bold'}}
                  >
                    Pagar
                  </Button> */}
                {/* </div>
       </React.Fragment> */}

      </Paper>
      </Grid>
              {/* <Typography component="h4" variant="h5"  color="primary" align="center">
              {this.props.title}
              </Typography>
        
        <Grid item xs={12} className={this.props.this.props.classes.container_table}>
              <Paper className={this.props.this.props.classes.paper}> */}
              {/* <Typography component="h2" variant="h6" " gutterBottom>
                Almacenes
              </Typography> */}
              {/* <Table size="small">
                <TableHead>
                  <TableRow>
                  
                  <TableCell>Id</TableCell>
                      <TableCell>Folio</TableCell>
                      <TableCell>Fecha de Salida</TableCell>
                      <TableCell>Clave Material</TableCell>
                      <TableCell>Cantidad</TableCell>
                      <TableCell>Almacen Afectado</TableCell>
                   
                  </TableRow>
                </TableHead> */}
                {/* <TableBody>
                  {this.props.salidas_busqueda.map((row) => (
                    <TableRow key={row.id}>
                    <TableCell>{row.id}</TableCell>
                    <TableCell>{row.articulo}</TableCell>
                    <TableCell>{row.descripcion}</TableCell>
                     <TableCell><Chip label={row.estatus}  style={{ backgroundColor: '#5cb85c', color:'#fff',fontSize: 11 }}/></TableCell> */}
                    {/*<TableCell >{row.descripcion}</TableCell>
                    <TableCell>{row.stockMaximo}</TableCell>
                    <TableCell>{row.stockActual}</TableCell>
                    <TableCell>{row.unidadMedida1}</TableCell>
                    <TableCell>{row.factorConversion}</TableCell>
                    <TableCell>{row.unidadMedida2}</TableCell>
                    </TableRow>
                  ))}
                </TableBody> */}
              {/* </Table>
              <div className={this.props.this.props.classes.seeMore}> */}
                {/* <Link color="primary" href="#" >
                  See more orders
                </Link> */}
              {/* </div>
              </Paper>
            </Grid> */}
            
        </div>);
    }
  }

export default TicketCorteZ