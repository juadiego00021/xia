import React, { useRef,useEffect} from 'react';
import { connect } from "react-redux";

// import { mapDispatchToProps, mapStateToProps } from "../../actions/main/OrdenAction";
import Link from '@material-ui/core/Link';
import { makeStyles } from '@material-ui/core/styles';
import { withStyles } from '@material-ui/core/styles';
// import { makeStyles, } from '@material-ui/core/styles';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import Title from '../Generales/Title';
import IconButton from '@material-ui/core/IconButton';
import DeleteIcon from '@material-ui/icons/Delete';
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import PersonAddIcon from '@material-ui/icons/PersonAdd';
import PlaylistAddIcon from '@material-ui/icons/PlaylistAdd';
import Tooltip from '@material-ui/core/Tooltip';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import Divider from '@material-ui/core/Divider';
import Input from '@material-ui/core/Input';
import InputLabel from '@material-ui/core/InputLabel';
import FormHelperText from '@material-ui/core/FormHelperText';
import FormControl from '@material-ui/core/FormControl';
import InputAdornment from '@material-ui/core/InputAdornment';
import Dialog from '@material-ui/core/Dialog';
import MuiDialogTitle from '@material-ui/core/DialogTitle';
import MuiDialogContent from '@material-ui/core/DialogContent';
import MuiDialogActions from '@material-ui/core/DialogActions';
//import IconButton from '@material-ui/core/IconButton';
import CloseIcon from '@material-ui/icons/Close';
import Typography from '@material-ui/core/Typography';
import RemoveShoppingCartIcon from '@material-ui/icons/RemoveShoppingCart';
import Avatar from '@material-ui/core/Avatar';
import ImageIcon from '@material-ui/icons/Image';
import { validaAlpha, validaNumeros, validaFloats, valida2Decimales } from "../../Utils/Validator";
import PrintIcon from '@material-ui/icons/Print';
// import { useTheme } from '@material-ui/core/styles';
import MobileStepper from '@material-ui/core/MobileStepper';
// import Paper from '@material-ui/core/Paper';
// import Typography from '@material-ui/core/Typography';
// import Button from '@material-ui/core/Button';
import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';
import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';
// import IconButton from '@material-ui/core/IconButton';
import Grid from "@material-ui/core/Grid";
import Paper from '@material-ui/core/Paper';
import { getValueSplit } from "../../Utils/Validator";
// import DeleteIcon from '@material-ui/icons/Delete';
// import Tooltip from '@material-ui/core/Tooltip';
// import Tooltip from '@material-ui/core/Tooltip';
import PropTypes from 'prop-types';
import CancelIcon from '@material-ui/icons/Cancel';
import Box from '@material-ui/core/Box';
import Collapse from '@material-ui/core/Collapse';
// import IconButton from '@material-ui/core/IconButton';
// import Table from '@material-ui/core/Table';
// import TableBody from '@material-ui/core/TableBody';
// import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
// import TableHead from '@material-ui/core/TableHead';
// import TableRow from '@material-ui/core/TableRow';
// import Typography from '@material-ui/core/Typography';
// import Paper from '@material-ui/core/Paper';
import KeyboardArrowDownIcon from '@material-ui/icons/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@material-ui/icons/KeyboardArrowUp';
// import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../actions/InformesAction";

// import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';
// import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';
import LastPageIcon from '@material-ui/icons/LastPage';
import LocalMallIcon from '@material-ui/icons/LocalMall';
import TablePagination from '@material-ui/core/TablePagination';
import FirstPageIcon from '@material-ui/icons/FirstPage';
import TableFooter from '@material-ui/core/TableFooter';
import Style from "../../Styles/Style"
import StyledTableCell from '../../Styles/StyledTableCell';
import { useTheme } from '@material-ui/core/styles';
import DialogContentText from '@material-ui/core/DialogContentText';
// import FormControl from '@material-ui/core/FormControl';
import FormControlLabel from '@material-ui/core/FormControlLabel';
// import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import Select from '@material-ui/core/Select';
import Switch from '@material-ui/core/Switch';
// import IconButton from '@material-ui/core/IconButton';
// import DeleteIcon from '@material-ui/icons/Delete';
import {  filterContain } from "./../../Utils/Utils";
import { almventa, almcontable, almmerma } from "../../data";
import {Ticket} from "./Ticket";
import { useReactToPrint } from 'react-to-print';


