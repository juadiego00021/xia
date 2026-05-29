import React, { useRef, useEffect } from 'react';

import Backdrop from '@material-ui/core/Backdrop';
import Box from '@material-ui/core/Box';
import Container from '@material-ui/core/Container';
import Divider from '@material-ui/core/Divider';
import Fade from '@material-ui/core/Fade';
import Grid from '@material-ui/core/Grid';
import IconButton from '@material-ui/core/IconButton';
import InputBase from '@material-ui/core/InputBase';
import Link from '@material-ui/core/Link';
import Modal from '@material-ui/core/Modal';
import Paper from '@material-ui/core/Paper';
import { fade, makeStyles } from '@material-ui/core/styles';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import Tooltip from '@material-ui/core/Tooltip';
import Typography from '@material-ui/core/Typography';
import AddCircleOutlineIcon from '@material-ui/icons/AddCircleOutline';
import DeleteIcon from '@material-ui/icons/Delete';
import EditIcon from '@material-ui/icons/Edit';
import GridOnIcon from '@material-ui/icons/GridOn';
import PictureAsPdfIcon from '@material-ui/icons/PictureAsPdf';
import PrintIcon from '@material-ui/icons/Print';
import SearchIcon from '@material-ui/icons/Search';
import VisibilityIcon from '@material-ui/icons/Visibility';
import clsx from 'clsx';
import PropTypes from 'prop-types';
import { connect } from "react-redux";
import { useHistory } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import { mapDispatchToProps, mapStateToProps } from "../../actions/Almacenes/AlmacenesAction";
import StyledBreadcrumbs from "../Genericos/StyledBreadcrumbs";
import Subtitulo from "../Genericos/Subtitulo";
import ImpAlmacenes from './ImpAlmacenes';
import MAgregar from "./MAgregar";
import MDelete from "./MDelete";
import MDetalles from "./MDetalles";
import MEditar from "./MEditar";

//Stilos Tabla
//import Styles from "../../Styles/Style"

import { Button, TextField, withStyles, useTheme } from "@material-ui/core";
import StyledTableCell from './../../Styles/StyledTableCell';


import Dialog from '@material-ui/core/Dialog';
import useMediaQuery from '@material-ui/core/useMediaQuery';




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
  width: '100%',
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
            


  const Almacenes =({isOpenMAlmacenes,handleChange_almacenes,almacenes, set_almacen, getPDF, getExcel,_busqueda,almacenes_busqueda,set_stock, backdrop, set_movimientos, get_almacenes }) => {
    const history = useHistory();
    //const classes = Styles();
    const classes = useStyles();
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
    
   
    const [tipo, setTipo] = React.useState(0);
    const [valBusqueda, setBusqueda ] = React.useState("");
    const [migajas, setMigajas] = React.useState([{"name":"Inicio","linkTo":"/inicio"},{"name":"Gestion de Almacenes","linkTo":"/almacenes"}]);
    

    useEffect(() => {
      get_almacenes();
      
    }, []);

  const handleOpen = (_tipo) => {
    handleChange_almacenes(true);
    setTipo(_tipo);
    console.log(_tipo)
  };

  const handleOpenDelete = (_tipo, values) => {
    handleChange_almacenes(true);
    backdrop(true);
    set_almacen(values);
    setTipo(_tipo);
    //set_almacen(values);
    set_stock(values);
    set_movimientos(values);
    
   };

  const handleOpenEditar = (_tipo, values) => {
    handleChange_almacenes(true);
    setTipo(_tipo);
    set_almacen(values);
  };

  const handleOpenVer = (_tipo, values) => {
    handleChange_almacenes(true);
    setTipo(_tipo);
    set_almacen(values);
  };

  const handleClose = () => {
    handleChange_almacenes(false);
    setTipo(0);
  };
    
  const toEntradas= () => {
    history.push('/entradas');
  }
  const toSalidas= () => {
    history.push('/salidas');
  }
 
  
  const goToAlmacen = (values) => {
    history.push('/gestionalm');
    backdrop(true);
    set_almacen(values);
    set_stock(values);
    set_movimientos(values);
    
  };
  
   

   const updatevalue = (e) => {
     e.preventDefault();

    setBusqueda(e.target.value)
    //console.log(e);
  //   console.log('Busqueda:'+e.target.value);
  //   console.log('Key:'+e.key);
  //  if (e.key === 'Enter') {
  //     _busqueda(valBusqueda,almacenes);
  //    console.log(e.key);
  //   }
    
  }
  
  const handlebusqueda = () => {
    console.log(valBusqueda)
    _busqueda(valBusqueda,almacenes);
  }
  const busqueda = (item) => {
    _busqueda(item,almacenes);
  }

  const changeValue = (e) => {
    
   console.log('Key:'+e.key);
     if (e.key === 'Enter') {
      e.preventDefault();
       _busqueda(valBusqueda,almacenes);
          }
  }

const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });
  


