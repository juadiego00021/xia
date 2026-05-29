import Grid from '@material-ui/core/Grid';
import Paper from '@material-ui/core/Paper';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import Typography from '@material-ui/core/Typography';
import React from 'react';



export class ImpStock extends React.PureComponent {
    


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
                  
                  <TableCell>Id</TableCell>
                      <TableCell>Folio</TableCell>
                      <TableCell>Fecha de Movimiento</TableCell>
                      <TableCell>Tipo Folio</TableCell>
                      <TableCell>Almacen Origen</TableCell>
                      <TableCell>Almacen Destino</TableCell>
                   
                  </TableRow>
                </TableHead>
                <TableBody>
                  {this.props.salidas_busqueda.map((row) => (
                    <TableRow key={row.id}>
                    <TableCell>{row.id}</TableCell>
                    <TableCell>{row.articulo}</TableCell>
                    <TableCell>{row.descripcion}</TableCell>
                    {/* <TableCell><Chip label={row.estatus}  style={{ backgroundColor: '#5cb85c', color:'#fff',fontSize: 11 }}/></TableCell> */}
                    <TableCell >{row.descripcion}</TableCell>
                    <TableCell>{row.stockMaximo}</TableCell>
                    <TableCell>{row.stockActual}</TableCell>
                    <TableCell>{row.unidadMedida1}</TableCell>
                    <TableCell>{row.factorConversion}</TableCell>
                    <TableCell>{row.unidadMedida2}</TableCell>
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

export default ImpStock