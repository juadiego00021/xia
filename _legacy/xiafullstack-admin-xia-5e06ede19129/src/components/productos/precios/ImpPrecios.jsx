import React from 'react'
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import Grid from '@material-ui/core/Grid';
import Paper from '@material-ui/core/Paper';
import Typography from '@material-ui/core/Typography';



export class ImpPrecios extends React.PureComponent {
    


    render() {
    
      return (<div style={{marginLeft:1, marginRight: 1, alignItems:"center"}}>
          
          
              <Typography component="h4" variant="h5"  color="primary" align="center">
              {this.props.title}
              </Typography>
        
        <Grid item xs={12} className={this.props.classes.container_table}>
              <Paper className={this.props.classes.paper}>
              {/* <Typography component="h2" variant="h6" " gutterBottom>
                Almacenes
              </Typography> */}
              <Table size="small">
                <TableHead>
                  <TableRow>
                  <TableCell>Id Precio</TableCell>
                    <TableCell>Id Producto</TableCell>
                    <TableCell>Producto</TableCell>
                    {/* <TableCell>Precio Costo</TableCell>
                    <TableCell>Precio Venta</TableCell>
                    <TableCell>% Descuento</TableCell>
                    <TableCell>$ Descuento</TableCell> */}
                    
                  </TableRow>
                </TableHead>
                <TableBody>
                  {this.props.productos_precio_busqueda.map((row) => (
                    <TableRow key={row.idListaPrecio}>
                       
                      {/* <TableCell>{row.idListaPrecio}</TableCell> */}
                      {/* <TableCell>{row.idproducto}</TableCell> */}
                      <TableCell>{row.id}</TableCell>
                      <TableCell>{row.producCodigo}</TableCell>
                      {/* <TableCell>{row.luProductoVO.producDesccorta}</TableCell> */}
                      <TableCell>{row.producDesccorta}</TableCell>
                    {/* <TableCell>{row.idListaPrecio}</TableCell>
                      <TableCell>{row.idproducto}</TableCell>
                      <TableCell>{row.luProductoVO.producDesccorta}</TableCell>
                      <TableCell>{row.precioCosto}</TableCell>
                      <TableCell>{row.precioVta}</TableCell>
                      <TableCell>{row.porcentajeDescuento}</TableCell>
                      <TableCell>{row.importeDescuento}</TableCell> */}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className={this.props.classes.seeMore}>
                {/* <Link color="primary" href="#" >
                  See more orders
                </Link> */}
              </div>
              </Paper>
            </Grid>
            
        </div>);
    }
  }

export default ImpPrecios