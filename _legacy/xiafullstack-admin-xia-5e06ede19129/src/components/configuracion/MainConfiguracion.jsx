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
import SettingsIcon from '@material-ui/icons/Settings';
import PictureAsPdfIcon from '@material-ui/icons/PictureAsPdf';
import PrintIcon from '@material-ui/icons/Print';
import SearchIcon from '@material-ui/icons/Search';
import VisibilityIcon from '@material-ui/icons/Visibility';
import AddPhotoAlternateIcon from '@material-ui/icons/AddPhotoAlternate';
import clsx from 'clsx';
import PropTypes from 'prop-types';
import React, { useRef } from 'react';
import { connect } from "react-redux";
import { useHistory } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import { mapDispatchToProps, mapStateToProps } from "../../actions/Configuracion/ConfiguracionAction";


import { DropzoneDialog } from 'material-ui-dropzone';
import PhotoLibraryIcon from '@material-ui/icons/PhotoLibrary';
import GroupIcon from '@material-ui/icons/Group';
import StyledTableCell from '../../Styles/StyledTableCell';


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



  const MainConfiguracion =({isOpenMProductos,handleChange_productos, set_producto, backdrop,_busqueda,productos_busqueda, productos, producto_selected, guardar_img, isOpenMPIMages,setOpenMImagenes, getImagenesbyID,isOpenMImagenes,productos_catalogos, consultausuarios }) => {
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

    const emptyRows = rowsPerPage - Math.min(rowsPerPage, productos_busqueda.length - page * rowsPerPage);

    const handleChangePage = (event, newPage) => {
      setPage(newPage);
    };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleOpen = (_tipo) => {
    handleChange_productos(true);
    setTipo(_tipo);
    console.log(_tipo)
  };

  const handleOpenDelete = (_tipo, values) => {
    handleChange_productos(true);
    set_producto(values);
    setTipo(_tipo);
    //console.log(_tipo)
    //console.log(values)
  };

  const handleOpenEditar = (_tipo, values) => {
    handleChange_productos(true);
    setTipo(_tipo);
    set_producto(values);
    //console.log(_tipo)
    //console.log(values)
  };

  const handleOpenVer = (_tipo, values) => {
    handleChange_productos(true);
    setTipo(_tipo);
    set_producto(values);
  };

  const handleClose = () => {
    handleChange_productos(false);
    setTipo(0);
  };
    

 

    

   const updatevalue = (e) => {
    setBusqueda(e.target.value)
   
  }
  
  const handlebusqueda = () => {
    console.log(valBusqueda)
    //_busqueda(valBusqueda,productos);
  }
  const busqueda = (item) => {
    _busqueda(item,productos);
  }

  const changeValue = (e) => {
  
    if (e.key === 'Enter') {
     
            _busqueda(valBusqueda,productos);
         }
  }

const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });



  const toPrecios= () => {
    history.push('/precios');
  }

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

  const toUnidades= () => {
    //backdrop(true);
    history.push('/unidades');
  }

  const toSubUnidades= () => {
    //backdrop(true);
    history.push('/subunidades');
  }

  const handleOpenModalImg = (values) => {
     set_producto(values);
    setOpenMImagenes(true);
  };
  
  const handleVerImagenes = (values) => {
    //handleChange_productos(true);
    //console.log("jasjsjas")
    backdrop(true);
    set_producto(values);
    getImagenesbyID(values);
    //handleOpenVer(5,values)
    
    //setOpenMImagenes(true);
    //setTipo(_tipo);
    //console.log(_tipo)
    //console.log(values)
  };

  const guardarIMG = (files) =>{
    console.log('Files:', files);
    console.log('producto seleccionado:', producto_selected);
    guardar_img(files,producto_selected);
    setOpenMImagenes(false);
  }


  const usuarios= () => {
    backdrop(true);
    consultausuarios();
    history.push('/usuarios');
    //backdrop(false);
  }
const fixedHeightPaper = clsx(classes.paper, classes.fixedHeight);
const fixedHeightPaper2 = clsx(classes.papertop, classes.fixedHeight);

      return (
        <div>
            <div className={classes.menu} >
              <AppBar position="static" color="default" >
                <Tabs
                  value={0}
                  variant="scrollable"
                  scrollButtons="on"
                  indicatorColor="primary"
                  textColor="primary"
                  aria-label="scrollable force tabs example"
                >
                  <Tab label="Configuración" icon={<SettingsIcon />} {...a11yProps(0)}  style={{ fontSize: 10 }} />
                  {/* <Tab label="Precios" icon={<AttachMoneyIcon />} {...a11yProps(1)} style={{ fontSize: 10 }} onClick={toPrecios}/>
                  <Tab label="Categoria" icon={<AccountTreeIcon />} {...a11yProps(2)}  style={{ fontSize: 10 }} onClick={toCategoria}/> */}
                  <Tab label="Usuarios" icon={<GroupIcon />} {...a11yProps(1)}  style={{ fontSize: 10 }} onClick={usuarios} />
                  {/* <Tab label="Presentacion" icon={<LocalMallIcon />} {...a11yProps(2)} style={{ fontSize: 10 }} onClick={toPresentacion} />
                  <Tab label="Fabricante" icon={<BuildIcon />} {...a11yProps(3)}  style={{ fontSize: 10 }} onClick={toFabricante}/>
                  <Tab label="Segmento" icon={<CategoryIcon />} {...a11yProps(4)} style={{ fontSize: 10 }}  onClick={toSegmento}/>
                  <Tab label="Unidades" icon={<StraightenIcon />} {...a11yProps(5)}  style={{ fontSize: 10 }} onClick={toUnidades}/>
                  <Tab label="SubUnidades" icon={<StraightenIcon />} {...a11yProps(6)} style={{ fontSize: 10 }} onClick={toSubUnidades}/>
                  <Tab label="Precios" icon={<AttachMoneyIcon />} {...a11yProps(7)} style={{ fontSize: 10 }} onClick={toPrecios}/> */}
                  
                  {/* <Tab label="Proveedor" icon={<LocalShippingIcon />} {...a11yProps(3)} style={{ fontSize: 10 }} onClick={toProvedor}/> */}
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
         
            <Grid item xs={12} className={classes.container_table}>
              <Paper className={classes.paper}>
              <Typography component="h4" variant="h5"  color="primary">
                Configuración
              </Typography>
              
              <div className={classes.seeMore}>
                {/* <Link color="primary" href="#" >
                  See more orders
                </Link> */}
              </div>
              </Paper>
            </Grid>
          </Grid>
        


        </Container>
         </main>
        </div>
  );
}

export default connect(mapStateToProps,mapDispatchToProps)(MainConfiguracion)



// function getModales(step) {
//   switch (step) {
//     case 0:
//       return <div />;
//     case 1:
//       return <MAgregar />;
//     case 2:
//         return <MDetalles />;
//     case 3:
//       return <MEditar />;
//     case 4:
//       return <MDelete />;
//     default:
//       throw new Error('Sin Vista');
//   }
// }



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