// import {  filterContain } from "./../../Utils/Utils";
// import { almventa, almcontable, almmerma } from "../../data";

//import { getValueSplit } from "./../../Utils/Validator";
function preventDefault(event) {
  event.preventDefault();
}

const useStyles = makeStyles((theme) => ({
  seeMore: {
    marginTop: theme.spacing(3),
  },
  margin: {
    margin: theme.spacing(1),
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
 small_row:{
  width: 120
 },
 closeButton: {
  position: 'absolute',
  right: theme.spacing(1),
  top: theme.spacing(1),
  color: theme.palette.grey[500],
},
paper: {
  marginTop: theme.spacing(8),
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
},
avatar: {
  margin: theme.spacing(1),
  backgroundColor: 'gray',
},
form: {
  display: 'flex',
  flexDirection: 'column',
  margin: 'auto',
  width: 'fit-content',
},
formControl: {
  marginTop: theme.spacing(2),
  minWidth: 120,
},
formControlLabel: {
  marginTop: theme.spacing(1),
},
}));

const styles = (theme) => ({
  root: {
    margin: 0,
    padding: theme.spacing(2),
  },
  closeButton: {
    position: 'absolute',
    right: theme.spacing(1),
    top: theme.spacing(1),
    color: theme.palette.grey[500],
  },
  img: {
    height: 255,
    maxWidth: 400,
    overflow: 'hidden',
    display: 'block',
    width: '100%',
  },
  header_img: {
    flexWrap: 'wrap',
  },
  grow: {
    flexGrow: 1,
  },
});

const useStyles1 = makeStyles((theme) => ({
  root: {
    flexShrink: 0,
    marginLeft: theme.spacing(2.5),
  },
}));

const DialogTitle = withStyles(styles)((props) => {
  const { children, classes, onClose, ...other } = props;
  return (
    <MuiDialogTitle disableTypography className={classes.root} {...other}>
      <Typography variant="h6">{children}</Typography>
      {onClose ? (
        <IconButton aria-label="close" className={classes.closeButton} onClick={onClose}>
          <CloseIcon />
        </IconButton>
      ) : null}
    </MuiDialogTitle>
  );
});

const DialogContent = withStyles((theme) => ({
  root: {
    padding: theme.spacing(2),
  },
}))(MuiDialogContent);

const DialogActions = withStyles((theme) => ({
  root: {
    margin: 0,
    padding: theme.spacing(1),
  },
}))(MuiDialogActions);

function Row(props) {
  const { row, _getDetalle, _backdrop, _cancelarPedido, _setOpenModal, _setPedidoSeleccionado,  _setDatosTicket, _user, _setOpenModalReimprimir } = props;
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

  const remove_item = (value) =>{
    _setOpenModal(true);
    _setPedidoSeleccionado(value);
    //console.log("cancelar ==>", value);
    //_backdrop(true);
    //_cancelarPedido(value);
  }

const reimprimir_ticket = (value) =>{
  _setOpenModalReimprimir(true);
 console.log("reimprimir_ticket", value);
 _setDatosTicket(value, _user);
 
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
           <TableCell align="left" style={{color: row.status === "1" ? '#2EAF1A' : '#fb8886'}}>{row.status === "1" ? "Aprobado":"Cancelado"}</TableCell>
           <TableCell align="left">
           <Tooltip title="Cancelar Pedido" arrow> 
              <IconButton aria-label="delete"  onClick={()=>{remove_item(row);}} disabled={row.status === "1" ? false : true}>
                <CancelIcon fontSize="small" style={{color: row.status === "1" ? '#2EAF1A' : '#fb8886'}}/>
              </IconButton>
              </Tooltip>
            </TableCell>
            <TableCell align="left">
           <Tooltip title="Reimprimir Pedido" arrow> 
              <IconButton aria-label="reimprimir"  onClick={()=>{reimprimir_ticket(row);}}>
                <PrintIcon fontSize="small" color="secondary" />
              </IconButton>
              </Tooltip>
            </TableCell>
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
              
                  {detalle.map((detalleRow) => (
                    
                    <TableRow key={detalleRow.id}>
                      <TableCell component="th" scope="row" style={{ width: 100 }}>{detalleRow.idProd}</TableCell>
                      <TableCell style={{ width: 160 }} align="left">{detalleRow.desCortaProd}</TableCell>
                      <TableCell style={{ width: 100 }}  align="left">{ _getValueSplit(detalleRow, 1)
                  }</TableCell>
                      <TableCell style={{ width: 100 }}  align="left">{detalleRow.subUnidadMedidaDes}</TableCell>
                      <TableCell style={{ width: 100 }}  align="left">{_getValueSplit(detalleRow, 0)}</TableCell>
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

//export default function Orden() {
  function Movimientos({ alm_movimientos, get_Detalle, backdrop, cancelarPedido, alertas, user, setDatosReTicket, setDatosReTicketDefault }) {
    const theme = useTheme();
    const classes = useStyles();
    
    const [open, setOpen] = React.useState(false);
    const [productoSeleccionado, setProductoSeleccionado] = React.useState([]);
    const [activeStep, setActiveStep] = React.useState(0);
    const maxSteps = productoSeleccionado.length === 0 ? 0  : productoSeleccionado.img.length;
    const [errorModal, setErrorModal] = React.useState(false);

    const [openModal, setOpenModal] = React.useState(false);
    const [openModalR, setOpenModalR] = React.useState(false);
    const [pedidoSeleccionado, setPedidoSeleccionado] = React.useState([]);
    const [selectValue, setSelectValue] = React.useState(-1);
    const componentRefM = useRef();
    
  
  
    const handlePrintMovimientos = useReactToPrint({
      content: () => componentRefM.current,
    });

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setPedidoSeleccionado([]);
  };

  const handleCloseModalReimp = () => {
    setOpenModalR(false);
    //setPedidoSeleccionado([]);
    setDatosReTicketDefault();
  };

  const reimpresionPedido = () => {
    setOpenModalR(false);
    handlePrintMovimientos();
    
    //setDatosReTicketDefault();
  };

  const cancelacionPedido = () => {
    
    console.log("pedidoSeleccionado ==>",pedidoSeleccionado);
    console.log("selectValue ==>",selectValue);
    //cancelarPedido
    console.log("user",user)
    if(user.almacenes.length !== 0){

      
      
     if(selectValue !== -1 ){
      
      var almorigen = filterContain(user.almacenes,"typeAlm", almcontable);
      if(almorigen.length !== 0){
      if(selectValue != 3 && filterContain(user.almacenes,"typeAlm", almmerma).length > 0 ){
        
        //console.log("filtracion merma",filterContain(user.almacenes,"typeAlm", almmerma));
        //alertas('Cancelacion Invalida, No tiene asignado almacen tipo Merma'+tipoError,'error');
        //handleCloseModal();
        backdrop(true);
        var alm_destino = filterContain(user.almacenes,"typeAlm", almmerma);
       cancelarPedido(pedidoSeleccionado,selectValue, user, almorigen[0].idAlmacen, alm_destino[0].idAlmacen );
       handleCloseModal();
      }else if(selectValue == 3 && filterContain(user.almacenes,"typeAlm", almventa).length > 0 ){
       
        //console.log("filtracion venta",filterContain(user.almacenes,"typeAlm", almventa));
        backdrop(true);
        var alm_destino = filterContain(user.almacenes,"typeAlm", almventa);
       cancelarPedido(pedidoSeleccionado,selectValue, user, almorigen[0].idAlmacen, alm_destino[0].idAlmacen);
       handleCloseModal();
        //alertas('Cancelacion Invalida, No tiene asignado almacen tipo venta','error');
        //handleCloseModal();
      }else{
        alertas('Cancelacion Invalida, No tiene asignado almacen correspondiente.','error');
        handleCloseModal();
      }
    }else{
      alertas('Cancelacion Invalida, No tiene asignado almacen correspondiente.','error');
      handleCloseModal();
    }
    //   setOpenModal(false);
    //   backdrop(true);
    //   cancelarPedido(pedidoSeleccionado,selectValue, user);
    //   handleCloseModal();
     }else{
       alertas('Seleccione un Motivo','error');
    }
  }else{
    alertas('Usuario sin almacenes.','error');
    handleCloseModal();
  }
    
    
  }
  

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const changeValue2 = async(event, row) =>{
    console.log("Event==>",event.target.value);
  
  }

  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  const emptyRows = rowsPerPage - Math.min(rowsPerPage, alm_movimientos.length - page * rowsPerPage);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

const handleChangeRowsPerPage = (event) => {
  setRowsPerPage(parseInt(event.target.value, 10));
  setPage(0);
};

const handleChangeSelect = (event) => {
  setSelectValue(event.target.value);
};
  return (
    <React.Fragment>
      <Title>Pedidos del día</Title>

      <TableContainer component={Paper}>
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
           <StyledTableCell align="left">Estatus </StyledTableCell>
           <StyledTableCell align="left"> </StyledTableCell>
           <StyledTableCell align="left"> </StyledTableCell>
            {/* <TableCell align="center">Estatus</TableCell>    */}
          </TableRow>
        </TableHead>
        <TableBody>
          {/* {alm_movimientos.map((row) => ( */}
            {(rowsPerPage > 0
                        ? alm_movimientos.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                        : alm_movimientos
                      ).map((row) => (
            <Row key={row.id} row={row} _getDetalle={get_Detalle} _backdrop={backdrop} _cancelarPedido={cancelarPedido} _setOpenModal={setOpenModal} _setOpenModalReimprimir ={setOpenModalR} _setPedidoSeleccionado ={setPedidoSeleccionado}  _setDatosTicket={setDatosReTicket} _user={user}/>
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
    </TableContainer>
    <div style={{ display: "none" }}><Ticket ref={componentRefM} title={"Ticket"}  classes={classes} /></div>
    <Dialog open={openModal} 
    onClose={handleCloseModal} 
    maxWidth="md"
    aria-labelledby="form-dialog-title">
         <DialogTitle id="form-dialog-title">Pedido {pedidoSeleccionado.id }</DialogTitle> 
        <DialogContent>
        <Paper className={classes.paperInside}  >
             
            </Paper>  
            <DialogContentText>
            ¿Desea cancelar pedido {pedidoSeleccionado.id} ?
          </DialogContentText>
          <form className={classes.form} noValidate>
            <FormControl className={classes.formControl}>
              <InputLabel htmlFor="max-width">Motivo</InputLabel>
              <Select
                autoFocus
                value={selectValue}
                onChange={handleChangeSelect}
                inputProps={{
                  name: 'max-width',
                  id: 'max-width',
                }}
              >
                <MenuItem value={-1}>SELECCIONE</MenuItem>
                <MenuItem value={1}>PRODUCTO CADUCADO - MERMA</MenuItem>
                <MenuItem value={2}>PRODUCTO DAÑADO - MERMA</MenuItem>
                <MenuItem value={3}>CAMBIO DE PRODUCTO - STOCK</MenuItem>
                
              </Select>
            </FormControl>
            {/* <FormControlLabel
              className={classes.formControlLabel}
              control={<Switch checked={fullWidth} onChange={handleFullWidthChange} />}
              label="Full width"
            /> */}
          </form>
      
      </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal} color="primary">
            Cancelar
          </Button>
          <Button size="large" 
          variant="contained"
          style={{color: '#fff'}}
          onClick={cancelacionPedido} color="primary">
            Aceptar
          </Button>
        </DialogActions>
      </Dialog>
    
    <Dialog open={openModalR} 
    onClose={handleCloseModalReimp} 
    maxWidth="md"
    aria-labelledby="form-dialog-title">
         <DialogTitle id="form-dialog-title">Pedido</DialogTitle> 
        <DialogContent>
        <Paper className={classes.paperInside}  >
             
            </Paper>  
            <DialogContentText>
            ¿Desea reimprimir pedido?
          </DialogContentText>
          
      
      </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModalReimp} color="primary">
            Cancelar
          </Button>
          <Button size="large" 
          variant="contained"
          style={{color: '#fff'}}
          onClick={reimpresionPedido} color="primary">
            Aceptar
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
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

export default connect(mapStateToProps, mapDispatchToProps)(Movimientos)