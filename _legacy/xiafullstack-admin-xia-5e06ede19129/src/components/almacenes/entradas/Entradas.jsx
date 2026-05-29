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
import { fade, makeStyles,withStyles } from '@material-ui/core/styles';
import Tab from '@material-ui/core/Tab';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import Tabs from '@material-ui/core/Tabs';
import Tooltip from '@material-ui/core/Tooltip';
import Typography from '@material-ui/core/Typography';
import AccountBalanceWalletIcon from '@material-ui/icons/AccountBalanceWallet';
import AddCircleOutlineIcon from '@material-ui/icons/AddCircleOutline';
import ArrowDownwardIcon from '@material-ui/icons/ArrowDownward';
import ArrowUpwardIcon from '@material-ui/icons/ArrowUpward';
import DeleteIcon from '@material-ui/icons/Delete';
import EditIcon from '@material-ui/icons/Edit';
import GridOnIcon from '@material-ui/icons/GridOn';
import PictureAsPdfIcon from '@material-ui/icons/PictureAsPdf';
import PrintIcon from '@material-ui/icons/Print';
import SearchIcon from '@material-ui/icons/Search';
import StoreIcon from '@material-ui/icons/Store';
import VisibilityIcon from '@material-ui/icons/Visibility';
import clsx from 'clsx';
import PropTypes from 'prop-types';
import React, { useRef } from 'react';
import { connect } from "react-redux";
import { useHistory } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import { mapDispatchToProps, mapStateToProps } from "../../../actions/Almacenes/Entradas/EntradasAction";
import ImpEntradas from './ImpEntradas';
import MAgregar from "./MAgregar";
import MAgregar2 from "./MAgregar2";
import MDelete from "./MDelete";
import MDetalles from "./MDetalles";
import MEditar from "./MEditar";
import Dialog from '@material-ui/core/Dialog';
import MuiDialogTitle from '@material-ui/core/DialogTitle';
import MuiDialogContent from '@material-ui/core/DialogContent';
import MuiDialogActions from '@material-ui/core/DialogActions';
import Button from '@material-ui/core/Button';
import CloseIcon from '@material-ui/icons/Close';
import CancelIcon from '@material-ui/icons/Cancel';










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
closeButton: {
  position: 'absolute',
  right: theme.spacing(1),
  top: theme.spacing(1),
  color: theme.palette.grey[500],
},

 }));

 const styles2 = (theme) => ({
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
            
const DialogTitle = withStyles(styles2)((props) => {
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

  const Entradas =({isOpenMEntradas,handleChange_entradas,entradas, set_almacen, getPDF, getExcel,_busqueda,entradas_busqueda }) => {
    const history = useHistory();
    //const NHeader = () => {
     const classes = useStyles();
    // const [anchorEl, setAnchorEl] = React.useState(null);
    // const [valBusqueda, setBusqueda ] = React.useState("");
    const [tipo, setTipo] = React.useState(0);
    const [valBusqueda, setBusqueda ] = React.useState("");
    const [showTable, setShowHideTable] = React.useState(true);
    //const []

  const handleOpen = (_tipo) => {
    handleChange_entradas(true);
    setTipo(_tipo);
    console.log(_tipo)
  };

  const handleOpenDelete = (_tipo, values) => {
    handleChange_entradas(true);
    set_almacen(values);
    setTipo(_tipo);
    //console.log(_tipo)
    //console.log(values)
  };

  const handleOpenEditar = (_tipo, values) => {
    handleChange_entradas(true);
    setTipo(_tipo);
    set_almacen(values);
    //console.log(_tipo)
    //console.log(values)
  };

  const handleOpenVer = (_tipo, values) => {
    handleChange_entradas(true);
    setTipo(_tipo);
    set_almacen(values);
    //console.log(_tipo)
    //console.log(values)
  };

  const handleClose = () => {
    handleChange_entradas(false);
    setTipo(0);
  };
    

 

    // const handleClick = (event) => {
    //   setAnchorEl(event.currentTarget);
    // };
  
    // const handleClose = () => {
    //   setAnchorEl(null);
    //   //logout();
    // };
    // const handleLogOut = () => {
    //     setAnchorEl(null);
    //     logout();
    //   };

    //   const ver_cuenta= () => {
    //     //ver_articulo(art_busqueda)
    //     history.push('/cuenta');
    //   }

    //   const {
    //     getRootProps,
    //     getInputLabelProps,
    //     getInputProps,
    //     getListboxProps,
    //     getOptionProps,
    //     groupedOptions,
    //   } = useAutocomplete({
    //     id: 'use-autocomplete-demo',
    //     options: articulos,
    //     getOptionLabel: (option) => option.nombre,
    //   });
      //state = { companyName: '' };
    
     

    //   const handleSubmit = async (event) => {
    //     event.preventDefault();
    //     //const resp = await axios.get(`https://api.github.com/users/${this.state.companyName}`);
    //     //this.props.onSubmit(resp.data);
    //     console.log(event.target.busquedatxt.value)
    //     get_Articulos_by_desc(event.target.busquedatxt.value)
    //     history.push('/busqueda');
    //     //console.log(valBusqueda)
    //     //this.setState({ companyName: '' });
    //   };

      //const handleOnChange = async (value) => {
        //event.preventDefault();
        //const resp = await axios.get(`https://api.github.com/users/${this.state.companyName}`);
        //this.props.onSubmit(resp.data);
        //console.log(event.target.busquedatxt.value)
       // console.log(valBusqueda)
        //this.setState({ companyName: '' });
      //};

   //console.log("asdas"+user);

  //  const handleInicio = () => (event) => {
     
  //   history.push('/');
  // };
  

  // const busqueda = (e) => {
  //   //setBusqueda(e.target.value)
  //   //console.log('Busqueda:'+e.target.value);
  //   //  console.log(valBusqueda)
  //   if (e.key === 'Enter') {
  //     console.log('Busqueda:'+e.target.value);
  //     //console.log(valBusqueda)
  //     _busqueda(e.target.value,entradas);
  //   }
  // }

   const updatevalue = (e) => {
    setBusqueda(e.target.value)
    //if (e.key === 'Enter') {
      //     console.log('Busqueda:'+e.target.value);
      //     //console.log(valBusqueda)
        //    _busqueda(e.target.value,entradas);
        //     //_busqueda(valBusqueda,entradas);
        //  }
  }
  
  const handlebusqueda = () => {
    console.log(valBusqueda)
    _busqueda(valBusqueda,entradas);
  }
  const busqueda = (item) => {
    _busqueda(item,entradas);
  }

  const changeValue = (e) => {
    //setBusqueda(e.target.value)
    if (e.key === 'Enter') {
      //     console.log('Busqueda:'+e.target.value);
      //     //console.log(valBusqueda)
      //     _busqueda(e.target.value,entradas);
            _busqueda(valBusqueda,entradas);
         }
  }
// const [open, setOpen] = React.useState(false);

// const handleOpen = () => {
//   setOpen(true);
// };

// const handleClose = () => {
//   setOpen(false);
// };
const showAddEntradas = (value) =>{
  setShowHideTable(value);
}


const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const toAlmacenes= () => {
    history.push('/almacenes');
  }
  const toSalidas= () => {
    history.push('/salidas');
  }

const fixedHeightPaper = clsx(classes.paper, classes.fixedHeight);
const fixedHeightPaper2 = clsx(classes.papertop, classes.fixedHeight);

      return (
        <div>
            <div className={classes.menu} >
              <AppBar position="static" color="default" >
                <Tabs
                  value={2}
                  variant="scrollable"
                  scrollButtons="on"
                  indicatorColor="primary"
                  textColor="primary"
                  aria-label="scrollable force tabs example"
                  
                >
                  <Tab label="Almacen" icon={<StoreIcon />} {...a11yProps(0)}  style={{ fontSize: 10 }} onClick={toAlmacenes}/>
                  <Tab label="Inventarios" icon={<AccountBalanceWalletIcon />} {...a11yProps(1)} style={{ fontSize: 10 }}/>
                  <Tab label="Entradas" icon={<ArrowDownwardIcon />} {...a11yProps(2)}  style={{ fontSize: 10 }}/>
                  <Tab label="Salidas" icon={<ArrowUpwardIcon />} {...a11yProps(3)} style={{ fontSize: 10 }} onClick={toSalidas}/>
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
                Entradas
              </Typography>
                <Grid >
                <Paper component="form" className={classes.search_content}>
                    {/* <IconButton className={classes.iconButton} aria-label="menu">
                      <MenuIcon />
                    </IconButton> */}
                    <InputBase
                      className={classes.input}
                      placeholder="Buscar Almacen"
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
            <Grid item xs={12} md={4} lg={3}  alignItems="center">
              <Paper className={fixedHeightPaper2} alignItems="center">
              <div className={classes.icons_group} alignItems="center">
              <Tooltip title="Agregar" arrow>
                {/* <IconButton  aria-label="delete"  onClick={()=> handleOpen(1)}> */}
                <IconButton  aria-label="delete"  onClick={()=> showAddEntradas(!showTable)}>
                {/* <IconButton  aria-label="delete" onClick={handleOpen} onClick={()=> open_modal_login()}> */}
                  <AddCircleOutlineIcon />
                </IconButton>
                </Tooltip>
                <Tooltip title="Exportar a Excel" arrow>
                <IconButton aria-label="delete" style={{ color:'#5cb85c',fontSize: 11 }} onClick={getExcel}>
                  <GridOnIcon />
                </IconButton>
                </Tooltip>
                <Tooltip title="Exportar a PDF" arrow>
                <IconButton style={{ color: '#d9534f',fontSize: 15 }}  onClick={getPDF}>
                  <PictureAsPdfIcon />
                </IconButton>
                </Tooltip>
                 <Tooltip title="Imprimir" arrow>
                <IconButton style={{ color: '#46b8da', fontSize: 15 }}  onClick={handlePrint}>
                  <PrintIcon />
                </IconButton>
                </Tooltip> 
                <Dialog 
                // onClose={handleClose} 
                aria-labelledby="customized-dialog-title" open={isOpenMEntradas}>
                  {/* <DialogTitle id="customized-dialog-title" onClose={handleClose}>
                    
                  </DialogTitle> */}
                  <DialogContent dividers>
                      {getModales(tipo)}
                  </DialogContent>
                  {/* <DialogActions>
                    <Button autoFocus onClick={handleClose} color="primary">
                      Save changes
                    </Button>
                  </DialogActions> */}
                </Dialog>
                {/* <Modal
                  aria-labelledby="transition-modal-title"
                  aria-describedby="transition-modal-description"
                  className={classes.modal}
                  open={isOpenMEntradas}
                  //onClose={handleClose}
                  closeAfterTransition
                  BackdropComponent={Backdrop}
                  BackdropProps={{
                    timeout: 500,
                  }}
                >
                  <Fade in={isOpenMEntradas}>
                  {getModales(tipo)}
                  </Fade>
                </Modal> */}
                
              </div>
              </Paper>
            </Grid>
                {/* <MAgregar /> */}

                {showTable ? (
                  <Grid item xs={12} className={classes.container_table}>
                  <Paper className={classes.paper}>
                  {/* <Typography component="h2" variant="h6" " gutterBottom>
                    Entradas
                  </Typography> */}
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                      
                        <TableCell>Id</TableCell>
                        <TableCell>Codigo</TableCell>
                        <TableCell>Descripcion</TableCell>
                        <TableCell>Fecha</TableCell>
                        <TableCell>Almacen</TableCell>
                        <TableCell>Ver</TableCell>
                        <TableCell>Cancelar</TableCell>
                        {/* <TableCell>Eliminar</TableCell> */}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {entradas_busqueda.map((row) => (
                        <TableRow key={row.id}>
                          <TableCell>{row.id}</TableCell>
                          <TableCell>{row.codigo}</TableCell>
                          <TableCell>{row.descripcion}</TableCell>
                          {/* <TableCell><Chip label={row.estatus}  style={{ backgroundColor: '#5cb85c', color:'#fff',fontSize: 11 }}/></TableCell> */}
                          <TableCell>{row.fecha}</TableCell>
                          <TableCell>{row.almacen}</TableCell>
                          <TableCell >
                            <Tooltip title="Ver Detalles" arrow>
                              <IconButton style={{ color: '#f0ad4e', fontSize: 15 }} onClick={()=> handleOpenVer(2, row)}><VisibilityIcon /></IconButton>
                             </Tooltip>
                          </TableCell>
                          {/* <TableCell >
                            <Tooltip title="Editar" arrow>
                              <IconButton style={{ color: '#46b8da', fontSize: 15 }} onClick={()=> handleOpenEditar(3, row)}><EditIcon /></IconButton> 
                            </Tooltip>
                          </TableCell> */}
                          <TableCell >
                              <Tooltip title="Eliminar" arrow>
                                <IconButton style={{ color: '#d9534f',fontSize: 15 }} onClick={()=> handleOpenDelete(4, row)}><CancelIcon /></IconButton>
                              </Tooltip>
                            </TableCell>
    
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  <div className={classes.seeMore}>
                    {/* <Link color="primary" href="#" >
                      See more orders
                    </Link> */}
                  </div>
                  </Paper>
                </Grid>
              
                ) : (
                  <Grid item xs={12}  className={classes.container_table}>
                  <MAgregar2 setShowHideTable={setShowHideTable}/>      </Grid>
                )}
                
                </Grid>
          {/* <AppBar position="fixed" color="primary" className={classes.appBar}>
            <Toolbar>
              <IconButton edge="start" style={{ color: '#fff', fontSize: 15 }} aria-label="open drawer">
                <MenuIcon />
              </IconButton >
              <Fab color="secondary" aria-label="add" className={classes.fabButton}>
                <AddIcon />
              </Fab>
              <div className={classes.grow} />
              <IconButton color="inherit">
                <SearchIcon />
              </IconButton>
              <IconButton edge="end" style={{ color: '#fff', fontSize: 15 }} >
                <MoreIcon />
              </IconButton>
            </Toolbar>
          </AppBar> */}
          {/* <Modal
                            aria-labelledby="transition-modal-title"
                            aria-describedby="transition-modal-description"
                            className={classes.modal}
                            open={open}
                            onClose={handleClose}
                            // onClose={()=>close_modal_login()}
                            closeAfterTransition
                            BackdropComponent={Backdrop}
                            BackdropProps={{
                                timeout: 500,
                            }}
                        > */}
                            {/* <Fade in={open}> */}
                              
                            {/* <AuthContent /> */}
                                {/* <AuthContent closeModal={() => setOpen(false)} isAuth={() => setAuth(true)} /> */}
                            {/* </Fade> */}
                        {/* </Modal> */}
                        <div style={{ display: "none" }}>
                          {/* <ImpEntradas  ref={componentRef} title={"Entradas"} entradas_busqueda={entradas_busqueda} classes={classes}/> */}
                          </div>

        </Container>
    
      
        {/* // <div class="container-fluid">
        //     <div class="row">
        //       <nav class="sidebar sidebar-offcanvas ">
        //         <ul class="nav-lateral">
                
        //           <li class="nav-item li-active">
        //             <a class="nav-link"  >
        //               <i class="mdi mdi-garage menu-icon"></i> 
        //               <span class="menu-title">Entradas</span>
        //             </a>
        //           </li>
                
        //           <li class="nav-item">
        //             <a class="nav-link">
        //               <i class="mdi mdi-tshirt-crew menu-icon"></i>
        //               <span class="menu-title">Productos</span>
                      
        //             </a>
        //           </li>
        //           <li class="nav-item">
        //             <a class="nav-link" >
        //               <i class="mdi mdi-tag-text-outline menu-icon"></i>
        //               <span class="menu-title">Precios</span>
                      
        //             </a>
        //           </li>
        //           <li class="nav-item">
        //             <a class="nav-link"  >
        //               <i class="mdi mdi-format-list-bulleted menu-icon"></i>
        //               <span class="menu-title">Inventarios</span>
                      
        //             </a>
        //           </li>
        //           <li class="nav-item">
        //             <a class="nav-link"  >
        //               <i class="mdi mdi-arrow-right-bold menu-icon"></i>
        //               <span class="menu-title">Entradas</span>
        //             </a>
        //           </li>
        //           <li class="nav-item">
        //             <a class="nav-link"  >
        //               <i class="mdi mdi-arrow-left-bold menu-icon"></i>
        //               <span class="menu-title">Salidas</span>
        //             </a>
        //           </li>
        //         </ul>
        //       </nav>
        //         <div class="col-sm p-3 min-vh-100">
                    
        //             <div class="row row-container row-container-top">
                  
                    
                      
        //               <div class="col-12 grid-margin">
        //                 <div class="card">
        //                   <div class="card-body">
        //                     <div class="row row-top">
        //                       <div class="row">
        //                         <div class="row">
        //                           <div class="col-12"> 
        //                             <div class="m-b-md">
        //                               <h3 class="m-b-none">Entradas</h3>
        //                             </div>
        //                           </div>
        //                       </div>
        //                       <div class="col-12"> 
        //                           <nav aria-label="breadcrumb">
        //                             <ol class="breadcrumb">
        //                               <li class="breadcrumb-item"><a href="#">Almacen</a></li>
        //                               <li class="breadcrumb-item active" aria-current="page">Almacen</li>
        //                             </ol>
        //                           </nav>
        //                       </div>
                                
        //                       </div>
                              
                      
        //                         <div class="row">
        //                           <div class="col-8">
        //                             <form role="form">
                                                          
        //                                                   <div class="form-group input-group">
        //                                                       <span class="input-group-btn">
        //                                                                       <button type="button" class="btn btn-default dropdown-toggle" data-toggle="dropdown">
        //                                                                       Buscar
        //                                                                       <span class="caret"></span>
        //                                                                     </button>
        //                                                                       <ul class="dropdown-menu dropdown-busqueda">
        //                                                                       <li><a >Id</a></li>
        //                                                                       <li><a>Nombre</a></li>
        //                                                                       <li><a >Tipo</a></li>
        //                                                                       <li><a >Area</a></li>
        //                                                                     </ul>
        //                                                                   </span>
        //                                                       
        //                                                       <span class="input-group-btn">
        //                                                           <button class="btn btn-default" type="button"><i class="mdi mdi-table-search menu-icon"></i>
        //                                                           </button>
        //                                                       </span>
        //                                                   </div>
        //                                               </form>
                
        //                           </div>
        //                           <div class="col-4"> 
        //                             <p class="export-buttons" id="export-buttons" >
        //                               <a class="btn btn-sm btn-icon btn-add btn-list"  data-toggle="modal" data-target="#modalCrear"><i class="mdi mdi-plus-box-outline menu-icon" data-toggle="tooltip" title="Agregar"></i></a>
        //                               <a href="#" class="btn btn-sm btn-icon btn-excel btn-list" ><i class="mdi mdi-file-excel menu-icon" data-toggle="tooltip" title="Exportar a Excel"></i></a>
        //                               <a href="#" class="btn btn-sm btn-icon btn-pdf btn-list" ><i class="mdi mdi-file-pdf menu-icon" data-toggle="tooltip" title="Exportar a PDF"></i></a>
        //                               <a href="#" class="btn btn-sm btn-icon btn-imp btn-list" ><i class="mdi mdi-printer menu-icon" data-toggle="tooltip" title="Imprimir"></i></a>
        //                             </p>
        //                           </div>  
        //                         </div>
        //                   </div>
        //                     <div class="row">
        //                       <div class="table-responsive">
        //                           <table width="100%" class="table table-striped m-b-none table-hover">
        //                             <thead>
        //                                 <tr>
        //                                     
        //                                 </tr>
        //                             </thead>
        //                             <tbody>
        //                              
        //                                 <tr class="">
        //                                   <td>1</td>
        //                                   <td>Almacen Cedis</td>
        //                                   <td class="center">Principal</td>
        //                                   <td>Av. Central Sur No. 28.</td>
        //                                   <td class="btn-table"><button type="button" class="btn btn-sm btn-warning ver_salida" id="ver"><i class="mdi mdi-eye"></i></button></td>
        //                                   <td class="btn-table"><button type="button" class="btn btn-sm  btn-info btn-table" id="editar"><i class="mdi mdi-account-edit"></i></button></td>
        //                                   <td class="btn-table">
          <button type="button" class="btn btn-sm btn-danger ver_salida" id="eliminar">
            <i class="mdi mdi-trash-can-outline menu-icon"></i></button></td>
        //                               </tr>
        //                             </tbody>
        //                           </table>
        //                           <div class="pagination-controls">
        
        //                           </div>
                                  
        //                       </div>
        //                     </div>
        //                   </div>
        //                 </div>
        //               </div>
        //             </div>
                    
        //         </div>
        //     </div>
        // </div> */}
          
        </main>
        </div>
  );
}

export default connect(mapStateToProps,mapDispatchToProps)(Entradas)