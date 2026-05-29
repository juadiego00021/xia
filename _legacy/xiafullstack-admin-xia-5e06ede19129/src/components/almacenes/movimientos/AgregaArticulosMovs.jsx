import React, {useEffect, useState} from "react";
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../../actions/Almacenes/CargasAction";
//import React from 'react';
//import { connect } from "react-redux";
//import { mapDispatchToProps, mapStateToProps } from "../../actions/main/MainProductsAction";
import PropTypes from 'prop-types';
import { makeStyles } from '@material-ui/core/styles';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import Divider from '@material-ui/core/Divider';
import clsx from 'clsx';
//import Markdown from './Markdown';
import Orden from '../cargas/Orden';
import Paper from '@material-ui/core/Paper';
import Button from '@material-ui/core/Button';
// import IconButton from '@material-ui/core/IconButton';
import DeleteIcon from '@material-ui/icons/Delete';
import Tooltip from '@material-ui/core/Tooltip';
import IconButton from '@material-ui/core/IconButton';
import PersonAddIcon from '@material-ui/icons/PersonAdd';
import Autocomplete from '@material-ui/lab/Autocomplete';
import { withStyles } from '@material-ui/core/styles';
import { fade,  useTheme } from '@material-ui/core/styles';
//import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import MuiDialogTitle from '@material-ui/core/DialogTitle';
import MuiDialogContent from '@material-ui/core/DialogContent';
import MuiDialogActions from '@material-ui/core/DialogActions';
//import IconButton from '@material-ui/core/IconButton';
import CloseIcon from '@material-ui/icons/Close';
import ViewColumnIcon from '@material-ui/icons/ViewColumn';
import { Form, Formik } from 'formik';
import ButtonGroup from '@material-ui/core/ButtonGroup';
import ArrowDropDownIcon from '@material-ui/icons/ArrowDropDown';
import ClickAwayListener from '@material-ui/core/ClickAwayListener';
import Grow from '@material-ui/core/Grow';
import SearchIcon from '@material-ui/icons/Search';
import Popper from '@material-ui/core/Popper';
import MenuItem from '@material-ui/core/MenuItem';
import MenuList from '@material-ui/core/MenuList';
import InputBase from '@material-ui/core/InputBase';
//import Typography from '@material-ui/core/Typography';
import { TextField } from "@material-ui/core";
//import { beep, clearSound } from "./../../Utils/Utils";
//import {filtracionPorID, filterContain} from './../../Utils/Utils';
//import useSound from 'use-sound';

//import beepSfx from '../../sound/beep-29.mp3';
//import { options_busqueda_producto } from './../../data';

import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TablePagination from '@material-ui/core/TablePagination';
import TableRow from '@material-ui/core/TableRow';

import CheckIcon from '@material-ui/icons/Check';

import FormControl from '@material-ui/core/FormControl';
import Select from '@material-ui/core/Select';
import NativeSelect from '@material-ui/core/NativeSelect';
//import { options_busqueda_producto } from './../../data';
import Card from '@material-ui/core/Card';
import InputLabel from '@material-ui/core/InputLabel';
import { _today2, _today } from "../../../Utils/Fecha";
import { validaAlpha, validaNumeros, validaFloats, valida2Decimales } from "../../../Utils/Validator";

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
    height: 400,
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
formControl: {
  margin: theme.spacing(0,0,0,0),
  minWidth: 360,
},
formControl2: {
  margin: theme.spacing(0,0,0,0),
  minWidth: 120,
},
}));


