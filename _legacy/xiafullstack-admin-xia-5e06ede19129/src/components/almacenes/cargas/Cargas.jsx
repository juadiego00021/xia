import React, {useEffect} from "react";
import { Button, makeStyles, TextField, withStyles, useTheme } from "@material-ui/core";
import Card from '@material-ui/core/Card';
import FormControl from '@material-ui/core/FormControl';
import Grid from '@material-ui/core/Grid';
import IconButton from '@material-ui/core/IconButton';
import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import Select from '@material-ui/core/Select';
import Container from '@material-ui/core/Container';
import TableCell from '@material-ui/core/TableCell';
import TableRow from '@material-ui/core/TableRow';
import Typography from '@material-ui/core/Typography';
import { DataGrid } from '@material-ui/data-grid';
import DeleteIcon from '@material-ui/icons/Delete';
import DescriptionIcon from '@material-ui/icons/Description';
import PlaylistAddIcon from '@material-ui/icons/PlaylistAdd';
import Autocomplete from '@material-ui/lab/Autocomplete';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import Paper from '@material-ui/core/Paper';
import TableArticulos from './TableArticulos';
import AddShoppingCartIcon from '@material-ui/icons/AddShoppingCart';
import Dialog from '@material-ui/core/Dialog';
import MuiDialogTitle from '@material-ui/core/DialogTitle';
import MuiDialogContent from '@material-ui/core/DialogContent';
import MuiDialogActions from '@material-ui/core/DialogActions';
import CloseIcon from '@material-ui/icons/Close';
import AddIcon from '@material-ui/icons/Add';
import { Form, Formik } from 'formik';
import Tooltip from '@material-ui/core/Tooltip';
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../../actions/Almacenes/CargasAction";
import { _today2, _today } from "../../../Utils/Fecha";
import { validaAlpha, validaNumeros, validaFloats, valida2Decimales } from "../../../Utils/Validator";
import PropTypes from 'prop-types';
import TablePagination from '@material-ui/core/TablePagination';
import TableFooter from '@material-ui/core/TableFooter';
import FirstPageIcon from '@material-ui/icons/FirstPage';
import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';
import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';
import LastPageIcon from '@material-ui/icons/LastPage';
import StyledTableCell from "../../../Styles/StyledTableCell";
import { filtracionPorID  } from "./../../../Utils/Utils";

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




