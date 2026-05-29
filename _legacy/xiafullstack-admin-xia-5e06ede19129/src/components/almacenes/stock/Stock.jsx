import Box from '@material-ui/core/Box';
import Container from '@material-ui/core/Container';
import MuiDialogActions from '@material-ui/core/DialogActions';
import MuiDialogContent from '@material-ui/core/DialogContent';
import MuiDialogTitle from '@material-ui/core/DialogTitle';
import Grid from '@material-ui/core/Grid';
import IconButton from '@material-ui/core/IconButton';
import Paper from '@material-ui/core/Paper';
import { fade, makeStyles, withStyles, useTheme } from '@material-ui/core/styles';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import TextField from '@material-ui/core/TextField';
import TableContainer from '@material-ui/core/TableContainer';
import Tooltip from '@material-ui/core/Tooltip';
import Typography from '@material-ui/core/Typography';
import CloseIcon from '@material-ui/icons/Close';
import GridOnIcon from '@material-ui/icons/GridOn';
import PictureAsPdfIcon from '@material-ui/icons/PictureAsPdf';
import PrintIcon from '@material-ui/icons/Print';
import clsx from 'clsx';
import PropTypes from 'prop-types';
import React, { useRef, useEffect } from 'react';
import { connect } from "react-redux";
import { useHistory } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import { mapDispatchToProps, mapStateToProps } from "../../../actions/Almacenes/Stock/StockAction";
import ImpStock from './ImpStock';
import Chip from '@material-ui/core/Chip';
// import GridOnIcon from '@material-ui/icons/GridOn';
//import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';
//import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';
//import LastPageIcon from '@material-ui/icons/LastPage';
//import LocalMallIcon from '@material-ui/icons/LocalMall';
//import TablePagination from '@material-ui/core/TablePagination';
//import FirstPageIcon from '@material-ui/icons/FirstPage';
//import TableFooter from '@material-ui/core/TableFooter';

import TablePagination from '@material-ui/core/TablePagination';
import TableFooter from '@material-ui/core/TableFooter';
import FirstPageIcon from '@material-ui/icons/FirstPage';
import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';
import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';
import LastPageIcon from '@material-ui/icons/LastPage';
import StyledTableCell from "../../../Styles/StyledTableCell";

//Stilos Tabla
import Style from "../../../Styles/Style"
//import StyledTableCell from '../../../Styles/StyledTableCell';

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
});
const useStyles = makeStyles(theme => ({
  loginBtn: {
    color: "#BDA569"
  },
  logo: {
    width: 135,
    height: 68
  },
  paper: {
    position: 'relative',
    backgroundColor: theme.palette.background.paper,
    border: 'none',
    boxShadow: theme.shadows[0],
    padding: theme.spacing(2, 4, 3),
    outline: 'none',
  },
  tab: {
    color: "#fff"
  },
  margin: {
    margin: theme.spacing(1)
  },
  padding: {
    padding: theme.spacing(1)
  },
  paperInside: {
    boxShadow: theme.shadows[0],
    outline: 'none',
    marginTop: theme.spacing(1),
    flexDirection: 'column',
    alignItems: 'center',
  },
  form: {
    width: '100%', // Fix IE 11 issue.
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1),
  },
  submit: {
    margin: theme.spacing(3, 0, 2),
  },
  textField: {
    padding: theme.spacing(0, 1, 0, 1)
  },
  textField2: {
    margin: theme.spacing(3, 1, 2, 1),
    width: '95%'
    // padding:  theme.spacing(1)
  },
  buttons: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
  button: {
    marginTop: theme.spacing(3),
    marginLeft: theme.spacing(1),
    marginBottom: theme.spacing(3),
    marginRight: theme.spacing(1),
  },
  formControl: {
    padding: theme.spacing(1, 2, 0, 1),
    margin: theme.spacing(1),
    minWidth: 120,
  },
  selectEmpty: {
    marginTop: theme.spacing(2),
  },
  table: {
    padding: theme.spacing(0, 2, 1, 2),
    boxShadow: theme.shadows[0],
  },
  card: {
    display: 'flex',
  },
  cardDetails: {
    flex: 1,
  },
  cardMedia: {
    width: 160,
  },
  table: {
    padding: theme.spacing(0, 2, 1, 2),
    boxShadow: theme.shadows[0],
  },
}));
const useStyles1 = makeStyles((theme) => ({
  root: {
    flexShrink: 0,
    marginLeft: theme.spacing(2.5),
  },
}));

const StyledTableRow = withStyles((theme) => ({
  root: {
    '&:nth-of-type(odd)': {
      backgroundColor: theme.palette.action.hover,
    },
  },
}))(TableRow);
// const useStyles0 = makeStyles(Style);