const styles = (theme) => ({
    root: {
      padding: '2px 4px',
    display: 'flex',
    alignItems: 'center',
    width: 400,
    },
    closeButton: {
      position: 'absolute',
      right: theme.spacing(1),
      top: theme.spacing(1),
      color: theme.palette.grey[500],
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
    //display: 'flex',
    //alignItems: 'center',
    //width: 400,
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
  container: {
    maxHeight: 440,
  },
  });
  

  const BootstrapInput = withStyles((theme) => ({
    root: {
      'label + &': {
        marginTop: theme.spacing(3),
      },
    },
    input: {
      borderRadius: 4,
      position: 'relative',
      backgroundColor: theme.palette.background.paper,
      border: '1px solid #ced4da',
      fontSize: 16,
      padding: '10px 26px 10px 12px',
      transition: theme.transitions.create(['border-color', 'box-shadow']),
      // Use the system font instead of the default Roboto font.
      fontFamily: [
        '-apple-system',
        'BlinkMacSystemFont',
        '"Segoe UI"',
        'Roboto',
        '"Helvetica Neue"',
        'Arial',
        'sans-serif',
        '"Apple Color Emoji"',
        '"Segoe UI Emoji"',
        '"Segoe UI Symbol"',
      ].join(','),
      '&:focus': {
        borderRadius: 4,
        borderColor: '#80bdff',
        boxShadow: '0 0 0 0.2rem rgba(0,123,255,.25)',
      },
    },
  }))(InputBase);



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





const AgregaArticulosMovs = ({ handleChange_entradas, register, productos, productos_catalogos, 
  unidades, setShowHideTable, almacenes, user, almacen_selected, alertaTabla, backdrop, alert, get_productos,
   set_producto_vacia,  get_datos_prod, segmentos, marcas, presentacion,  fabricantes,subunidades,
    productos_busqueda, articuloscargaList, isOpenModalArtCargas, articulosEncontradosList, _busqueda, getData, _setModal,
     _vaciaTablaOptions, add_cart_subunidades, resetTableSeleecionados }) => {
    const classes = useStyles();
    const options_busqueda =  ['Codigo Barras','Descripcion', 'Codigo Sku'];//options_busqueda_producto;
    //export const options_busqueda_producto = 
    // const { posts, title } = props;
    const fixedHeightPaper = clsx(classes.paper, classes.fixedHeight);
    const [open, setOpen] = React.useState(false);
    const [aValues, setAValues] = React.useState([]);
    const [rows, setRows] = React.useState([]);

    //const [tipo, setTipo] = React.useState('');
    const [tableArticulos, setTableArt] = React.useState([]);
    const [itemArticulo, setItemArticulo] = React.useState('');
    const [cantidad, setCantidad] = React.useState('');
    const [cantidad2, setCantidad2] = React.useState('');
    const [almOrigen, setalmOrigen] = React.useState([]);
    const [almDestino, setalmDestino] = React.useState([]);
    const [tipoCarga, setTipoCarga] = React.useState(false);
    const [selectedRows, setSelection2] = React.useState([]);
    const [activeStep, setActiveStep] = React.useState(0);
    const [options, setOptions] = useState([]);

    const handleNext = () => {
      setActiveStep(activeStep + 1);
    };
  
    const handleBack = () => {
      setActiveStep(activeStep - 1);
      setFocus();
      setBusqueda("");
      setSelectedIndex(0);
    };



    //const [play] = useSound(beepSfx);
    /** menu **/
    const inputRef = React.useRef();
    useEffect(() => {
      setFocus();
      resetTableSeleecionados();      
    }, []);
  /** tabla **/
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(10);
  
    const handleChangePage = (event, newPage) => {
      setPage(newPage);
    };
  
    const handleChangeRowsPerPage = (event) => {
      setRowsPerPage(+event.target.value);
      setPage(0);
    };
    //const [openModal, setOpenModal] = React.useState(false);
  
    // const handleClickOpenModal = () => {
    //   setOpenModal(true);
    // };
    // const handleCloseModal = () => {
    //   setOpenModal(false);
    // };
  
    const handleModal  = () => {
         _setModal(!isOpenModalArtCargas);
         //setSelectedIndex(0);
         //selectArticuloLector("");
    };
  
  
    const setFocus = () => {
      inputRef.current.focus();
    }
  
    
    
    const seleccionaItem = (rowSelect) =>{ 
      //const selectArticulo = ( value ) =>{
      //alert("busca"+valBusqueda);
    console.log("rowSelect",rowSelect);
    console.log("selected index", options_busqueda[selectedIndex]);
    console.log("selected index:", selectedIndex);
      
      backdrop(true);
      
      console.log("articuloscargaList", articuloscargaList);
      add_cart_subunidades( rowSelect,articuloscargaList);
      setFocus();
      setBusqueda("");
      setSelectedIndex(0);
//      var row = filtracionPorID(articulos_seleccionados,'idProd',rowSelect.idProd);
  //      console.log("row seleccionada ==>", row);
    //    add_cart_subunidades(rowSelect,articulos_seleccionados, row);
      //_busqueda(valBusqueda, selectedIndex, user, articulos_seleccionados);
      /* var articulo = filtracionPorID(articulos,'idProd',value);
      console.log("articulo encontrado ==>", articulo);
      if(articulo.length == 1){
        console.log("===>articulo si encontrado");
        var row = filtracionPorID(articulos_seleccionados,'idProd',articulo[0].idProd);
        console.log("row seleccionada ==>", row);
        add_cart_subunidades(articulo,articulos_seleccionados, row);
        _busqueda(valBusqueda, selectedIndex, user);
        //backdrop(false);
      }else{
        backdrop(false);
        console.log("===>articulo no encontrado");
        alertas('Articulo no encontrado.','error')
      } */
      //console.log("articulo", articulo);
      //add_cart(articulo,articulos_seleccionados);
//      _setModal(false);
  //    play();
   //   setAValues([]); 
      //play();
    //  setBusqueda("");
    //  setFocus();
    }
    const selectArticulo = (  ) =>{ 
      //const selectArticulo = ( value ) =>{
      //alert("busca"+valBusqueda);
    //console.log(valBusqueda)
    //console.log("selected index", options_busqueda[selectedIndex]);
    //console.log("selected index:", selectedIndex);
      
  //    backdrop(true);
//      _busqueda(valBusqueda, selectedTxt, user, articulos_seleccionados);
      //_busqueda(valBusqueda, selectedIndex, user, articulos_seleccionados);
      /* var articulo = filtracionPorID(articulos,'idProd',value);
      console.log("articulo encontrado ==>", articulo);
      if(articulo.length == 1){
        console.log("===>articulo si encontrado");
        var row = filtracionPorID(articulos_seleccionados,'idProd',articulo[0].idProd);
        console.log("row seleccionada ==>", row);
        add_cart_subunidades(articulo,articulos_seleccionados, row);
        _busqueda(valBusqueda, selectedIndex, user);
        //backdrop(false);
      }else{
        backdrop(false);
        console.log("===>articulo no encontrado");
        alertas('Articulo no encontrado.','error')
      } */
      //console.log("articulo", articulo);
      //add_cart(articulo,articulos_seleccionados);
//      play();
 //     setAValues([]); 
      //play();
  //    setBusqueda("");
   //   setFocus();
    }
  
    const selectArticuloLector = ( value ) =>{
      console.log("selected index", options_busqueda[selectedIndex]);
    console.log("selected index:", selectedIndex);
      
      backdrop(true);
//      _busqueda(valBusqueda, selectedTxt, user, articulos_seleccionados);
  //    setBusqueda("");
   //  setFocus();
      //_busqueda(valBusqueda, selectedIndex, user, articulos_seleccionados);
     /*  console.log("value lector ==>", value);
      backdrop(true);
      var articulo = filtracionPorID(articulos,'producCodbarras',value);
      console.log("articulo encontrado ==>", articulo);
      if(articulo.length == 1){
        console.log("===>articulo si encontrado");
        var row = filtracionPorID(articulos_seleccionados,'idProd',articulo[0].idProd);
        console.log("row seleccionada ==>", row);
        add_cart_subunidades(articulo,articulos_seleccionados, row);
        //backdrop(false);
      }else{
        backdrop(false);
        console.log("===>articulo no encontrado");
        alertas('Articulo no encontrado.','error')
      }
      //add_cart(articulo,articulos_seleccionados);
      //play();
      play();
      setAValues([]); */
  
      // forma anterior 
     // setAValues(value);
    /*   backdrop(true);
      var articulo = filtracionPorID(articulos,'producCodbarras',value);
      console.log("articulo encontrado ==>", articulo);
      if(articulo.length == 1){
        console.log("===>articulo si encontrado");
        add_cart(articulo,articulos_seleccionados);
        //backdrop(false);
      }else{
        backdrop(false);
        console.log("===>articulo no encontrado");
        alertas('Articulo no encontrado.','error')
      }
      //add_cart(articulo,articulos_seleccionados);
      //play();
  
      setAValues([]); */
    }
    const changeValueSubCantidad = async(event, row) =>{
      console.log("Event sub cantidad==>",event.target.value);
      console.log("row===>",row);
      
        
      
//      await updateValueSubUnidad(event.target.value, row, articulos_seleccionados )
  
     
      
      //await   updateTotales(articulos_seleccionados)
     
      //setCantidad(event.target.value);
    }
   /** busqueda **/
   const [openMenu, setOpenMenu] = React.useState(false);
   const anchorRef = React.useRef(null);
   const [selectedIndex, setSelectedIndex] = React.useState(0);
   const [selectedTxt, setSelectedTxt] = React.useState(options_busqueda[0]);
  // const [valBusqueda, setBusqueda ] = React.useState("");
  const [tipo, setTipo] = React.useState(0);
  const [valBusqueda, setBusqueda ] = React.useState("");
  
  
   const handleClickMenu = () => {
     console.info(`You clicked ${options_busqueda[selectedIndex]}`);
   };
  
   const handleMenuItemClickMenu = (event) => {
    console.log("setSelectedIndex", event.target.value);
  
    setSelectedTxt(options_busqueda[event.target.value]);
    setSelectedIndex(event.target.value);
     //setOpenMenu(false);
     setBusqueda("");
     //selectArticuloLector("");
     setFocus();
   };
  
  //  const handleMenuItemClickMenu = (event, index) => {
  //   console.log("setSelectedIndex", index);
  //    setSelectedIndex(index);
  //    //setOpenMenu(false);
  //    setFocus();
  //  };
  
   const handleToggleMenu = () => {
     setOpenMenu((prevOpen) => !prevOpen);
     setFocus();
   };
  
   const handleCloseMenu = (event) => {
     if (anchorRef.current && anchorRef.current.contains(event.target)) {
       return;
     }
  
     setOpenMenu(false);
   };
   const handlebusqueda = () => {
    alert("busca"+valBusqueda);
    //console.log(valBusqueda)
    console.log("selected index", options_busqueda[selectedIndex]);
    console.log("selected index:", selectedIndex);
    
    // backdrop(true);
    //_busqueda(valBusqueda, selectedIndex);
  }
  const busqueda = (item) => {
    //alert("busca");
    _busqueda(item,productos);
  }
  
  const changeValue = (e) => {
    console.log(e.key);
    if (e.key === 'Enter') {
              console.log("enter");
              e.preventDefault();
              //backdrop(true);
              //selectArticuloLector("");
              //_busqueda(valBusqueda,productos);
              console.log("getData(e.target.value);",e.target.value);
              console.log("selectedIndex",selectedIndex);
              getData(e.target.value, selectedIndex, articuloscargaList);
              setSelectedIndex(0);
              selectArticuloLector("");
              setBusqueda("");
         }
  }





  const updatevalue = (e) => {
    setBusqueda(e.target.value)
   
  }

  const save = (values) => {
    console.log("entra a save carga");
    //console.log("table", tableArticulos);
    backdrop(true);
    register(values, articuloscargaList, user, almacen_selected);
    setTableArt([])
    setSelection2([]);
    setCantidad('');
    setCantidad2('');
    setOptions([]);
    handleBack();
    //alertaTabla();
    resetTableSeleecionados();
    setFocus();
    setBusqueda("");
    setSelectedIndex(0);
              
              
         
  }

 


  return (
    <Grid item xs={12} md={12}>
   {/* paso 1 */}
    <Grid item xs={12}>
    <Paper className={classes.paper} style={{display: activeStep == 0 ? 'block' : 'none'}}>
            <Grid container spacing={2} >
             <Grid item xs={12} sm={2} ref={anchorRef} >
            <FormControl className={classes.margin}>
            {/* <InputLabel htmlFor="select-tipo"></InputLabel> */}
            <NativeSelect
              id="select-criteria"
              // value={age}
              // onChange={handleChange}
               onChange={(event) => handleMenuItemClickMenu(event)}
              input={<BootstrapInput />}
            >
               {options_busqueda.map((option, index) => (
                <option value={index}
                //selected={index === selectedIndex}
                //onClick={(event) => handleMenuItemClickMenu(event, index)}
                //onChange={(event) => console.log(event.target.value)}
                >
                  {option}
                </option>
                                
                              ))}
            
            </NativeSelect>
          </FormControl>
              
              </Grid>
                  <Grid item xs={12} sm={6}  >

                  <Grid >
                  <Grid item xs={12}>
                    <TextField
                      id="busqueda"
                      className={classes.textField}
                      fullWidth
                      value={valBusqueda}
                      //placeholder={'Busqueda por '+options_busqueda[selectedIndex]}
                      placeholder={'Busqueda por '+ selectedTxt}
                      onChange={updatevalue}
                      //onChange={(e) => filterData(e.target.value)} 
                      //onKeyDown={changeValue}
                      autoComplete='off'
                      inputRef={inputRef}
                      onKeyPress={changeValue}
                    />
      </Grid>

                  <Dialog onClose={handleModal} aria-labelledby="customized-dialog-title" open={isOpenModalArtCargas}> 
                  {/* open={openModal}>  //isOpenModalArtCargas,
           //articulosEncontradosList*/}
                      <DialogTitle id="customized-dialog-title" onClose={handleModal}>
                        Seleccione un Articulo
                      </DialogTitle>
                      <DialogContent dividers>
                      <Paper className={classes.root}>
                        <TableContainer className={classes.container}>
                          <Table stickyHeader aria-label="sticky table">
                            <TableHead>
                              <TableRow>
                                
                                  <TableCell
                                    
                                    align={'Left'}
                                    style={{ minWidth: '40px' }}
                                  >
                                    Codigo SKu
                                  </TableCell>
                                  <TableCell
                                    
                                    align={'Left'}
                                    style={{ minWidth: '40px' }}
                                  >
                                    Descripcion
                                  </TableCell>
                                  <TableCell
                                    
                                    align={'Left'}
                                    style={{ minWidth: '40px' }}
                                  >
                                    Seleccionar
                                  </TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {articulosEncontradosList.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, i) => {
                               /* articulosEncontrados.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, i) => { */
                               return (
                                  <TableRow  role="checkbox"  key={i}>
                                    <TableCell  align={'Left'}>
                                          {row.producCodigo}
                                        </TableCell>
                                        <TableCell  align={'Left'}>
                                          {row.producDesccorta}
                                        </TableCell>
                                        <TableCell  align={'Left'}>
                                        <IconButton color="primary" aria-label="upload picture" component="span"
                                        onClick={() => seleccionaItem(row)}>
                                          <CheckIcon />
                                        </IconButton>
                                        </TableCell>
                                    {/* {columns.map((column) => {
                                      const value = row[column.id];
                                      return (
                                        <TableCell key={column.id} align={column.align}>
                                          {column.format && typeof value === 'number' ? column.format(value) : value}
                                        </TableCell>
                                      );
                                    })} */}
                                  </TableRow>
                                );
                              })}
                            </TableBody>
                          </Table>
                        </TableContainer>
                        <TablePagination
                          rowsPerPageOptions={[10, 25, 100]}
                          component="div"
                          count={articulosEncontradosList.length}
                          rowsPerPage={rowsPerPage}
                          page={page}
                          onPageChange={handleChangePage}
                          onRowsPerPageChange={handleChangeRowsPerPage}
                        />
                      </Paper>
                      </DialogContent>
                      <DialogActions>
                        <Button autoFocus onClick={handleModal} color="primary">
                          Aceptar
                        </Button>
                      </DialogActions>
                    </Dialog>
         
     
    </Grid>
                
                    </Grid>
                    <Grid item xs={12} sm={2}  >
                    <div className={classes.root}>
                    <ButtonGroup size="small" aria-label="small outlined button group" >
                    
                  <IconButton color="primary" className={classes.iconButton} aria-label="directions" onClick={selectArticulo}>
                    <SearchIcon />
                  </IconButton>
                  
                 
                      <IconButton aria-label="btnfocus"  id="btnfocus" color="secondary" className={classes.iconButton} onClick={setFocus} >
                            <ViewColumnIcon fontSize="small" />
                          </IconButton> 
                    </ButtonGroup>
                    </div>
                           {/* <IconButton aria-label="btnfocus"  id="btnfocus" color="secondary" className={classes.margin} onClick={setFocus} style={{marginTop:'10px'}}>
                            <ViewColumnIcon fontSize="small" />
                          </IconButton> */}
                    </Grid>
                    <Grid item xs={12} sm={2}  >
                    <div className={classes.root}>
                    <ButtonGroup size="small" aria-label="small outlined button group" >
                    
                          <Button variant="contained" fullWidth color="primary" style={{color: '#fff'}} onClick={()=>{handleNext();}}>
                            Siguiente
                          </Button>
                    </ButtonGroup>
                    </div>
                           {/* <IconButton aria-label="btnfocus"  id="btnfocus" color="secondary" className={classes.margin} onClick={setFocus} style={{marginTop:'10px'}}>
                            <ViewColumnIcon fontSize="small" />
                          </IconButton> */}
                    </Grid>
           </Grid>
    </Paper>
          
  </Grid>
    <Grid item xs={12}>
            
            <Paper className={fixedHeightPaper}  onMouseEnter={()=>setFocus()} style={{marginTop:'10px', display: activeStep == 0 ? 'block' : 'none'}}>    
               <Orden  /> 
            </Paper>
     </Grid>
     {/*fin paso 1 */}
      {/* paso 2 */}

    
            
            <Paper className={fixedHeightPaper}  onMouseEnter={()=>setFocus()} style={{marginTop:'10px', display: activeStep == 1 ? 'block' : 'none'}}>    
            <Formik
                initialValues={{ tipo: '', codigo: '', descripcion: '', almorigen: '', almdestino: '', uasignado: '', tipodesc: '' }}
                validate={values => {
                  const errors = {};
                  if (!values.codigo) {
                    errors.codigo = 'Campo Requerido.';
                  } else if (!/^[A-Z0-9]{2,}$/i.test(values.codigo)) {
                    errors.codigo = 'Solo letras y Numeros.';
                  }

                  if (!values.tipo) {
                    errors.tipo = 'Campo Requerido.';
                  }
                  if (!values.descripcion) {
                    errors.descripcion = 'Campo Requerido.';
                  }




                  if (!values.almdestino) {
                    errors.almdestino = 'Campo Requerido.';
                  }



                  return errors;
                }}
                onSubmit={(values, { resetForm }) => {

                  //console.log(values)
                  if (articuloscargaList.length > 0) {
                    save(values);
                  } else {
                    handleBack();
                    alertaTabla();
                    setFocus();
                  }


                }}
              >
                {({
                  values,
                  errors,
                  touched,
                  handleChange,
                  handleBlur,
                  handleSubmit,
                  isSubmitting,
                  setFieldValue,
                }) => (
                  <Form onSubmit={handleSubmit} autoComplete="off" >
                        <Grid item xs={12}>
    <Paper className={classes.paper} style={{display: activeStep == 1 ? 'block' : 'none'}}>
            <Grid container spacing={2} >
             <Grid item xs={2} sm={2} >
             <Typography component="h5" variant="h6"  color="primary" >
                                              Datos de Carga
                                            </Typography>
              </Grid>
                  <Grid item xs={6} sm={6}  >

                  <Grid >
                  <Grid item xs={12}>
                  
      </Grid>

         
     
    </Grid>
                
                    </Grid>
                    <Grid item xs={12} sm={2}  >
                    
                    </Grid>
                    <Grid item xs={12} sm={2}  >
                    <div className={classes.root}>
                    <ButtonGroup  aria-label="small outlined button group" >
                    <Button variant="contained" fullWidth color="primary" style={{ textTransform: "none", backgroundColor: '#d9534f', color: '#fff', width: '100%' }}
                     onClick={()=>{handleBack();}}>
                            Atras
                          </Button>
                          <Button type="submit" variant="contained" fullWidth style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff', width: '100%' }} >
                            Guardar
                          </Button>
                    </ButtonGroup>
                  {/*   <div className={classes.buttons}>

                        <Button variant="outlined" className={classes.button}
                          type="button"
                          onClick={()=>{setActiveStep(0)}}
                          style={{ textTransform: "none", backgroundColor: '#d9534f', color: '#fff', width: '100%' }}
                        >
                          Cancelar
                        </Button>

                        <Button
                          variant="contained"
                          type="submit"
                          style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff', width: '100%' }}
                          className={classes.button}
                        >
                          Guardar
                        </Button>
                        </div> */}
                    </div>
                           {/* <IconButton aria-label="btnfocus"  id="btnfocus" color="secondary" className={classes.margin} onClick={setFocus} style={{marginTop:'10px'}}>
                            <ViewColumnIcon fontSize="small" />
                          </IconButton> */}
                    </Grid>
           </Grid>
    </Paper>
          
  </Grid>
                    <Grid item xs={12}>
                        <Grid container spacing={2}>
                          <Grid item xs={12} md={12} sm={12}>
                            <Card className={classes.card}>

                              <Grid container  >
                                <Grid container justify="center" alignItems="center" >
                                  <Typography variant="h6" color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                                  Datos de Movimientos
                                  </Typography>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                  <FormControl variant="outlined" className={classes.formControl} fullWidth style={{paddingTop: '15px'}}>
                                    <InputLabel id="tipo-label">Tipo de Movimiento</InputLabel>
                                    <Select
                                      labelId="tipo-label"
                                      name="tipo"
                                      label="Tipo Entrada"
                                      value={values.tipo}
                                      autoFocus
                                      // onChange={handleChange}
                                      
                                      onChange={(event, val) => {
                                        console.log(event.target.value)

                                        setFieldValue("tipo", event.target.value);
                                        if (event.target.value !== '') {
                                          console.log(val.props.children)
                                          setFieldValue("tipodesc", val.props.children);
                                        }
                                       /*  if (event.target.value == 3 || event.target.value == 5) {
                                          setFieldValue("almdestino", '');
                                          setTipoCarga(true);
                                        } else {
                                          setFieldValue("almdestino", parseInt(almacen_selected.id_store));
                                          setTipoCarga(false);
                                        } */

                                        //setalmOrigen(val);
                                        //const listValues = val.split('-');
                                        //setFieldValue("almorigen", listValues.length > 0 ?listValues[0] : '')
                                        // setItem({
                                        //   'id':listValues.length > 0 ?listValues[0] : '',
                                        //   'almacen':listValues.length > 0 ?listValues[1] : ''
                                        // })

                                        //setFieldValue("id", listValues.length > 0 ?listValues[0] : '');
                                        //setFieldValue("desccorta", listValues.length > 0 ?listValues[1] : '');}
                                      }}
                                      //onBlur={handleBlur}
                                      margin="normal"
                                      helperText={(errors.tipo && touched.tipo) && errors.tipo}
                                      error={(errors.tipo && touched.tipo) && errors.tipo}
                                    >
                                      <MenuItem value="">
                                        <em>Ninguno</em>
                                      </MenuItem>
                                      <MenuItem value='1'>PRODUCTO CADUCADO</MenuItem>
                                      <MenuItem value='2'>PRODUCTO DAÑADO</MenuItem>
                                      <MenuItem value='3'>CAMBIO DE PRODUCTO</MenuItem>
                                      <MenuItem value='4'>PÉRDIDA DE PRODUCTO</MenuItem>
                                      <MenuItem value='5'>MERMAS</MenuItem>
                                      <MenuItem value='6'>PRODUCTO ROBADO</MenuItem>
                                      <MenuItem value='7'>PEDIDO</MenuItem>
                                      <MenuItem value='8'>REGALO</MenuItem>
                                      {/* <MenuItem value='1'>TRASPASO</MenuItem> */}
                                      {/* <MenuItem value='1'>CARGA</MenuItem>
                                      <MenuItem value='2'>DESCARGA</MenuItem>
                                      <MenuItem value='3'>RECARGA</MenuItem>
                                      <MenuItem value='4'>COMPRA A PROVEEDOR</MenuItem>
                                      <MenuItem value='5'>TRASPASO DE MERCANCIA</MenuItem> */}
                                    </Select>
                                  </FormControl>
                                </Grid>
                                <Grid item xs={12} sm={6}>

                                  <TextField
                                    label="Codigo"
                                    name="codigo"
                                    variant="outlined"
                                    fullWidth
                                    className={classes.textField}
                                    value={values.codigo}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    onKeyPress={(e) => validaAlpha(e)}
                                    helperText={(errors.codigo && touched.codigo) && errors.codigo}
                                    margin="normal"
                                    error={(errors.codigo && touched.codigo) && errors.codigo}
                                  />
                                </Grid>
                                <Grid item xs={12} sm={6}  >
                                  <TextField
                                    label="Almacen Origen"
                                    name="almorigen"
                                    variant="outlined"
                                    fullWidth
                                    disabled
                                    className={classes.textField}
                                    value={almacen_selected.id_store+"-"+  almacen_selected.description}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    // helperText={(errors.almorigen && touched.almorigen) && errors.almorigen}
                                    margin="normal"
                                  // error={(errors.almorigen && touched.almorigen) && errors.almorigen}
                                  />
                              

                                </Grid>
                                <Grid item xs={12} sm={6}  >
                                  {/* {tipoCarga ? */}
                                    <Autocomplete
                                      freeSolo
                                      id="almdestino"
                                      name="almdestino"
                                      disableClearable
                                      // value={almdestino}
                                      options={almacenes.map((option) => option.id_store + "-" + option.description)}
                                      renderInput={(params) => (
                                        <TextField
                                          {...params}
                                          label="Almacen Destino"
                                          // name="almdestino"
                                          margin="normal"
                                          variant="outlined"
                                          value={values.almdestino}
                                          className={classes.textField}
                                          InputProps={{ ...params.InputProps, type: 'search' }}
                                          helperText={(errors.almdestino && touched.almdestino) && errors.almdestino}
                                          error={(errors.almdestino && touched.almdestino) && errors.almdestino}
                                        />
                                      )}
                                      onChange={(event, val) => {
                                        setalmDestino(val);
                                        const listValues = val.split('-');
                                        setFieldValue("almdestino", listValues.length > 0 ? listValues[0] : '')

                                      }}
                                    /> 
                                    { /* : 
                                    // <TextField
                                    //   label="Almacen Destino"
                                    //   name="almdestino"
                                    //   variant="outlined"
                                    //   fullWidth
                                    //   disabled
                                    //   className={classes.textField}
                                    //   value={almacen_selected.erp_code}
                                    //   onChange={handleChange}
                                    //   onBlur={handleBlur}
                                    //   // helperText={(errors.almorigen && touched.almorigen) && errors.almorigen}
                                    //   margin="normal"
                                    // // error={(errors.almorigen && touched.almorigen) && errors.almorigen}
                                    // />
                                  // } */}


                                </Grid>
                                <Grid item xs={12} style={{ marginTop: '4px', marginBottom: '3px' }}>

                                  <TextField
                                    label="Descripcion"
                                    name="descripcion"
                                    variant="outlined"
                                    fullWidth
                                    className={classes.textField}
                                    value={values.descripcion}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    helperText={(errors.descripcion && touched.descripcion) && errors.descripcion}
                                    margin="normal"
                                    error={(errors.descripcion && touched.descripcion) && errors.descripcion}
                                  />
                                </Grid>
                                <Grid item xs={12} sm={6} >

                                  <TextField
                                    label="Usuario Asignado"
                                    name="uasignado"
                                    variant="outlined"
                                    fullWidth
                                    disabled
                                    className={classes.textField}
                                    value={user.sysusrNombre}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    // helperText={(errors.uasignado && touched.uasignado) && errors.uasignado}
                                    margin="normal"
                                  // error={(errors.uasignado && touched.uasignado) && errors.uasignado}
                                  />
                                </Grid>
                                <Grid item xs={12} sm={6}>

                                  <TextField
                                    name="fecha"
                                    label="Fecha Movimiento"
                                    variant="outlined"
                                    fullWidth
                                    disabled
                                    className={classes.textField}
                                    defaultValue={_today()}
                                    type="date"
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    // helperText={(errors.fecha && touched.fecha) && errors.fecha}
                                    margin="normal"
                                  // error={(errors.fecha && touched.fecha) && errors.fecha}
                                  />
                                </Grid>
                                <Grid item xs={12}  >

                                </Grid>
                            


                              </Grid>
                            </Card>
                          </Grid>


                        </Grid>
                    </Grid>          



                  </Form>
                )}

              </Formik>
            </Paper>
     
     {/*fin paso 1 */}
  </Grid>
  );
}



export default connect(mapStateToProps, mapDispatchToProps)(AgregaArticulosMovs)