const Cargas = ({ handleChange_entradas, register, productos, productos_catalogos, unidades, setShowHideTable, almacenes, user, almacen_selected, alertaTabla, backdrop, alert, get_productos, set_producto_vacia, _busqueda, get_datos_prod, segmentos, marcas, presentacion,  fabricantes,subunidades }) => {
  const [showPassword, setShowHide] = React.useState(false);
  const [tipo, setTipo] = React.useState('');
  const [tableArticulos, setTableArt] = React.useState([]);
  const [itemArticulo, setItemArticulo] = React.useState('');
  const [cantidad, setCantidad] = React.useState('');
  const [cantidad2, setCantidad2] = React.useState('');
  const [costo, setCosto] = React.useState('');
  const [unidadm, setUnidadM] = React.useState('');
  const [unidadm_desc, setUnidadM_desc] = React.useState('');
  const [traspaso, setTraspaso] = React.useState('');
  const [aValues, setAValues] = React.useState({"id" : "", "producDesccorta": ""});
  const [errorModal, setErrorModal] = React.useState(false);
  const [almOrigen, setalmOrigen] = React.useState([]);
  const [almDestino, setalmDestino] = React.useState([]);
  const [select, setSelection] = React.useState([]);
  const [showArticulos, setShowHideArticulos] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [tipoCarga, setTipoCarga] = React.useState(false);
  const [selectedRows, setSelection2] = React.useState([]);
  /* tabla*/
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  const emptyRows = rowsPerPage - Math.min(rowsPerPage, tableArticulos.length - page * rowsPerPage);



  useEffect(() => {
    //backdrop(true);
    get_productos();

  }, []);



  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  /* fin tabla */




  const handleClickOpenModal = () => {
    setOpen(true);
  };
  const handleCloseModal = () => {
    setOpen(false);
    //setAValues([]);
    setCantidad('');
    setCantidad2('');
    setAValues({"id" : "", "producDesccorta": ""});
    setErrorModal(false);
  };

  /*Agregar desde seleccion*/
  const handleRowSelection = (e) => {
    console.log(e); 
    //console.log(e.selectionModel);
    
    // const selectedRowData = productos_catalogos.filter(function (row) {
    //   return row['id'] == e;
    // });
    //tableArticulos
    let _tableArticulos = tableArticulos;
    let filtrados = [];

    for (let i = 0; i < e.length; i++) {

      var itemExist = _tableArticulos.filter(row => row['id'] == e[i]);
      console.log("itemExist",itemExist)
      //valida que no este en la tabla
      if (itemExist.length === 0 ) { 

      var currentItem = productos_catalogos.filter(row => row['id'] == e[i]);
      console.log("currentItem",currentItem)
      if (currentItem !== []) {

        filtrados.push({
          'id': currentItem[0].id,
          'producCodigo': currentItem[0].producCodigo,
          'producDesccorta': currentItem[0].producDesccorta,
          'umedida': currentItem[0].LuUnidadVO.proundCodigo,
          'marca': currentItem[0].LuMarcaVO.promarCodigo,
          'presentacion': currentItem[0].LuPresentacionVO.propreCodigo,
          'segmento': currentItem[0].LuSegmentoVO.prosegCodigo,
          'fabricante': currentItem[0].LuFabricanteVO.profteCodigo,
          'cantidad': 0,
          'cantidad2': 0,
          'producFactconver1': currentItem[0].producFactconver1,
          'error': false
        });
      }
    } else {
      filtrados.push(itemExist[0]);
    }
    }
    setSelection(e.selectionModel);
    setSelection2(e);
    setTableArt(filtrados);
  }


  const classes = useStyles();





  const handleClose = () => {
    handleChange_entradas(false);
  };
  const handleChange2 = (event) => {
    setTableArt([]);
    setTipo(event.target.value);
    //console.log(event.target.value);
  };

  const handleChangeUnidad = (event) => {
    setUnidadM(event.target.value);
    var text = unidades.filter(function (e) {
      return e['id'] == event.target.value;
    });

    setUnidadM_desc(text[0].proundDescripcion);
  };


  const setItemsTable = () => {


    //console.log("cantidad:"+cantidad);
    //console.log("costo:"+costo);
    console.log("Lux",itemArticulo);

    //let filtrados = [];

    //Agregar datos a tabla principal
    //var currentItem = e[i];
    var itemExist = tableArticulos.filter(row => row['id'] == itemArticulo.id);
    console.log("itemExist",itemExist)
    if (itemExist.length === 0) {
      /* var currentItem = productos_catalogos.filter(row => row['id'] == itemArticulo.id); anterior */
      var currentItem = aValues 
      //console.log(currentItem)

      if (currentItem !== []) {

        /* 'id': aValues.id,
          'producCodigo': aValues.producCodigo,
          'producDesccorta': aValues.producDesccorta,
          'umedida': aValues.LuUnidadVO.proundCodigo,
          'marca': aValues.LuMarcaVO.promarCodigo,
          'presentacion': aValues.LuPresentacionVO.propreCodigo,
          'segmento': aValues.LuSegmentoVO.prosegCodigo,
          'fabricante': aValues.LuFabricanteVO.profteCodigo,
          'cantidad': cantidad,
          'cantidad2': cantidad2,
          'producFactconver1': aValues.producFactconver1,
          'error': false */

          let _marca = filtracionPorID(marcas,'id',aValues.idMarca);
      
      //presentacion
      let _presentacion = filtracionPorID(presentacion,'id',aValues.idPresentacion);
      
      //unidad
      let _unidad = filtracionPorID(unidades,'id',aValues.idUnidadMedida);
      
      //fabricante
      let _fabricante = filtracionPorID(fabricantes,'id',aValues.idFabricante);
      
      //subunidad
      //let _subUnidad = filtracionPorID(subunidades,'id',aValues.idSubUnidadMedida);
      //setSubunidades(_subUnidad !== [] ? _subUnidad[0].proundDescripcion : "" ); 
      // idFabricante: 60
      // idMarca: 126
      // idPresentacion: 3
      // idSegmento: 8
      // idSubUnidadMedida: 1
      // idUnidadMedida: 1

        setTableArt(tableArticulos.concat({
          'id': aValues.id,
          'producCodigo': aValues.producCodigo,
          'producDesccorta': aValues.producDesccorta,
          'umedida': _unidad !== [] ? _unidad[0].proundDescripcion : "" ,
          'marca': _marca !== [] ? _marca[0].promarDescripcion : "" , 
          'presentacion': _presentacion !== [] ? _presentacion[0].propreDescripcion : "" ,
          'segmento': aValues.LuSegmentoVO,
          'fabricante': _fabricante !== [] ? _fabricante[0].profteDescripcion : "" ,
          'cantidad': cantidad,
          'cantidad2': cantidad2,
          'producFactconver1': aValues.producFactconver1,
          'error': false
        }));

      }

    } // fin validacion

    //Agregar a setSelection

    var itemExist2 = selectedRows.filter(row => row == itemArticulo.id);
    //console.log(itemExist2)
     if (itemExist2.length === 0) {
       console.log('entra',selectedRows)
       setSelection2(selectedRows.concat(parseInt(itemArticulo.id)));
    
     } // fin validacion 2

  
  
    //Actualiza datos

    setItemArticulo('');
    setCantidad('');
    setCantidad2('');
    setCosto('');
    setAValues({"id" : "", "producDesccorta": ""});
    //setAge(event.target.value);
    //setTipo(event.target.value);
    //console.log(event.target.value);
    handleCloseModal();
    //setAValues([]);
    setErrorModal(false);
  };

  const setItem = (value) => {
    
    setItemArticulo(value);
    //console.log(value);
  };

  const eliminarItem = (value) => {
    //console.log(value)
    setTableArt([]);
    const filtredData = tableArticulos.filter(item => item.id !== value.id);
    //console.log(filtredData);
    setTableArt(filtredData);

    //segunda tabla
    var itemExist2 = selectedRows.filter(row => row == value.id);
    console.log("existe",itemExist2)
    console.log("peso",itemExist2.length)
     if (itemExist2.length !== 0) {
       const filtredData2 = selectedRows.filter(item => item !== value.id);
       console.log("filterdata",filtredData2)
       setSelection2(filtredData2);
     } // fin validacion 2

  }
  // const setItemsTable2 = () => {

  //   setTableArt(tableArticulos.concat({
  //     'id': 1,
  //     'articulo': 'Articulo 1',
  //     'cantidad': 10,
  //     'costo': 50.00
  //   },
  //     {
  //       'id': 2,
  //       'articulo': 'Articulo 2',
  //       'cantidad': 20,
  //       'costo': 60.00
  //     }
  //   ));
  //   setItemArticulo('');
  //   setCantidad('');
  //   setCosto('');
  //   setAValues('');
  // };

  const cancelEntrada = () => {
    setTableArt([])
    setSelection2([]);
    setCantidad('');
    setCantidad2('');
  }

  const save = (values) => {
    console.log("entra a save carga");
    //console.log("table", tableArticulos);
    backdrop(true);
    register(values, tableArticulos, user, almacen_selected);
    setTableArt([])
    setSelection2([]);
    setCantidad('');
    setCantidad2('');
  }

  const updateValueRow = (id, value) => {
    let filtrados = [];

    var currentItem = productos_catalogos.filter(row => row['id'] == id);
    //console.log("currenTItem",currentItem);
    
    for (let i = 0; i < tableArticulos.length; i++) {

      //console.log(tableArticulos[i].id)
      //console.log(tableArticulos[i].cantidad)
      if (tableArticulos[i].id === id) {
      //  if(value < currentItem.producFactconver1){
        console.log("Valor Recibido ===>",value)
        console.log("Factor articulo ===>:",tableArticulos[i].producFactconver1)
        console.log("Valor [i]===>", tableArticulos[i])

        if(value >= tableArticulos[i].producFactconver1 ){
          //console.log("error")
          alert("Las subunidades deben ser menores a la presentación del producto.");
        }

        filtrados.push({
          'id': tableArticulos[i].id,
          'producCodigo': tableArticulos[i].producCodigo,
          'producDesccorta': tableArticulos[i].producDesccorta,
          'umedida': tableArticulos[i].umedida,
          'marca': tableArticulos[i].marca,
          'presentacion': tableArticulos[i].presentacion,
          'segmento': tableArticulos[i].segmento,
          'fabricante': tableArticulos[i].fabricante,
          'cantidad': value,
          'cantidad2': tableArticulos[i].cantidad2,
          'producFactconver1': tableArticulos[0].producFactconver1,
          'error': value >= tableArticulos[i].producFactconver1 ? true : false
        });
      // }else{
      //   console.log("el dato es mayor")
      //   filtrados.push({
      //     'id': tableArticulos[i].id,
      //     'producCodigo': tableArticulos[i].producCodigo,
      //     'producDesccorta': tableArticulos[i].producDesccorta,
      //     'umedida': tableArticulos[i].umedida,
      //     'marca': tableArticulos[i].marca,
      //     'presentacion': tableArticulos[i].presentacion,
      //     'segmento': tableArticulos[i].segmento,
      //     'fabricante': tableArticulos[i].fabricante,
      //     'cantidad': 0,
      //     'cantidad2': tableArticulos[i].cantidad2,
      //   });
      // }

      } else {
        //console.log(tableArticulos[i])
        filtrados.push(tableArticulos[i])
      }
    }
    setTableArt(filtrados);

  }

  const updateValueRow2 = (id, value) => {
    //console.log(id)
    //console.log(value)

    let filtrados = [];


    for (let i = 0; i < tableArticulos.length; i++) {

      //console.log(tableArticulos[i].id)
      //console.log(tableArticulos[i].cantidad)
      if (tableArticulos[i].id === id) {
        filtrados.push({
          'id': tableArticulos[i].id,
          'producCodigo': tableArticulos[i].producCodigo,
          'producDesccorta': tableArticulos[i].producDesccorta,
          'umedida': tableArticulos[i].umedida,
          'marca': tableArticulos[i].marca,
          'presentacion': tableArticulos[i].presentacion,
          'segmento': tableArticulos[i].segmento,
          'fabricante': tableArticulos[i].fabricante,
          'cantidad': tableArticulos[i].cantidad,
          'cantidad2': value,
          'producFactconver1': tableArticulos[0].producFactconver1,
          'error': false
        });
      } else {
        //console.log(tableArticulos[i])
        filtrados.push(tableArticulos[i])
      }
    }
    setTableArt(filtrados);

  }


  const onInputChange = (event, value, reason) => {
    console.log(value);
    if (value) {
      _busqueda(value);
    } else {
      set_producto_vacia();
    }
  };


  return (
    <div>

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
          if (tableArticulos.length > 0) {
            save(values);
          } else {
            alertaTabla();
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
            <Grid container spacing={2}>
              <Grid item xs={12} md={12} sm={12}>
                <Card className={classes.card}>

                  <Grid container  >
                    <Grid container justify="center" alignItems="center" >
                      <Typography variant="h6" color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                        1.- Datos de Carga
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <FormControl variant="outlined" className={classes.formControl} fullWidth>
                        <InputLabel id="tipo-label">Tipo de Carga</InputLabel>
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
                            if (event.target.value == 3 || event.target.value == 5) {
                              setFieldValue("almdestino", '');
                              setTipoCarga(true);
                            } else {
                              setFieldValue("almdestino", parseInt(almacen_selected.id_store));
                              setTipoCarga(false);
                            }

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
                          {/* <MenuItem value='1'>TRASPASO</MenuItem> */}
                          <MenuItem value='1'>CARGA</MenuItem>
                          <MenuItem value='2'>DESCARGA</MenuItem>
                          <MenuItem value='3'>RECARGA</MenuItem>
                          <MenuItem value='4'>COMPRA A PROVEEDOR</MenuItem>
                          <MenuItem value='5'>TRASPASO DE MERCANCIA</MenuItem>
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
                      {/* <Autocomplete
                                                                  freeSolo
                                                                  id="almorigen"
                                                                  name="almorigen"
                                                                  disableClearable
                                                                  // value={almOrigen}
                                                                  options={almacenes.map((option) =>option.id_store+"-"+option.description)}
                                                                  renderInput={(params) => (
                                                                    <TextField
                                                                      {...params}
                                                                      label="Almacen Origen"
                                                                      // name="almorigen"
                                                                      margin="normal"
                                                                      variant="outlined"
                                                                      value={ values.almorigen }
                                                                      className={classes.textField}
                                                                      InputProps={{ ...params.InputProps, type: 'search' }}
                                                                       helperText={(errors.almorigen && touched.almorigen) && errors.almorigen}
                                                                       error={(errors.almorigen && touched.almorigen) && errors.almorigen}
                                                                    />
                                                                  )}
                                                                  onChange={(event,val) =>{ 
                                                                    setalmOrigen(val);
                                                                    const listValues = val.split('-');
                                                                    setFieldValue("almorigen", listValues.length > 0 ?listValues[0] : '')
                                                                    // setItem({
                                                                    //   'id':listValues.length > 0 ?listValues[0] : '',
                                                                    //   'almacen':listValues.length > 0 ?listValues[1] : ''
                                                                    // })
                                                                    
                                                                    //setFieldValue("id", listValues.length > 0 ?listValues[0] : '');
                                                                    //setFieldValue("desccorta", listValues.length > 0 ?listValues[1] : '');}
                                                                    }}
                                                                /> */}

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
                        label="Fecha Carga"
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
                    {!showArticulos ?
                      <Button
                        variant="contained"
                        color="primary"
                        style={{color: 'white'}}
                        className={classes.button}
                        startIcon={<PlaylistAddIcon />}
                        //onClick={() => setShowHideArticulos(!showArticulos)}
                        disabled
                      >
                        Agregar Varios Articulos
                      </Button>
                      :
                      <Button
                        variant="contained"
                        color="secondary"
                        style={{color: 'white'}}
                        className={classes.button}
                        startIcon={<DescriptionIcon />}
                        //onClick={() => setShowHideArticulos(!showArticulos)}
                        disabled
                      >
                        Ver Articulos Agregados
                      </Button>
                    }


                  </Grid>
                </Card>
              </Grid>


            </Grid>


            <Grid item xs={12} md={12} style={{ marginTop: '10px' }}>
              {showArticulos ?
                <Card className={classes.card} >
                  {/* muestra articulos todos */}
                  <Grid container justify="center" alignItems="center" >
                    <div style={{ height: 400, width: '100%' }}>

                      <DataGrid
                        rows={productos_catalogos}
                        columns={[
                          {
                            field: 'id', headerName: 'ID',
                            flex: 0.3,
                            minWidth: 50,
                          },
                          {
                            field: 'producCodigo',
                            headerName: 'Código  SKU',
                            width: 150,
                            editable: false,
                            flex: 0.3,
                            minWidth: 90,
                          },
                          {
                            field: 'producDesccorta',
                            headerName: 'Descripcion corta',
                            width: 250,
                            editable: false,
                            resizable: true,
                            flex: 1,
                            minWidth: 90,
                          },

                          {
                            field: 'LuUnidadVO',
                            headerName: 'Unidad de medida UM',
                            valueGetter: (params) => {
                              return params.row.LuUnidadVO.proundCodigo;
                            },
                            editable: false,
                            resizable: true,
                            flex: 1,
                            minWidth: 90,
                          },
                          {
                            field: 'LuMarcaVO',
                            headerName: 'Marca',
                            valueGetter: (params) => {
                              return params.row.LuMarcaVO.promarCodigo;
                            },
                            editable: false,
                            resizable: true,
                            flex: 1,
                            minWidth: 90,
                          },

                          {
                            field: 'LuPresentacionVO',
                            headerName: 'Presentación',
                            valueGetter: (params) => {
                              return params.row.LuPresentacionVO.propreCodigo;
                            },
                            editable: false,
                            resizable: true,
                            flex: 1,
                            minWidth: 90,
                          },

                          {
                            field: 'LuSegmentoVO',
                            headerName: 'Segmento',
                            valueGetter: (params) => {
                              return params.row.LuSegmentoVO.prosegCodigo;
                            },
                            editable: false,
                            resizable: true,
                            flex: 1,
                            minWidth: 90,
                          },

                          {
                            field: 'LuFabricanteVO',
                            headerName: 'Fabricante',
                            valueGetter: (params) => {
                              return params.row.LuFabricanteVO.profteCodigo;
                            },
                            editable: false,
                            resizable: true,
                            flex: 1,
                            minWidth: 90,
                          },


                        ]}
                        pageSize={25}
                        checkboxSelection
                        disableColumnMenu
                        NoRowsOverlay
                        onSelectionModelChange={handleRowSelection}
                        selectionModel={selectedRows}
                      />
                    </div>

                  </Grid>
                </Card>
                :
                <Card className={classes.card} >
                  {/* lista seleccionada */}
                  <Grid container justify="center" alignItems="center" >
                    <Grid container justify="center" alignItems="center" >
                      <Typography variant="h6" color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                        Tabla de Articulos
                      </Typography>
                    </Grid>
                    <Grid container justify="left" alignItems="left" style={{ paddingLeft: '20px' }} >
                      <Tooltip title="Agregar un articulo" aria-label="add"  >
                        <IconButton color="primary" aria-label="Agregar un articulo" onClick={handleClickOpenModal}
                        >
                          <AddIcon />
                        </IconButton>
                      </Tooltip>
                    </Grid>



                    <div>
                    
                      <Dialog
                        fullWidth={true}
                        maxWidth='sm'
                        onClose={handleCloseModal} aria-labelledby="customized-dialog-title" open={open} >
                        <DialogTitle id="customized-dialog-title" onClose={handleCloseModal}>
                          Agregar Un Articulo
                        </DialogTitle>
                        <DialogContent dividers>
                        <Container  component="main" maxWidth="sm">
          
          
                        <Paper className={classes.paperInside}  > 
                          <Grid item xs={12} >

                            <Autocomplete
                              freeSolo
                              id="free-solo-2-demo"
                              disableClearable
                              value={aValues}
                              onInputChange={onInputChange}
                              //options={productos_catalogos.map((option) => option.id + "-" + option.producDesccorta)}
                              options={productos_catalogos}
                              //value={valueEditUnidad}
                              getOptionLabel={option =>  option.id + " " + option.producDesccorta}
                              renderInput={(params) => (
                                <TextField
                                  {...params}
                                  label="Articulos"
                                  name="desccorta"
                                  margin="normal"
                                  autoComplete='off'
                                  variant="outlined"
                                  className={classes.textField}
                                  InputProps={{ ...params.InputProps, type: 'search' }}
                                // helperText={(errors.desccorta && touched.desccorta) && errors.desccorta}
                                // error={(errors.desccorta && touched.desccorta) && errors.desccorta}
                                />
                              )}
                              onChange={(event, val) => {
                                console.log("values:",val)
                                //aValues
                                  //console.log("entro aqui xD")
                                setAValues(val);
                                setItem(val);
                                get_datos_prod(val.id);
                                // const listValues = val.split('-');
                                // setItem({
                                //   'id': listValues.length > 0 ? listValues[0] : '',
                                //   'articulo': listValues.length > 0 ? listValues[1] : '',
                                // })
                              }}
                            />

                          </Grid>
                          <Grid item xs={12} sm={12}>

                            <TextField
                              label="Cantidad Pieza"
                              name="cantidad"
                              variant="outlined"
                              autoComplete='off'
                              fullWidth
                              className={classes.textField}
                              value={cantidad}
                              inputProps={{ maxLength: 2 }}
                              disabled={aValues !== null ? aValues.length !== 0 ? false : true : true} //
                              onKeyPress={(e) => validaNumeros(e)}
                              onChange={(val) => {
                                //cantidad,costo,id,articulo
                                //console.log(val.target.value)
                                setCantidad(val.target.value);
                                //console.log("value selected",aValues);
                                //console.log("valor", val.target.value);
                                
                                //const listValues = aValues.split('-');

                                //console.log("listValues ===>",listValues)
                                //console.log("listValues 2===>",listValues[0])
                                console.log("aValues.producFactconver1",aValues.producFactconver1);
                                if(val.target.value >= aValues.producFactconver1){
                                  //dispara el error  
                                  alert("Las subunidades deben ser menores a la presentación del producto.");
                                  setErrorModal(true);
                               } else{

                                setErrorModal(false);
                               }

                                /* if(listValues.length > 0){
                                  var currentItem = productos_catalogos.filter(row => row['id'] == listValues[0]);
                                 // console.log("currentItem==>", currentItem)
                                 // console.log("producFactconver1==>", currentItem[0].producFactconver1)
                                   if(val.target.value >= currentItem[0].producFactconver1){
                                      //dispara el error  
                                      alert("Las subunidades deben ser menores a la presentación del producto.");
                                      setErrorModal(true);
                                   } else{

                                    setErrorModal(false);
                                   }
                                }  */
                                
                                
                              }}
                              onBlur={(val) => {
                                //cantidad,costo,id,articulo
                                setCantidad(val.target.value);
                              }}
                              // helperText={(errors.cp && touched.cp) && errors.cp}
                              margin="normal"
                            // error={(errors.cp && touched.cp) && errors.cp}
                            helperText={ errorModal ? "Subunidad Incorrecta":"" }
                            error={errorModal}
                            />
                          

                            <TextField
                              label="Cantidad Caja"
                              name="cantidad2"
                              variant="outlined"
                              autoComplete='off'
                              fullWidth
                              disabled={aValues != null ? aValues.length !== 0 ? false : true : true } 
                              className={classes.textField}
                              value={cantidad2}
                              inputProps={{ maxLength: 8 }}
                              onKeyPress={(e) => validaNumeros(e)}
                              onChange={(val) => {
                                //cantidad,costo,id,articulo
                                //console.log(val.target.value)

                                setCantidad2(val.target.value);
                              }}
                              onBlur={(val) => {
                                //cantidad,costo,id,articulo
                                setCantidad2(val.target.value);
                              }}
                              // helperText={(errors.cp && touched.cp) && errors.cp}
                              margin="normal"
                            // error={(errors.cp && touched.cp) && errors.cp}
                            />
                          </Grid>
                          <div className={classes.buttons}>

                            <Button variant="outlined" className={classes.button}
                              type="button"
                              onClick={handleCloseModal}
                              style={{ textTransform: "none", backgroundColor: '#d9534f', color: '#fff', width: '100%' }}
                            >
                              Cancelar
                            </Button>

                            <Button variant="outlined"
                              type="button"
                              
                              disabled={ aValues != null ? aValues.length !== 0 && errorModal !== true  ? false : true : true}
                              onClick={setItemsTable}
                              style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff', width: '100%' }}
                              className={classes.button}
                            >
                              Agregar
                            </Button>
                            {/* </Grid>    */}
                          </div>
                          </Paper>
                            </Container>
                        </DialogContent>
                            
                      </Dialog>
                    </div>
                    {/* <div style={{ height: 400, width: '100%' }}> */}


                    <TableContainer component={Paper} className={classes.table} >
                      <Table className={classes.table} stickyHeader aria-label="sticky table">
                        <TableHead>
                          <TableRow>
                            <StyledTableCell align="left">Id</StyledTableCell>
                            <StyledTableCell align="left">C&oacute;digo SKU</StyledTableCell>
                            <StyledTableCell align="left">Descripcion Corta</StyledTableCell>
                            <StyledTableCell align="left">Unidad de medida UM</StyledTableCell>
                            <StyledTableCell align="left">Marca</StyledTableCell>
                            <StyledTableCell align="left">Presentaci&oacute;n</StyledTableCell>
                            {/* <StyledTableCell align="left">Segmento</StyledTableCell> */}
                            <StyledTableCell align="left">Fabricante</StyledTableCell>
                            <StyledTableCell align="center">Cantidad Pieza</StyledTableCell>
                            <StyledTableCell align="center">Cantidad Caja</StyledTableCell>
                            <StyledTableCell align="center">Quitar</StyledTableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {/* {tableArticulos.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                                                                  .map((row) => ( */}
                          {(rowsPerPage > 0
                            ? tableArticulos.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            : tableArticulos
                          ).map((row) => (
                            <StyledTableRow key={row.id}>
                              <StyledTableCell align="left">{row.id}</StyledTableCell>
                              <StyledTableCell component="th" scope="row">
                                {row.producCodigo}
                              </StyledTableCell>
                              <StyledTableCell align="left">{row.producDesccorta}</StyledTableCell>
                              <StyledTableCell align="left">{row.umedida}</StyledTableCell>
                              <StyledTableCell align="left">{row.marca}</StyledTableCell>
                              <StyledTableCell align="left">{row.presentacion}</StyledTableCell>
                              {/* <StyledTableCell align="left">{row.segmento}</StyledTableCell> */}
                              <StyledTableCell align="left">{row.fabricante}</StyledTableCell>
                              <StyledTableCell align="left">
                                <TextField
                                  id="standard-required" defaultValue={row.cantidad}
                                  type="text"
                                  autoComplete='off'
                                  inputProps={{ maxLength: 2 }}
                                  onKeyPress={(e) => validaNumeros(e)}
                                  onChange={(event, val) => {
                                    updateValueRow(row.id, event.target.value);
                                  }}
                                  InputLabelProps={{
                                    shrink: true,
                                  }}
                                  helperText={ row.error ? "Subunidad Incorrecta":"" }
                                  error={row.error}
                                /></StyledTableCell>
                                <StyledTableCell align="left">
                                <TextField
                                  id="standard-required" defaultValue={row.cantidad2}
                                  type="text"
                                  autoComplete='off'
                                  inputProps={{ maxLength: 8 }}
                                  onKeyPress={(e) => validaNumeros(e)}
                                  onChange={(event, val) => {
                                    updateValueRow2(row.id, event.target.value);
                                  }}
                                  InputLabelProps={{
                                    shrink: true,
                                  }}

                                /></StyledTableCell>
                              <StyledTableCell align="left"><IconButton style={{ color: '#d9534f', fontSize: 15 }} onClick={() => { eliminarItem(row) }}><DeleteIcon /></IconButton></StyledTableCell>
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
                              count={tableArticulos.length}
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


                    {/* </div> */}
                    <div className={classes.buttons}>

                      <Button variant="outlined" className={classes.button}
                        type="button"
                        onClick={cancelEntrada}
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
                    </div>
                  </Grid>
                </Card>
              }

            </Grid>

          </Form>
        )}

      </Formik>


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

export default connect(mapStateToProps, mapDispatchToProps)(Cargas)