// const useStyles = makeStyles((theme) => ({
//   seeMore: {
//     marginTop: theme.spacing(3),
//     marginBottom: theme.spacing(3),
//   },
//   container: {

//     paddingBottom: theme.spacing(4),
//   },
//   container_table: {
//     //paddingTop: theme.spacing(4),
//     paddingBottom: theme.spacing(4),
//     textAlign: 'center'

//   },

//   paper: {
//     padding: theme.spacing(2),
//     //display: 'flex',
//     overflow: 'auto',
//     flexDirection: 'column',
//     textAlign: 'center'

//   },
//   papertop: {
//     padding: theme.spacing(2),
//     paddingTop: theme.spacing(4),
//     display: 'flex',
//     overflow: 'auto',
//     flexDirection: 'column',
//     alignContent: 'center',
//     alignItems: 'center'
//   },
//   fixedHeight: {
//     height: 130,
//   },
//   appBar: {
//     top: 'auto',
//     bottom: 0,
//   },
//   grow: {
//     flexGrow: 1,
//   },
//   fabButton: {
//     position: 'absolute',
//     zIndex: 1,
//     top: -30,
//     left: 0,
//     right: 0,
//     margin: '0 auto',
//   },
//   icons_group: {
//     '& > *': {
//       margin: theme.spacing(1),
//     },

//   },
//   search: {
//     //borderBottomColor: 'red'
//   },
//   search_content: {
//     marginTop: '10px',
//     padding: '2px 4px',
//     display: 'flex',
//     alignItems: 'center',
//     width: 400,
//     border: '1px solid #ced4da',
//     '&:focus': {
//       boxShadow: `${fade(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
//       borderColor: theme.palette.primary.main,
//     },
//   },
//   input: {
//     marginLeft: theme.spacing(1),
//     flex: 1,
//   },

//   iconButton: {
//     padding: 10,
//   },
//   divider: {
//     height: 28,
//     margin: 4,
//   },
//   modal: {
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',

//   },

//   menu: {
//     backgroundColor: theme.palette.background.paper,


//   },
//   closeButton: {
//     position: 'absolute',
//     right: theme.spacing(1),
//     top: theme.spacing(1),
//     color: theme.palette.grey[500],
//   },
  
 
// }));

// const styles2 = (theme) => ({
//   root: {
//     margin: 0,
//     padding: theme.spacing(2),
//   },
//   closeButton: {
//     position: 'absolute',
//     right: theme.spacing(1),
//     top: theme.spacing(1),
//     color: theme.palette.grey[500],
//   },
// });

// const useStyles1 = makeStyles((theme) => ({
//   root: {
//     flexShrink: 0,
//     marginLeft: theme.spacing(2.5),

//   },
// }));



// const StyledTableRow = withStyles((theme) => ({
//   root: {
//     '&:nth-of-type(odd)': {
//       backgroundColor: theme.palette.action.hover,
//     },
//   },
// }))(TableRow);

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.any.isRequired,
  value: PropTypes.any.isRequired,
};

