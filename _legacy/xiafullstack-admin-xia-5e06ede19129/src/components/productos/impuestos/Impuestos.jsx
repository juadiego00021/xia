import AppBar from '@material-ui/core/AppBar';
import Backdrop from '@material-ui/core/Backdrop';
import Box from '@material-ui/core/Box';
import Container from '@material-ui/core/Container';
import Divider from '@material-ui/core/Divider';
import Fade from '@material-ui/core/Fade';
import Grid from '@material-ui/core/Grid';
import IconButton from '@material-ui/core/IconButton';
import InputBase from '@material-ui/core/InputBase';
import Modal from '@material-ui/core/Modal';
import Paper from '@material-ui/core/Paper';
import { fade, makeStyles, useTheme } from '@material-ui/core/styles';
import Tab from '@material-ui/core/Tab';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableFooter from '@material-ui/core/TableFooter';
import TableHead from '@material-ui/core/TableHead';
import TablePagination from '@material-ui/core/TablePagination';
import TableRow from '@material-ui/core/TableRow';
import Tabs from '@material-ui/core/Tabs';
import Tooltip from '@material-ui/core/Tooltip';
import Typography from '@material-ui/core/Typography';
import AccountTreeIcon from '@material-ui/icons/AccountTree';
import AddCircleOutlineIcon from '@material-ui/icons/AddCircleOutline';
import AttachMoneyIcon from '@material-ui/icons/AttachMoney';
import BuildIcon from '@material-ui/icons/Build';
import CategoryIcon from '@material-ui/icons/Category';
import ClassIcon from '@material-ui/icons/Class';
import DeleteIcon from '@material-ui/icons/Delete';
import EditIcon from '@material-ui/icons/Edit';
import FirstPageIcon from '@material-ui/icons/FirstPage';
import GridOnIcon from '@material-ui/icons/GridOn';
import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';
import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';
import LastPageIcon from '@material-ui/icons/LastPage';
import LocalMallIcon from '@material-ui/icons/LocalMall';
import LocalShippingIcon from '@material-ui/icons/LocalShipping';
import PictureAsPdfIcon from '@material-ui/icons/PictureAsPdf';
import PrintIcon from '@material-ui/icons/Print';
import SearchIcon from '@material-ui/icons/Search';

import VisibilityIcon from '@material-ui/icons/Visibility';
import clsx from 'clsx';
import PropTypes from 'prop-types';
import React, { useRef, useEffect } from 'react';
import { connect } from "react-redux";
import { useHistory } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import { mapDispatchToProps, mapStateToProps } from "../../../actions/Productos/impuestos/ImpuestosAction";
import ImpPrecios from './ImpPrecios';
import MAgregar from "./MAgregar";
import MDelete from "./MDelete";
import MDetalles from "./MDetalles";
import MEditar from "./MEditar";
import StraightenIcon from '@material-ui/icons/Straighten';
import StyledTableCell from '../../../Styles/StyledTableCell';


import MonetizationOnIcon from '@material-ui/icons/MonetizationOn';
import LocalAtmIcon from '@material-ui/icons/LocalAtm';
import MAsignar from './MAsignar';
import PlaylistAddIcon from '@material-ui/icons/PlaylistAdd';




