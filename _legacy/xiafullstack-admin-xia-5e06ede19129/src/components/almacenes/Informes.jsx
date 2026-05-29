import React, { useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import { makeStyles,useTheme } from '@material-ui/core/styles';
import Box from '@material-ui/core/Box';
import Collapse from '@material-ui/core/Collapse';
import IconButton from '@material-ui/core/IconButton';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import Typography from '@material-ui/core/Typography';
import Paper from '@material-ui/core/Paper';
import KeyboardArrowDownIcon from '@material-ui/icons/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@material-ui/icons/KeyboardArrowUp';
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../actions/Almacenes/InformesAction";

import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';
import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';
import LastPageIcon from '@material-ui/icons/LastPage';
import LocalMallIcon from '@material-ui/icons/LocalMall';
import TablePagination from '@material-ui/core/TablePagination';
import FirstPageIcon from '@material-ui/icons/FirstPage';
import TableFooter from '@material-ui/core/TableFooter';
import Style from "../../Styles/Style"
import StyledTableCell from '../../Styles/StyledTableCell';

import clsx from 'clsx';
import { ccyFormat } from '../../Utils/Utils';
import { _today} from '../../Utils/Fecha';
import { useReactToPrint } from 'react-to-print';
import Grid from '@material-ui/core/Grid';
import Button from '@material-ui/core/Button';
import ButtonGroup from '@material-ui/core/ButtonGroup';
import PrintIcon from '@material-ui/icons/Print';
import { TextField } from "@material-ui/core";
import { getValueSplit } from "../../Utils/Utils";

import { TicketMovimientos } from "./TicketMovimientos"; 


const mainStyles = makeStyles(Style);

// const useRowStyles = makeStyles({
//   root: {
//     '& > *': {
//       borderBottom: 'unset',
     
//     },

   
//   },
// });
const useStyles = makeStyles((theme) => ({
  markdown: {
    ...theme.typography.body2,
    padding: theme.spacing(3, 0),
  },
  paper: {
    padding: theme.spacing(2),
    display: 'flex',
    overflow: 'auto',
    flexDirection: 'column',
  },
  fixedHeight: {
    height: 500,
  },
  left: {
    textAlign: 'left',
  },
  title: {
    marginTop: theme.spacing(2),
    color:  theme.palette.primary.main
  },
  btn_add: {
    textAlign: 'left',
    //color:  theme.palette.primary.main
   // marginBottom: '10px',
 },
 icon_btn_add: {
  //textAlign: 'left',
color:  theme.palette.secondary.main
 // marginBottom: '10px',
},
input_fecha: {
  display: 'flex',
  flexWrap: 'wrap',
  flexGrow: 1,
},
textField: {
  marginLeft: theme.spacing(1),
  marginRight: theme.spacing(1),
  width: 200,
},
root: {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  '& > *': {
    margin: theme.spacing(1),
  },
},
}));

const useStyles1 = makeStyles((theme) => ({
  root: {
    flexShrink: 0,
    marginLeft: theme.spacing(2.5),
  },
}));



function Row(props) {
  const { row, _getDetalle, _backdrop } = props;
  const [open, setOpen] = React.useState(false);
  const [detalle, setDetalle] = React.useState([]);
  //const classes = mainStyles();

  const handleDetalles = (value) => {
    //console.log(value)

    if(!open){
      console.log("Open");
      _backdrop(true);
      _getDetalle(value).then(data => {  
        setDetalle(data);
        //console.log(data);
        
        })
        .catch(err => {
          console.log(err)
        })
      
    }else{
      console.log("Close");
      
      setDetalle([]);
    }
    setOpen(!open);
    //handleChange_almacenes(false);
  };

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
      <TableRow >
        <TableCell>
          <IconButton aria-label="expand row" size="small" onClick={() => handleDetalles(row.id)}>
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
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
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 , background: "#DCDCDC"}} colSpan={14}>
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
                {/* almOrigenDescripcion: "ALMACEN PRUEBAS 2"
cantidad: 20
codigoSku: "Retocador"
desCortaProd: "\tRUBIO OSCURO"
desLargaProd: "RETOCADOR DE RAICES RUBIO OSCURO\t"
facConvert: 0
id: 0
idAlmOrigen: 0
idProd: 307
idUnidadMedida: 1
unidadMedidaDes: "PIEZA" */}
                  {detalle.map((detalleRow) => (
                    
                    <TableRow key={detalleRow.id}>
                      <TableCell component="th" scope="row" style={{ width: 100 }}>{detalleRow.idProd}</TableCell>
                      <TableCell style={{ width: 160 }} align="left">{detalleRow.desCortaProd}</TableCell>
                      <TableCell style={{ width: 100 }}  align="left">{ getValueSplit(_getValueSplit(detalleRow, 1))
                  }</TableCell>
                      <TableCell style={{ width: 100 }}  align="left">{detalleRow.subUnidadMedidaDes}</TableCell>
                      <TableCell style={{ width: 100 }}  align="left">{getValueSplit(_getValueSplit(detalleRow, 0))}</TableCell>
                      <TableCell style={{ width: 100 }}  align="left">{detalleRow.unidadMedidaDes}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </React.Fragment>
  );
}

Row.propTypes = {
  row: PropTypes.shape({
    calories: PropTypes.number.isRequired,
    carbs: PropTypes.number.isRequired,
    fat: PropTypes.number.isRequired,
    history: PropTypes.arrayOf(
      PropTypes.shape({
        amount: PropTypes.number.isRequired,
        customerId: PropTypes.string.isRequired,
        date: PropTypes.string.isRequired,
      }),
    ).isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    protein: PropTypes.number.isRequired,
  }).isRequired,
};


//export default function Informes() {
const Informes =({ alm_movimientos, get_Detalle, backdrop}) => {

  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);
  const classes = useStyles();
  const emptyRows = rowsPerPage - Math.min(rowsPerPage, alm_movimientos.length - page * rowsPerPage);
  const fixedHeightPaper = clsx(classes.paper, classes.fixedHeight);
  const componentRefM = useRef();


  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

const handleChangeRowsPerPage = (event) => {
  setRowsPerPage(parseInt(event.target.value, 10));
  setPage(0);
};
const handlePrintMovimientos = useReactToPrint({
  content: () => componentRefM.current,
});
  
  
  return (
    <TableContainer component={Paper}>
      <Grid item xs={12} md={12}>
         {/* <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      <Divider /> */}
      <Grid item xs={12}>
      <Paper className={classes.paper}>
              <Grid container spacing={2}>
              <form className={classes.input_fecha} noValidate>
               {/*  <TextField
                  id="date"
                  label="Fecha Inicial"
                  type="date"
                  defaultValue={_today()}
                  className={classes.textField}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  onChange={(event)=>{
                    console.log(event.target.value);
                    //backdrop(true);
                    //consultamovimientosxdia(user, event.target.value);
                  }}
                />
                <TextField
                  id="date2"
                  label="Fecha Fin"
                  type="date"
                  defaultValue={_today()}
                  className={classes.textField}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  onChange={(event)=>{
                    console.log(event.target.value);
                    //backdrop(true);
                    //consultamovimientosxdia(user, event.target.value);
                  }}
                /> */}
              </form>
              <div className={classes.root}>
              <ButtonGroup color="secondary" aria-label="outlined secondary button group">
        <Button
        startIcon={<PrintIcon />}
        onClick={handlePrintMovimientos}>Imprimir Informe</Button>
        {/* <Button onClick={handlePrintCorteX}>Corte X</Button>
        <Button onClick={handlePrintCorteZ}>Corte Z</Button> */}
      </ButtonGroup>
      </div>
                    
             </Grid>
      </Paper>
            
    </Grid>
      <Grid item xs={12}>
              
              <Paper className={fixedHeightPaper} style={{marginTop:'10px'}}> 
      <Table aria-label="collapsible table">
        <TableHead>
        <TableRow>
          <StyledTableCell/>
            <StyledTableCell align="left">ID</StyledTableCell>
            <StyledTableCell align="left">Fecha </StyledTableCell>
           <StyledTableCell align="left">Codigo </StyledTableCell>
           <StyledTableCell align="left">Usuario Asignado </StyledTableCell>
            {/* <TableCell  align="center">Codigo SKU </StyledTableCell> */}
           <StyledTableCell align="left">Descripcion </StyledTableCell>
            {/* <TableCell align="center">Cantidad </StyledTableCell> */}
            {/* <TableCell align="center">Unidad de medida UM </StyledTableCell> */}
           <StyledTableCell align="left">Tipo carga  </StyledTableCell>
            {/* <TableCell align="center">Movimiento de mercancia </StyledTableCell> */}
           <StyledTableCell align="left">Almacén origen </StyledTableCell>
           <StyledTableCell align="left">Almacén destino </StyledTableCell>
            {/* <TableCell align="center">Estatus</TableCell>    */}
          </TableRow>
        </TableHead>
        <TableBody>
          {/* {alm_movimientos.map((row) => ( */}
            {(rowsPerPage > 0
                        ? alm_movimientos.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                        : alm_movimientos
                      ).map((row) => (
            <Row key={row.id} row={row} _getDetalle={get_Detalle} _backdrop={backdrop} />
          ))}
           {emptyRows > 0 && (
                        <TableRow style={{ height: 53 * emptyRows }}>
                          <TableCell colSpan={6} />
                        </TableRow>
                      )}
        </TableBody>
        <TableFooter>
                <TableRow>
                  <TablePagination
                    rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
                    colSpan={11}
                    count={alm_movimientos.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    SelectProps={{
                      inputProps: { 'aria-label': 'rows per page' },
                      native: true,
                    }}
                    onChangePage={handleChangePage}
                    onChangeRowsPerPage={handleChangeRowsPerPage}
                    ActionsComponent={TablePaginationActions}
                  />
                </TableRow>
              </TableFooter>
      </Table>
      </Paper>
       </Grid>
        <div style={{ display: "none" }}>
           <TicketMovimientos ref={componentRefM} title={"Ticket"}  classes={classes} />
          </div>
      </Grid>
    </TableContainer>
  );
}

function TablePaginationActions(props) {
  const classes = useStyles1();
  const theme = useTheme();
  const { count, page, rowsPerPage, onChangePage } = props;

  const handleFirstPageButtonClick = (event) => {
    onChangePage(event, 0);
  };

  const handleBackButtonClick = (event) => {
    onChangePage(event, page - 1);
  };

  const handleNextButtonClick = (event) => {
    onChangePage(event, page + 1);
  };

  const handleLastPageButtonClick = (event) => {
    onChangePage(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };

  return (
    <div className={classes.root}>
      <IconButton
        onClick={handleFirstPageButtonClick}
        disabled={page === 0}
        aria-label="first page"
      >
        {theme.direction === 'rtl' ? <LastPageIcon /> : <FirstPageIcon />}
      </IconButton>
      <IconButton onClick={handleBackButtonClick} disabled={page === 0} aria-label="previous page">
        {theme.direction === 'rtl' ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
      </IconButton>
      <IconButton
        onClick={handleNextButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="next page"
      >
        {theme.direction === 'rtl' ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="last page"
      >
        {theme.direction === 'rtl' ? <FirstPageIcon /> : <LastPageIcon />}
      </IconButton>
    </div>
  );
}

TablePaginationActions.propTypes = {
  count: PropTypes.number.isRequired,
  onChangePage: PropTypes.func.isRequired,
  page: PropTypes.number.isRequired,
  rowsPerPage: PropTypes.number.isRequired,
}
export default connect(mapStateToProps, mapDispatchToProps)(Informes)