function a11yProps(index) {
  return {
    id: `scrollable-force-tab-${index}`,
    'aria-controls': `scrollable-force-tabpanel-${index}`,
  };
}

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`scrollable-force-tabpanel-${index}`}
      aria-labelledby={`scrollable-force-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box p={3}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

// const DialogTitle = withStyles(styles2)((props) => {
//   const { children, classes, onClose, ...other } = props;
//   return (
//     <MuiDialogTitle disableTypography className={classes.root} {...other}>
//       <Typography variant="h6">{children}</Typography>
//       {onClose ? (
//         <IconButton aria-label="close" className={classes.closeButton} onClick={onClose}>
//           <CloseIcon />
//         </IconButton>
//       ) : null}
//     </MuiDialogTitle>
//   );
// });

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

const Stock = ({ isOpenMSalidas, handleChange_salidas, salidas, set_salidas, getPDF, getExcel, _busqueda, salidas_busqueda, almacen_stock }) => {
  const history = useHistory();
  /*hola tiare*/
  //const classes = useStyles0();
  const classes = useStyles();
  const [tipo, setTipo] = React.useState(0);
  const [valBusqueda, setBusqueda] = React.useState("");

  useEffect(() => {
        
  
  }, []);

  // const [page, setPage] = React.useState(0);
  // const [rowsPerPage, setRowsPerPage] = React.useState(5);

  // const emptyRows = rowsPerPage - Math.min(rowsPerPage, almacen_stock.length - page * rowsPerPage);

  // const handleChangePage = (event, newPage) => {
  //   setPage(newPage);
  // };

  // const handleChangeRowsPerPage = (event) => {
  //   setRowsPerPage(parseInt(event.target.value, 10));
  //   setPage(0);
  // };

  /* tabla*/
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  const emptyRows = rowsPerPage - Math.min(rowsPerPage, almacen_stock.length - page * rowsPerPage);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  /* fin tabla */


  const handleOpen = (_tipo) => {
    handleChange_salidas(true);
    setTipo(_tipo);
    console.log(_tipo)
  };

  const handleOpenDelete = (_tipo, values) => {
    handleChange_salidas(true);
    set_salidas(values);
    setTipo(_tipo);
  };

  const handleOpenEditar = (_tipo, values) => {
    handleChange_salidas(true);
    setTipo(_tipo);
    set_salidas(values);
  };

  const handleOpenVer = (_tipo, values) => {
    handleChange_salidas(true);
    setTipo(_tipo);
    set_salidas(values);
  };

  const handleClose = () => {
    handleChange_salidas(false);
    setTipo(0);
  };





  const updatevalue = (e) => {
    setBusqueda(e.target.value)
  }

  const handlebusqueda = () => {
    console.log(valBusqueda)
    _busqueda(valBusqueda, salidas);
  }
  const busqueda = (item) => {
    _busqueda(item, salidas);
  }

  const changeValue = (e) => {

    if (e.key === 'Enter') {

      _busqueda(valBusqueda, salidas);
    }
  }

  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const toAlmacenes = () => {
    history.push('/almacenes');
  }
  const toEntradas = () => {
    history.push('/entradas');
  }

  const fixedHeightPaper = clsx(classes.paper, classes.fixedHeight);
  const fixedHeightPaper2 = clsx(classes.papertop, classes.fixedHeight);


  const getValueSplit = (value) =>{
    console.log("value_origin",value)
    //const _values = value.toString().split('.');
    const _values = value.toString().split('.');
    //.substr(0, 10)
      if(_values !== []){

        // if(index === 1){
          //return _values.length !== 1  ? _values[1] :  "0"
          console.log("value1",_values[1])
          if(_values[1] == null){
            //console.log("indefinido o 0")
            return _values[0]
          }else{
            console.log("tiene valor")
            return _values[0].toString().concat(".",_values[1].toString().substr(0, 2))
          }
          //return "0"; //.toString().concat(".",
          //return  _values[index] == null ? "0" : parseFloat("0".concat(".",_values[index])) * parseFloat(value.facConvert);
        // }else{
        //   //return _values.length !== 1 ? _values[0] : _values
        //   console.log("value0",_values[0])
        //   //return _values[index] == null  ? "0" : _values[index] 
        //   return "0";
        //   }
      }else{
        return "0";
      }
      return "0";
  }

  return (
    <div>

      <main className={classes.content}>
        <div className={classes.appBarSpacer} />
        <Container maxWidth="lg" className={classes.container}>
          <Grid container spacing={3} justify="center" alignItems="center">

            <Typography component="h5" variant="h6" color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
              Stock
            </Typography>
            <Grid item xs={12} md={12} lg={12} alignItems="right">
              <Paper className={fixedHeightPaper2} alignItems="right">

                <div className={classes.icons_group} alignItems="center">

                  <Tooltip title="Exportar a Excel" arrow>
                    <IconButton aria-label="delete" style={{ color: '#5cb85c', fontSize: 11 }}
                    // onClick={getExcel}
                    >
                      <GridOnIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Exportar a PDF" arrow>
                    <IconButton style={{ color: '#d9534f', fontSize: 15 }}
                    // onClick={getPDF}
                    >
                      <PictureAsPdfIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Imprimir" arrow>
                    <IconButton style={{ color: '#46b8da', fontSize: 15 }} onClick={handlePrint}>
                      <PrintIcon />
                    </IconButton>
                  </Tooltip>



                </div>
              </Paper>
            </Grid>
            {/* Tabla */}

            <TableContainer component={Paper} className={classes.table} >
                      <Table className={classes.table} stickyHeader aria-label="sticky table">
                        <TableHead>
                          {/* <TableRow>
                            <StyledTableCell align="left">Id</StyledTableCell>
                            <StyledTableCell align="left">C&oacute;digo SKU</StyledTableCell>
                            <StyledTableCell align="left">Descripcion Corta</StyledTableCell>
                            <StyledTableCell align="left">Unidad de medida UM</StyledTableCell>
                            <StyledTableCell align="left">Marca</StyledTableCell>
                            <StyledTableCell align="left">Presentaci&oacute;n</StyledTableCell>
                            <StyledTableCell align="left">Segmento</StyledTableCell>
                            <StyledTableCell align="left">Fabricante</StyledTableCell>
                            <StyledTableCell align="center">Cantidad</StyledTableCell>
                            <StyledTableCell align="center">Quitar</StyledTableCell>
                          </TableRow> */}
                          <TableRow>
                              <StyledTableCell>Id </StyledTableCell>
                              <StyledTableCell>Código  SKU </StyledTableCell>
                              <StyledTableCell>Descripción corta </StyledTableCell>
                              <StyledTableCell>Stock Minimo </StyledTableCell>
                              <StyledTableCell>Stock Maximo </StyledTableCell>
                              <StyledTableCell>Stock Actual en Cajas </StyledTableCell>
                              <StyledTableCell>Unidad de medida UM </StyledTableCell>
                              <StyledTableCell>Stock actual en Piezas </StyledTableCell>
                              <StyledTableCell>Subunidad de medida </StyledTableCell>
                        </TableRow>
                        </TableHead>
                        <TableBody>
                          {/* {almacen_stock.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                                                                  .map((row) => ( */}
                          {(rowsPerPage > 0
                            ? almacen_stock.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            : almacen_stock
                          ).map((row) => (
                            <StyledTableRow key={row.id}>
                              <StyledTableCell align="left">{row.idProd}</StyledTableCell>
                              <StyledTableCell component="th" scope="row">
                              {row.codigoSku}
                              </StyledTableCell>
                              <StyledTableCell align="left">{row.desCortaProd}</StyledTableCell>
                              <StyledTableCell align="left"><TextField
                            id="standard-required" defaultValue={row.stockMin}
                            type="number"
                            InputLabelProps={{
                              shrink: true,
                            }}

                          /></StyledTableCell>
                              <StyledTableCell align="left"><TextField
                            id="standard-required" defaultValue={row.stockMax}
                            type="number"
                            InputLabelProps={{
                              shrink: true,
                            }}

                          /></StyledTableCell>
                              <StyledTableCell align="left">{row.stockAct}</StyledTableCell>
                              <StyledTableCell align="left">{row.unidadMedidaDes}</StyledTableCell>
                              <StyledTableCell align="left">{getValueSplit(row.facConvert <= 0 ? row.stockAct : parseFloat(row.stockAct) * parseFloat(row.facConvert) ) }</StyledTableCell>
                              <StyledTableCell align="left">{row.subUnidadMedidaDes}</StyledTableCell>
                             </StyledTableRow>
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
                              count={almacen_stock.length}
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
            <Grid item xs={12} textAlign="center" className={classes.container_table} >
              <Paper textAlign="center" className={classes.paper}>
              {/* <TableContainer component={Paper} className={classes.table} >
                <Table textAlign='center' size="small" >
                  <TableHead className={classes.tableS} >
                    <TableRow>
                      <StyledTableCell>Id </StyledTableCell>
                      <StyledTableCell>Código  SKU </StyledTableCell>
                      <StyledTableCell>Descripción corta </StyledTableCell>
                      <StyledTableCell>Stock Minimo </StyledTableCell>
                      <StyledTableCell>Stock Maximo </StyledTableCell>
                      <StyledTableCell>Stock Actual </StyledTableCell>
                      <StyledTableCell>Unidad de medida UM </StyledTableCell>
                      <StyledTableCell>Factor de conversión </StyledTableCell>
                      <StyledTableCell>Subunidad de medida </StyledTableCell>

                    </TableRow>
                  </TableHead>
                  <TableBody>
                  
                    {(rowsPerPage > 0
                      ? almacen_stock.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                      : almacen_stock
                    ).map((row) => (
                      <TableRow key={row.id}>
                        <TableCell>{row.idProd}</TableCell>
                        <TableCell>{row.codigoSku}</TableCell>
                        <TableCell>{row.desCortaProd}</TableCell>
                        <TableCell>
                          <TextField
                            id="standard-required" defaultValue={row.stockMin}
                            type="number"
                            InputLabelProps={{
                              shrink: true,
                            }}

                          />
                        </TableCell>
                        <TableCell>
                          <TextField
                            id="standard-required" defaultValue={row.stockMax}
                            type="number"
                            InputLabelProps={{
                              shrink: true,
                            }}

                          />
                        </TableCell>
                        <TableCell>{row.stockAct}</TableCell>
                       
                        <TableCell>{row.unidadMedidaDes}</TableCell>
                        <TableCell>{row.facConvert}</TableCell>
                        <TableCell></TableCell>
                      

                      </TableRow>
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
                        count={almacen_stock.length}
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
                </TableContainer> */}
              </Paper>
            </Grid>
          </Grid>


          <div style={{ display: "none" }}>
          </div>

          <div style={{ display: "none" }}><ImpStock ref={componentRef} getValueSplit ={getValueSplit} title={"Stock"} salidas_busqueda={salidas_busqueda}  almacen_stock={almacen_stock} classes={classes} /></div>
        </Container>
      </main>
    </div>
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


export default connect(mapStateToProps, mapDispatchToProps)(Stock)