const useStyles = makeStyles((theme) => ({
  seeMore: {
    marginTop: theme.spacing(3),
    marginBottom: theme.spacing(3),
  },
  container: {
    paddingTop: theme.spacing(4),
    paddingBottom: theme.spacing(4),
  },
  container_table: {
    //paddingTop: theme.spacing(4),
    paddingBottom: theme.spacing(4),
  },
  
  paper: {
    padding: theme.spacing(2),
    display: 'flex',
    overflow: 'auto',
    flexDirection: 'column',
  },
  papertop: {
    padding: theme.spacing(2),
    paddingTop: theme.spacing(4),
    display: 'flex',
    overflow: 'auto',
    flexDirection: 'column',
    alignContent: 'center',
    alignItems: 'center'
  },
  fixedHeight: {
    height: 130,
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
 icons_group:{
  '& > *': {
    margin: theme.spacing(1),
  },
},
search:{
  //borderBottomColor: 'red'
},
search_content: {
  marginTop: '10px',
  padding: '2px 4px',
  display: 'flex',
  alignItems: 'center',
  width: 400,
  border: '1px solid #ced4da',
  '&:focus': {
    boxShadow: `${fade(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
    borderColor: theme.palette.primary.main,
  },
},
input: {
  marginLeft: theme.spacing(1),
  flex: 1,
},
// input: {
//   marginLeft: theme.spacing(1),
//   flex: 1,
//   backgroundColor: theme.palette.common.white,
//   //border: '1px solid #ced4da',
//   transition: theme.transitions.create(['border-color', 'box-shadow']),
 
//   '&:focus': {
//     boxShadow: `${fade(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
//     borderColor: theme.palette.primary.main,
//   },
// },
iconButton: {
  padding: 10,
},
divider: {
  height: 28,
  margin: 4,
},
modal: {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  
},

menu: {
  //flexGrow: 1,
  //width: '100%',
  backgroundColor: theme.palette.background.paper,
  
  
},

 }));

 const useStyles1 = makeStyles((theme) => ({
  root: {
    flexShrink: 0,
    marginLeft: theme.spacing(2.5),
  },
}));


;



  const Impuestos =({isOpenImpuesto,handleChange_impuesto,_get_Impuestos, set_impuesto, backdrop,_busqueda,impuestos_busqueda, impuestos, _asignarImpuestoGpo }) => {
    const history = useHistory();
    //const NHeader = () => {
     const classes = useStyles();
    // const [anchorEl, setAnchorEl] = React.useState(null);
    // const [valBusqueda, setBusqueda ] = React.useState("");
    const [tipo, setTipo] = React.useState(0);
    const [valBusqueda, setBusqueda ] = React.useState("");
    //const []
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(5);

    const emptyRows = rowsPerPage - Math.min(rowsPerPage, impuestos_busqueda.length - page * rowsPerPage);

    useEffect(() => {
      backdrop(true);
      _get_Impuestos();
    }, []);

    const handleChangePage = (event, newPage) => {
      setPage(newPage);
    };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleOpen = (_tipo) => {
    handleChange_impuesto(true);
    setTipo(_tipo);
    console.log(_tipo)
  };

  const handleOpenDelete = (_tipo, values) => {
    handleChange_impuesto(true);
    set_impuesto(values);
    setTipo(_tipo);
    //console.log(_tipo)
    //console.log(values)
  };

  const handleOpenEditar = (_tipo, values) => {
    console.log("values ==>", values);
    handleChange_impuesto(true);
    setTipo(_tipo);
    set_impuesto(values);
    //console.log(_tipo)
    //console.log(values)
  };

  const handleOpenVer = (_tipo, values) => {
    handleChange_impuesto(true);
    setTipo(_tipo);
    set_impuesto(values);
    //console.log(_tipo)
    //console.log(values)
  };

  const handleClose = () => {
    handleChange_impuesto(false);
    setTipo(0);
  };
    
   const updatevalue = (e) => {
    setBusqueda(e.target.value)
   
  }
  
  const handlebusqueda = () => {
    console.log(valBusqueda)
    _busqueda(valBusqueda,impuestos);
  }
  const busqueda = (item) => {
    _busqueda(item,impuestos);
  }

  const changeValue = (e) => {
  
    if (e.key === 'Enter') {
     
            _busqueda(valBusqueda,impuestos);
         }
  }

const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });



  const handleOpenAsignar = (_tipo, values) => {
    backdrop(true);
    handleOpen(5);
    _asignarImpuestoGpo(values);
    //busqueda_producto_grupo(values);
    //handleChange_productos(true);
    //setTipo(_tipo);
    //set_producto(values);
    //console.log(_tipo)
    //console.log(values)
  };

  const toFabricante= () => {
    history.push('/fabricante');
  }
  const toMarca= () => {
    //backdrop(true);
    history.push('/marca');
  }
  const toPresentacion= () => {

    history.push('/presentacion');
  }
  const toProvedor= () => {
    history.push('/proveedor');
  }
  const toSegmento= () => {
    history.push('/segmento');
  }
  const toCategoria= () => {
    history.push('/categoria');
  }
  const toProductos= () => {
    //backdrop(true);
    history.push('/productos');
  }
  const toUnidades= () => {
    //backdrop(true);
    history.push('/unidades');
  }

  const toSubUnidades= () => {
    //backdrop(true);
    history.push('/subunidades');
  }

  const toPrecios= () => {
    history.push('/precios');
  }
  const toImpuestos= () => {
    //backdrop(true);
    history.push('/impuestos');
  }

  const toGrupoImpuestos= () => {
    //backdrop(true);
    history.push('/grupoimpuestos');
  }

  

const fixedHeightPaper = clsx(classes.paper, classes.fixedHeight);
const fixedHeightPaper2 = clsx(classes.papertop, classes.fixedHeight);

      return (
        <div>
            <div className={classes.menu} >
              <AppBar position="static" color="default" >
                <Tabs
                  value={8}
                  variant="scrollable"
                  scrollButtons="on"
                  indicatorColor="primary"
                  textColor="primary"
                  aria-label="scrollable force tabs example"
                >
                  <Tab label="Productos" icon={<CategoryIcon />} {...a11yProps(0)}  style={{ fontSize: 10 }} onClick={toProductos}/>
                  
                  {/* <Tab label="Categoria" icon={<AccountTreeIcon />} {...a11yProps(2)}  style={{ fontSize: 10 }} onClick={toCategoria}/> */}
                  <Tab label="Marca" icon={<ClassIcon />} {...a11yProps(1)}  style={{ fontSize: 10 }} onClick={toMarca} />
                  <Tab label="Presentacion" icon={<LocalMallIcon />} {...a11yProps(2)} style={{ fontSize: 10 }} onClick={toPresentacion} />
                  <Tab label="Fabricante" icon={<BuildIcon />} {...a11yProps(3)}  style={{ fontSize: 10 }} onClick={toFabricante}/>
                  <Tab label="Segmento" icon={<CategoryIcon />} {...a11yProps(4)} style={{ fontSize: 10 }}  onClick={toSegmento}/>
                  <Tab label="Unidades" icon={<StraightenIcon />} {...a11yProps(5)}  style={{ fontSize: 10 }} onClick={toUnidades}/>
                  {/* <Tab label="Proveedor" icon={<LocalShippingIcon />} {...a11yProps(3)} style={{ fontSize: 10 }} onClick={toProvedor}/> */}
                  <Tab label="SubUnidades" icon={<StraightenIcon />} {...a11yProps(6)} style={{ fontSize: 10 }} onClick={toSubUnidades}/>
                  <Tab label="Precios" icon={<AttachMoneyIcon />} {...a11yProps(7)} style={{ fontSize: 10 }} onClick={toPrecios}/>
                  <Tab label="Impuestos" icon={<MonetizationOnIcon />} {...a11yProps(8)} style={{ fontSize: 10 }} onClick={toImpuestos}/>
                  <Tab label="Grupo Impuesto" icon={<LocalAtmIcon />} {...a11yProps(9)} style={{ fontSize: 10 }} onClick={toGrupoImpuestos}/>
                  {/* <Tab label="Item Five" icon={<ShoppingBasket />} {...a11yProps(4)} />
                  <Tab label="Item Six" icon={<ThumbDown />} {...a11yProps(5)} />
                  <Tab label="Item Seven" icon={<ThumbUp />} {...a11yProps(6)} /> */}
                </Tabs>
              </AppBar>
            </div>
          <main className={classes.content}>
        <div className={classes.appBarSpacer} />
        <Container maxWidth="lg" className={classes.container}>
          <Grid container spacing={3}>
          <Grid item xs={12} md={8} lg={9}>
              <Paper className={fixedHeightPaper}>
              <Typography component="h4" variant="h5"  color="primary">
                Impuestos
              </Typography>
                <Grid >
                <Paper component="form" className={classes.search_content}>
                    {/* <IconButton className={classes.iconButton} aria-label="menu">
                      <MenuIcon />
                    </IconButton> */}
                    <InputBase
                      className={classes.input}
                      placeholder="Buscar Impuesto"
                      onChange={updatevalue}
                      // onKeyDown={changeValue}
                      // inputProps={{ 'aria-label': 'search google maps' }}
                    />
                    {/* <IconButton type="submit" className={classes.iconButton} aria-label="search">
                      <SearchIcon />
                    </IconButton> */}
                    <Divider className={classes.divider} orientation="vertical" />
                    <IconButton color="primary" className={classes.iconButton} aria-label="directions" onClick={handlebusqueda}>
                    <SearchIcon />
                    </IconButton>
                  </Paper>
                </Grid>
              </Paper>
            </Grid>
            {/* Recent Deposits */}
            <Grid item xs={12} md={4} lg={3}  alignItems="center">
              <Paper className={fixedHeightPaper2} alignItems="center">
              <div className={classes.icons_group} alignItems="center">
              <Tooltip title="Agregar" arrow>
                <IconButton  aria-label="delete"  onClick={()=> handleOpen(1)}>
                {/* <IconButton  aria-label="delete" onClick={handleOpen} onClick={()=> open_modal_login()}> */}
                  <AddCircleOutlineIcon />
                </IconButton>
                </Tooltip>
                {/* <Tooltip title="Asignar Impuesto Grupo" arrow>
                <IconButton  aria-label="delete"  onClick={()=> handleOpen(5)}>
                 <IconButton  aria-label="delete" onClick={handleOpen} onClick={()=> open_modal_login()}> */}
                 {/* <AddCircleOutlineIcon />
                </IconButton>
                </Tooltip> */}
                {/* <Tooltip title="Exportar a Excel" arrow>
                <IconButton aria-label="delete" style={{ color:'#5cb85c',fontSize: 11 }} >
                  <GridOnIcon />
                </IconButton>
                </Tooltip> */}
                <Tooltip title="Exportar a PDF" arrow>
                <IconButton style={{ color: '#d9534f',fontSize: 15 }}  >
                  <PictureAsPdfIcon />
                </IconButton>
                </Tooltip>
                 <Tooltip title="Imprimir" arrow>
                <IconButton style={{ color: '#46b8da', fontSize: 15 }}  onClick={handlePrint}>
                  <PrintIcon />
                </IconButton>
                </Tooltip> 
                
                <Modal
                  aria-labelledby="transition-modal-title"
                  aria-describedby="transition-modal-description"
                  className={classes.modal}
                  open={isOpenImpuesto}
                  //onClose={handleClose}
                  closeAfterTransition
                  BackdropComponent={Backdrop}
                  BackdropProps={{
                    timeout: 500,
                  }}
                >
                  <Fade in={isOpenImpuesto}>
                  {getModales(tipo)}
                  </Fade>
                </Modal>
                
              </div>
              </Paper>
            </Grid>
            <Grid item xs={12} className={classes.container_table}>
              <Paper className={classes.paper}>
              {/* <Typography component="h2" variant="h6" " gutterBottom>
                Almacenes
              </Typography> */}
              <Table size="small">
                <TableHead>
                  <TableRow>
                  
                     <StyledTableCell>idImpuesto </StyledTableCell>
                     <StyledTableCell>claveImpuesto</StyledTableCell>
                     <StyledTableCell>porcentaje </StyledTableCell>
                     <StyledTableCell>tipoImpuesto </StyledTableCell>
                    <StyledTableCell>aplicacion</StyledTableCell>
                    <StyledTableCell>Asignar Grupo Impuestos</StyledTableCell>
                    
                    {/*  <StyledTableCell>% Descuento </StyledTableCell>
                     <StyledTableCell>$ Descuento </StyledTableCell> */}
                    {/*  <StyledTableCell>Fabricante </StyledTableCell>
                     <StyledTableCell>Marca </StyledTableCell>
                     <StyledTableCell>Presentacion </StyledTableCell>
                     <StyledTableCell>Segmento </StyledTableCell> */}
                    {/*  <StyledTableCell>Unidad </StyledTableCell> */}
                     {/* <StyledTableCell>Ver </StyledTableCell> */}
                     <StyledTableCell>Editar </StyledTableCell>
                     <StyledTableCell>Eliminar </StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {/* {productos.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell>{row.id}</TableCell>
                      <TableCell>{row.producCodigo}</TableCell>
                      <TableCell>{row.producDescripcion}</TableCell>
                      <TableCell>{row.producDesccorta}</TableCell> */}
                      {/* <TableCell><Chip label={row.estatus}  style={{ backgroundColor: '#5cb85c', color:'#fff',fontSize: 11 }}/></TableCell> */}
                      {/* <TableCell>{row.LuFabricanteVO.profteDescripcion}</TableCell>
                      <TableCell>{row.LuMarcaVO.promarDescripcion}</TableCell>
                      <TableCell>{row.LuPresentacionVO.propreDescripcion}</TableCell>
                      <TableCell>{row.LuSegmentoVO.prosegDescripcion}</TableCell> */}
                      {/* <TableCell>{row.LuUnidadVO.proundDescripcion}</TableCell> */}
                      {/* <TableCell >
                        <Tooltip title="Ver Detalles" arrow>
                          <IconButton style={{ color: '#f0ad4e', fontSize: 15 }} onClick={()=> handleOpenVer(2, row)}><VisibilityIcon /></IconButton>
                         </Tooltip>
                      </TableCell>
                      <TableCell >
                        <Tooltip title="Editar" arrow>
                          <IconButton style={{ color: '#46b8da', fontSize: 15 }} onClick={()=> handleOpenEditar(3, row)}><EditIcon /></IconButton> 
                        </Tooltip>
                      </TableCell>
                      <TableCell >
                          <Tooltip title="Eliminar" arrow>
                            <IconButton style={{ color: '#d9534f',fontSize: 15 }} onClick={()=> handleOpenDelete(4, row)}><DeleteIcon /></IconButton>
                          </Tooltip>
                        </TableCell>
                  </TableRow>
                  ))} */}
                  {(rowsPerPage > 0
                        ? impuestos_busqueda.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                        : impuestos_busqueda
                      ).map((row) => (
                       <TableRow key={row.idImpuesto}>
                      <TableCell>{row.idImpuesto}</TableCell>
                      <TableCell>{row.claveImpuesto}</TableCell>
                      <TableCell>{row.porcentaje}</TableCell>
                      <TableCell>{row.tipoImpuesto}</TableCell>
                      <TableCell>{row.aplicacion}</TableCell> 
                      <TableCell style={{ textAlign: 'center' }}>
                        <Tooltip title="Asignar Grupo Impuestos" arrow>
                          <IconButton style={{ color: '#FF5733', fontSize: 15 }} onClick={()=> handleOpenAsignar(5, row)}><PlaylistAddIcon /></IconButton> 
                        </Tooltip>
                      </TableCell>
                      {/* <TableCell>{row.porcentajeDescuento}</TableCell>
                      <TableCell>{row.importeDescuento}</TableCell> */}
                      {/* <TableCell><Chip label={row.estatus}  style={{ backgroundColor: '#5cb85c', color:'#fff',fontSize: 11 }}/></TableCell> */}
                      {/* <TableCell>{row.LuFabricanteVO.profteDescripcion}</TableCell>
                      <TableCell>{row.LuMarcaVO.promarDescripcion}</TableCell>
                      <TableCell>{row.LuPresentacionVO.propreDescripcion}</TableCell>
                      <TableCell>{row.LuSegmentoVO.prosegDescripcion}</TableCell> */}
                      {/* <TableCell>{row.LuUnidadVO.proundDescripcion}</TableCell> */}
                       {/* <TableCell >
                        <Tooltip title="Ver Detalles" arrow>
                          <IconButton style={{ color: '#f0ad4e', fontSize: 15 }} 
                          //onClick={()=> 
                            //handleOpenVer(2, row)}
                            ><VisibilityIcon /></IconButton>
                         </Tooltip>
                      </TableCell> */}
                      <TableCell >
                        <Tooltip title="Editar" arrow>
                          <IconButton style={{ color: '#46b8da', fontSize: 15 }} 
                          onClick={()=> handleOpenEditar(3, row)}
                          ><EditIcon /></IconButton> 
                        </Tooltip>
                      </TableCell>
                      <TableCell >
                          <Tooltip title="Eliminar" arrow>
                            <IconButton style={{ color: '#959291',fontSize: 15 }} 
                            
                            // #d9534f onClick={()=> handleOpenDelete(4, row)}
                            disabled><DeleteIcon /></IconButton>
                          </Tooltip>
                        </TableCell>
                  </TableRow>
                        
                      ))}

                      {emptyRows > 0 && (
                        <TableRow style={{ height: 53 * emptyRows }}>
                          <TableCell colSpan={6} />
                        </TableRow>
                      )}
                      {/* <TableRow key={row.name}>
                          <TableCell component="th" scope="row">
                            {row.name}
                          </TableCell>
                          <TableCell style={{ width: 160 }} align="right">
                            {row.calories}
                          </TableCell>
                          <TableCell style={{ width: 160 }} align="right">
                            {row.fat}
                          </TableCell>
                        </TableRow> */}
                </TableBody>
                <TableFooter>
                <TableRow>
                  <TablePagination
                    rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
                    colSpan={11}
                    count={impuestos_busqueda.length}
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
              <div className={classes.seeMore}>
                {/* <Link color="primary" href="#" >
                  See more orders
                </Link> */}
              </div>
              </Paper>
            </Grid>
          </Grid>
        
                        <div style={{ display: "none" }}><ImpPrecios  ref={componentRef} title={"Impuestos"} impuestos_busqueda={impuestos_busqueda} classes={classes}/></div> 

        </Container>
         </main>
        </div>
  );
}

export default connect(mapStateToProps,mapDispatchToProps)(Impuestos)



function getModales(step) {
  switch (step) {
    case 0:
      return <div />;
    case 1:
      return <MAgregar />;
    case 2:
        return <MDetalles />;
    case 3:
      return <MEditar />;
    case 4:
      return <MDelete />;
    case 5:
      return <MAsignar />;
    default:
      throw new Error('Sin Vista');
  }
}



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