const fixedHeightPaper = clsx(classes.paper, classes.fixedHeight);
const fixedHeightPaper2 = clsx(classes.papertop, classes.fixedHeight);

      return (
        <div>
           <Subtitulo  titulo="Gestion de Almacenes" />
           <StyledBreadcrumbs  items={migajas} />
            
          <main className={classes.content}>
        <div className={classes.appBarSpacer} />
        <Container maxWidth="lg" className={classes.container}>
          <Grid container spacing={3}>
          <Grid item xs={12} md={8} lg={9}>
              <Paper className={fixedHeightPaper}>
              
                <Grid >
                <Paper component="form" className={classes.search_content}>
                   
                    <InputBase
                      className={classes.input}
                      placeholder="Buscar Almacen"
                      onChange={updatevalue}
                      onKeyDown={changeValue}
                   />
                   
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
                <IconButton  aria-label="delete"  onClick={()=> handleOpen(1)}>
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
                
              {/*   <Modal
                  aria-labelledby="transition-modal-title"
                  aria-describedby="transition-modal-description"
                  className={classes.modal}
                  open={isOpenMAlmacenes}
                  onClose={handleClose}
                  closeAfterTransition
                  BackdropComponent={Backdrop}
                  BackdropProps={{
                    timeout: 500,
                  }}
                >
                  <Fade in={isOpenMAlmacenes}> */}
                    <Dialog
                      fullScreen={fullScreen}
                      open={isOpenMAlmacenes}
                      onClose={handleClose}
                      aria-labelledby="responsive-dialog-title"
                    >
                  {getModales(tipo)}
                  </Dialog>
               {/*    </Fade>
                </Modal> */}
                
              </div>
              </Paper>
            </Grid>
            <Grid item xs={12} className={classes.container_table}>
              <Paper className={classes.paper}>
            <Table size="small">
                <TableHead >
                  <TableRow>
                  
                    <StyledTableCell>Id</StyledTableCell>
                    <StyledTableCell>Codigo</StyledTableCell>
                    <StyledTableCell>Descripcion </StyledTableCell>
                    <StyledTableCell>Direccion </StyledTableCell>
                    <StyledTableCell>Tipo Almacen </StyledTableCell>
                    <StyledTableCell>Ver </StyledTableCell>
                    <StyledTableCell>Editar </StyledTableCell>
                    <StyledTableCell>Eliminar</StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {almacenes_busqueda.map((row) => (
                    <TableRow key={row.id_store}>
                      <TableCell>{row.id_store}</TableCell>
                      <TableCell>
                      <Tooltip title="Acciones" arrow>
                        <Link  onClick={()=>goToAlmacen(row)} variant="body2">
                              {row.erp_code}
                          </Link>
                          </Tooltip>
                          </TableCell>
                      <TableCell>{row.description}</TableCell>
                      <TableCell>{row.location}</TableCell>
                      <TableCell>{row.store_kind}</TableCell>
                      <TableCell >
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
                  ))}
                </TableBody>
              </Table>
           
              </Paper>
            </Grid>
          </Grid>
        
                        <div style={{ display: "none" }}><ImpAlmacenes  ref={componentRef} title={"Almacenes"} almacenes_busqueda={almacenes_busqueda} classes={classes}/></div>

        </Container>
    
      </main>
        </div>
  );
}

export default connect(mapStateToProps,mapDispatchToProps)(Almacenes)