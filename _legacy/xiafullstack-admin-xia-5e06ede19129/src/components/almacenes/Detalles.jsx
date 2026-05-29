import { Button, TextField, withStyles, useTheme } from "@material-ui/core";
import Container from '@material-ui/core/Container';
import Grid from "@material-ui/core/Grid";
import Paper from '@material-ui/core/Paper';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableRow from '@material-ui/core/TableRow';
import Typography from '@material-ui/core/Typography';
import React from "react";
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../actions/Almacenes/ModalAlmacenesAction";
import Styles from "../../Styles/Style"


const Detalles = ({ handleChange_almacenes, almacen_selected }) => {

  const classes = Styles();

  //TABLA
  const StyledTableCell = withStyles((theme) => ({
    head: {
      background: "#000000",//'linear-gradient(#FE6B8B , #FF8E53 )',
      color: theme.palette.common.white,
    },
    body: {
      fontSize: 14,
    },
  }))(TableCell);
  
  const StyledTableRow = withStyles((theme) => ({
    root: {
      '&:nth-of-type(odd)': {
        backgroundColor: theme.palette.action.hover,
      },
    },
  }))(TableRow);

  const [showPassword, setShowHide] = React.useState(false);

  const handleClickShowPassword = () => {
    setShowHide(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const [age, setAge] = React.useState('');

  const handleClose = () => {
    handleChange_almacenes(false);
  };


  return (
    <div>

      <Container component="main" maxWidth="lg">


        <Paper className={classes.paperInside}  >
          <div  >
            <Grid container justify="center" alignItems="center" >
              <Typography component="h5" variant="h6" color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                Detalles del Almacen {almacen_selected.id_store}
              </Typography>
              <TableContainer component={Paper} className={classes.table}>
                <Table className={classes.table} size="small" aria-label="a dense table">
                
                  <TableBody>
                    <TableRow>
                  
                      <TableCell component="th" scope="row">
                        Codigo
                      </TableCell>
                      <TableCell align="right">{almacen_selected.erp_code}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell component="th" scope="row">
                        Descripcion
                      </TableCell>
                      <TableCell align="right">{almacen_selected.description}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell component="th" scope="row">
                        Fecha Creacion
                      </TableCell>
                      <TableCell align="right">{almacen_selected.creation_date}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell component="th" scope="row">
                        Direccion
                      </TableCell>
                      <TableCell align="right">{almacen_selected.location}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell component="th" scope="row">
                        Tipo Almacen
                      </TableCell>
                      <TableCell align="right">{almacen_selected.store_kind}</TableCell>
                    </TableRow>

                  </TableBody>
                </Table>
              </TableContainer>

            </Grid>



          </div>
        </Paper>


      </Container>

    </div>
  );
}


export default connect(mapStateToProps, mapDispatchToProps)(Detalles)