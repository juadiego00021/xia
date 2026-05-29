import React from "react";
import PropTypes from 'prop-types';
//import { makeStyles } from '@material-ui/core/styles';
import { Button, makeStyles, TextField, withStyles } from "@material-ui/core";
import Typography from '@material-ui/core/Typography';
import Grid from '@material-ui/core/Grid';
import Card from '@material-ui/core/Card';
import CardActionArea from '@material-ui/core/CardActionArea';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import Hidden from '@material-ui/core/Hidden';
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../../actions/Almacenes/Entradas/ModalEntradasAction";
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableRow from '@material-ui/core/TableRow';
import TableHead from '@material-ui/core/TableHead';
import InputLabel from '@material-ui/core/InputLabel';
import Paper from '@material-ui/core/Paper';
import DeleteIcon from '@material-ui/icons/Delete'; 
import IconButton from '@material-ui/core/IconButton';
//import Typography from '@material-ui/core/Typography';
import { Form, Formik } from 'formik';
import Autocomplete from '@material-ui/lab/Autocomplete';
import MenuItem from '@material-ui/core/MenuItem';
import FormControl from '@material-ui/core/FormControl';
import Select from '@material-ui/core/Select';

const useStyles = makeStyles(theme => ({
  loginBtn:{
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
    tab:{
      color : "#fff"
    },
margin: {
    margin:  theme.spacing(1)
},
padding: {
    padding:  theme.spacing(1)
},
paperInside:{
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
  padding:  theme.spacing(0,1,0,1)
},
textField2:{
  margin: theme.spacing(3, 1, 2,1),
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
  padding:  theme.spacing(1,2,0,1),
  margin: theme.spacing(1),
  minWidth: 120,
},
selectEmpty: {
  marginTop: theme.spacing(2),
},
table:{
  padding:  theme.spacing(0,2,1,2),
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
  table:{
    padding:  theme.spacing(0,2,1,2),
    boxShadow: theme.shadows[0],
  }
}));

const StyledTableCell = withStyles((theme) => ({
  head: {
    backgroundColor: '#5B676C',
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

const MAgregar2 =({ handleChange_entradas, register, productos, unidades, setShowHideTable, almacenes}) => {
  const [showPassword, setShowHide] = React.useState(false);
  const [tipo, setTipo] = React.useState('');
  const [tableArticulos, setTableArt] = React.useState([]);
  const [itemArticulo, setItemArticulo] = React.useState('');
  const [cantidad, setCantidad] = React.useState('');
  const [costo, setCosto] = React.useState('');
  const [unidadm, setUnidadM] = React.useState('');
  const [unidadm_desc, setUnidadM_desc] = React.useState('');
  const [traspaso, setTraspaso] = React.useState('');
  const [aValues, setAValues] = React.useState([]);
  const [almOrigen, setalmOrigen] = React.useState([]);
  const [almDestino, setalmDestino] = React.useState([]);
  

  const classes = useStyles();

  const handleClickShowPassword = () => {
    //setValues({ ...values, showPassword: !values.showPassword });
    setShowHide(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const [age, setAge] = React.useState('');

  const handleClose = () => {
    handleChange_entradas(false);
    //setTipo(0);
  };
const handleChange2 = (event) => {
//setAge(event.target.value);
setTableArt([]);
setTipo(event.target.value);
console.log(event.target.value);
};

const handleChangeUnidad = (event) => {
  //setAge(event.target.value);
  //setTableArt([]);
  setUnidadM(event.target.value);
  var text = unidades.filter(function(e) {
    return e['id'] == event.target.value;
  // console.log(e['id'] + " -"+event.target.value )
   //return e['id'].toLowerCase().indexOf(event.target.value.toLowerCase()) !== -1;
 });
 console.log(text[0].proundDescripcion);
 setUnidadM_desc(text[0].proundDescripcion);
  //console.log(unidades.filter(function(e) {
     //  return e['id'] == event.target.value;
     // console.log(e['id'] + " -"+event.target.value )
      //return e['id'].toLowerCase().indexOf(event.target.value.toLowerCase()) !== -1;
   // }));
  //setUnidadM_desc(unidades.filter(function(e) {
    //   return e['id'] == event.target.value;
     // console.log(e['id'] + " -"+event.target.value )
      //return e['id'].toLowerCase().indexOf(event.target.value.toLowerCase()) !== -1;
    //}));
  //setUnidadM(
    //{
      // 'id':event.target.value,
      // 'desc':unidades.filter(function(e) {
      //   return e['id'] == event.target.value;
        //console.log(e['id'] + " -"+event.target.value )
        //return e['id'].toLowerCase().indexOf(event.target.value.toLowerCase()) !== -1;
      //})
   // }
    //);
 console.log(unidadm);
  //    let index = event.target.selectedIndex;
   // console.log(event.target.options[index].text);
  };
const setItemsTable = () => {
console.log("cantidad:"+cantidad);
console.log("costo:"+costo);
console.log(itemArticulo);
setTableArt(tableArticulos.concat({
  'id':itemArticulo.id,
  'articulo':itemArticulo.articulo,
  'cantidad':cantidad,
  'unidad_id':unidadm.id,
  'unidad_desc':unidadm_desc,
}));
setItemArticulo('');
setCantidad('');
setCosto('');
setAValues('');
//setAge(event.target.value);
//setTipo(event.target.value);
//console.log(event.target.value);
};
const setItem = (value) => {
setItemArticulo(value);
//setAge(event.target.value);
//setTipo(event.target.value);
console.log(value);
};

const eliminarItem = (value) =>{
console.log(value)
      setTableArt([]);
    const filtredData = tableArticulos.filter(item => item.id !== value.id);
    console.log(filtredData);
    setTableArt(filtredData);
    //setTableArt(tableArticulos.concat(filtredData));
  // tableArticulos.forEach(function(currentValue, index, arr){
  // if(tableArticulos[index].id==value.id){
  //     //tableArticulos.splice(index, index);     
  //     console.log("elimina"+index)

  //  }
  // })
}
const setItemsTable2 = () => {

setTableArt(tableArticulos.concat({
  'id':1,
  'articulo':'Articulo 1',
  'cantidad':10,
  'costo':50.00
},
{
  'id':2,
  'articulo':'Articulo 2',
  'cantidad':20,
  'costo':60.00
}
));
setItemArticulo('');
setCantidad('');
setCosto('');
setAValues('');
//setAge(event.target.value);
//setTipo(event.target.value);
//console.log(event.target.value);
};

const cancelEntrada=()=>{
  //this.props.showAddEntradas(false);
  setShowHideTable(true);
}


      return (
       
           
           <Formik
                initialValues={{  tipo: '',codigo: '',descripcion: '', almacen:''}}
                    validate={values => {
                        const errors = {};
                        if (!values.codigo) {
                          errors.codigo = 'Campo Requerido.';
                       } else if (!/^[A-Z0-9]{2,}$/i.test(values.codigo)) {
                         errors.codigo = 'Solo letras y Numeros.';
                         }

                        if (!values.nombre) {
                            errors.nombre = 'Campo Requerido.';
                        } 
                        if (!values.tipo) {
                            errors.tipo = 'Campo Requerido.';
                        } 
                        if (!values.direccion) {
                            errors.direccion = 'Campo Requerido.';
                        } 
                        if (!values.cp) {
                          errors.cp = 'Campo Requerido.';
                      } else if (!/^[0-9]{4,}$/i.test(values.cp)) {
                        errors.cp = 'Solo Numeros o codigo Incorrecto';
                        }
                      if (!values.colonia) {
                          errors.colonia = 'Campo Requerido.';
                      } 

                        // if (!values.email) {
                        // errors.email = 'Campo Requerido';
                        // } else if (
                        // !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
                        // ) {
                        // errors.email = 'e-mail Invalido.';
                        // }
                        // if (!values.password) {
                        //     errors.password = 'Campo Requerido.';
                        // } 
                        // if (!values.confirmpassword) {
                        //   errors.confirmpassword = 'Campo Requerido.';
                        // } else if ( values.password !== values.confirmpassword){
                        //   errors.confirmpassword = 'Password no coincidente.';
                        // }
                        
                        

                        return errors;
                    }}
                    onSubmit={(values, { setSubmitting }) => {
                        //props.isAuth();
                        //sign_in();}
                        //console.log(values)
                        //register(values);
                        //props.closeModal();
                        //handleNext();
                       //openAlert("Registro Exitoso");
                        //close_modal_register();
                      //  setTimeout(() => {
                        register(values);
                        console.log(values)
                       // setSubmitting(false);
                       // }, 400);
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
                    <Form onSubmit={handleSubmit} >
                      <Grid container spacing={2}>
                      <Grid item xs={12} md={6}>
                      <Card className={classes.card}>

                                  <Grid container  >
                                  <Grid container justify="center" alignItems="center" >
                                      <Typography variant="h6"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                                        1.- Datos de Carga
                                      </Typography>
                                  </Grid>
                                                          <Grid item xs={12} sm={6}>
                                                            <FormControl variant="outlined" className={classes.formControl} fullWidth>
                                                                <InputLabel id="umedida-label">Tipo de Carga</InputLabel>
                                                                <Select
                                                                  labelId="umedida-label"
                                                                  name="tipo"
                                                                  label="Tipo Entrada"
                                                                  value={tipo}
                                                                  autoFocus
                                                                  onChange={handleChange2}
                                                                  // onBlur={handleBlur}
                                                                  margin="normal"
                                                                >
                                                                  <MenuItem value="">
                                                                    <em>Ninguno</em>
                                                                  </MenuItem>
                                                                  {/* <MenuItem value='1'>TRASPASO</MenuItem> */}
                                                                  <MenuItem value='1'>COMPRA</MenuItem>  
                                                                  <MenuItem value='2'>DEVOLUCION</MenuItem>  
                                                                  <MenuItem value='3'>OTRO</MenuItem>  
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
                                                                              helperText={(errors.codigo && touched.codigo) && errors.codigo}
                                                                              margin="normal"
                                                                              error={(errors.codigo && touched.codigo) && errors.codigo}
                                                                            />
                                                      </Grid>
                                                      <Grid item xs={12} sm={6}  >
                                                 
                                                        <Autocomplete
                                                                  freeSolo
                                                                  id="almacen-origen"
                                                                  disableClearable
                                                                  value={almOrigen}
                                                                  options={almacenes.map((option) =>option.id_store+"-"+option.description)}
                                                                  renderInput={(params) => (
                                                                    <TextField
                                                                      {...params}
                                                                      label="Almacen Origen"
                                                                      name="almorigen"
                                                                      margin="normal"
                                                                      variant="outlined"
                                                                      className={classes.textField}
                                                                      InputProps={{ ...params.InputProps, type: 'search' }}
                                                                      // helperText={(errors.desccorta && touched.desccorta) && errors.desccorta}
                                                                      // error={(errors.desccorta && touched.desccorta) && errors.desccorta}
                                                                    />
                                                                  )}
                                                                  onChange={(event,val) =>{ 
                                                                    setalmOrigen(val);
                                                                    const listValues = val.split('-');
                                                                    // setItem({
                                                                    //   'id':listValues.length > 0 ?listValues[0] : '',
                                                                    //   'almacen':listValues.length > 0 ?listValues[1] : ''
                                                                    // })
                                                                    
                                                                    //setFieldValue("id", listValues.length > 0 ?listValues[0] : '');
                                                                    //setFieldValue("desccorta", listValues.length > 0 ?listValues[1] : '');}
                                                                    }}
                                                                />
                                                         
                                                         </Grid> 
                                                      <Grid item xs={12} sm={6}  >
                                                 
                                                        <Autocomplete
                                                                  freeSolo
                                                                  id="almacen-destino"
                                                                  disableClearable
                                                                  value={almDestino}
                                                                  options={almacenes.map((option) =>option.id_store+"-"+option.description)}
                                                                  renderInput={(params) => (
                                                                    <TextField
                                                                      {...params}
                                                                      label="Almacen Destino"
                                                                      name="almdestino"
                                                                      margin="normal"
                                                                      variant="outlined"
                                                                      className={classes.textField}
                                                                      InputProps={{ ...params.InputProps, type: 'search' }}
                                                                      // helperText={(errors.desccorta && touched.desccorta) && errors.desccorta}
                                                                      // error={(errors.desccorta && touched.desccorta) && errors.desccorta}
                                                                    />
                                                                  )}
                                                                  onChange={(event,val) =>{ 
                                                                    setalmDestino(val);
                                                                    // const listValues = val.split('-');
                                                                    // setItem({
                                                                    //   'id':listValues.length > 0 ?listValues[0] : '',
                                                                    //   'almacen':listValues.length > 0 ?listValues[1] : ''
                                                                    // })
                                                                    
                                                                    //setFieldValue("id", listValues.length > 0 ?listValues[0] : '');
                                                                    //setFieldValue("desccorta", listValues.length > 0 ?listValues[1] : '');}
                                                                    }}
                                                                />
                                                         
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
                                                        {/* <Grid item xs={12} style={{ marginTop: '4px', marginBottom: '3px' }}>
                                                              
                                                              <TextField
                                                                                label="almacen destino"
                                                                                name="almacen"
                                                                                variant="outlined"
                                                                                fullWidth
                                                                                className={classes.textField}
                                                                                value={values.almacen}
                                                                                onChange={handleChange}
                                                                                onBlur={handleBlur}
                                                                                helperText={(errors.almacen && touched.almacen) && errors.almacen}
                                                                                margin="normal"
                                                                                error={(errors.almacen && touched.almacen) && errors.almacen}
                                                                            />
                                                        </Grid> */}

                                                        </Grid>
                     </Card>
                      </Grid>
                      <Grid item xs={12} md={6}>
                      <Card className={classes.card}>
                         {/* agregar articulos  */}

                      <Grid container justify="center" alignItems="center" >
                                  <Grid container justify="center" alignItems="center" >
                                      <Typography variant="h6"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                                        2.- Agregar Articulos 
                                      </Typography>
                                  </Grid>
                                  <Grid item xs={12}  >
                                                 
                                <Autocomplete
                                          freeSolo
                                          id="free-solo-2-demo"
                                          disableClearable
                                          value={aValues}
                                          options={productos.map((option) =>option.id+"-"+option.producDesccorta)}
                                          renderInput={(params) => (
                                            <TextField
                                              {...params}
                                              label="Articulos"
                                              name="desccorta"
                                              margin="normal"
                                              variant="outlined"
                                              className={classes.textField}
                                              InputProps={{ ...params.InputProps, type: 'search' }}
                                              // helperText={(errors.desccorta && touched.desccorta) && errors.desccorta}
                                              // error={(errors.desccorta && touched.desccorta) && errors.desccorta}
                                            />
                                          )}
                                          onChange={(event,val) =>{ 
                                            setAValues(val);
                                            const listValues = val.split('-');
                                            setItem({
                                              'id':listValues.length > 0 ?listValues[0] : '',
                                              'articulo':listValues.length > 0 ?listValues[1] : ''
                                            })
                                            
                                            //setFieldValue("id", listValues.length > 0 ?listValues[0] : '');
                                            //setFieldValue("desccorta", listValues.length > 0 ?listValues[1] : '');}
                                            }}
                                        />
                                        
                                        </Grid> 
                                  <Grid item xs={12} sm={6}>
                                      
                                      <TextField
                                                        label="Cantidad"
                                                        name="cantidad"
                                                        variant="outlined"
                                                        fullWidth
                                                        className={classes.textField}
                                                        value={cantidad}
                                                        onChange={(val)=>{
                                                          //cantidad,costo,id,articulo
                                                          console.log(val.target.value)
                                                          setCantidad(val.target.value);
                                                        }}
                                                        onBlur={(val)=>{
                                                          //cantidad,costo,id,articulo
                                                          setCantidad(val.target.value);
                                                        }}
                                                        // helperText={(errors.cp && touched.cp) && errors.cp}
                                                        margin="normal"
                                                        // error={(errors.cp && touched.cp) && errors.cp}
                                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                                      <FormControl variant="outlined" className={classes.formControl} fullWidth>
                                                          <InputLabel id="umedida-label">Unidad de Medida</InputLabel>
                                                          <Select
                                                            labelId="umedida-label"
                                                            // onChange={handleChange}
                                                            name="umedida"
                                                            label="Unidad de Medida"
                                                            value={unidadm}
                                                            onChange={handleChangeUnidad}
                                                            onBlur={handleChangeUnidad}
                                                            // helperText={(errors.umedida && touched.umedida) && errors.umedida}
                                                            margin="normal"
                                                            // error={(errors.umedida && touched.umedida) && errors.umedida}
                                                          >
                                                            <MenuItem value="">
                                                              <em>Ninguno</em>
                                                            </MenuItem>
                                                            {unidades.map((row) => (
                                                              <MenuItem value={row.id}>{row.proundDescripcion}</MenuItem>  
                                                            ))}
                                                          </Select>
                                                        </FormControl>
                                  </Grid>
                                  {/* <Grid item xs={12} sm={6}>
                                      
                                      <TextField
                                                        label="Costo Total"
                                                        name="costo"
                                                        variant="outlined"
                                                        fullWidth
                                                        className={classes.textField}
                                                        value={costo}
                                                        onChange={(val)=>{
                                                          //cantidad,costo,id,articulo
                                                          setCosto(val.target.value);
                                                        }}
                                                        onBlur={(val)=>{
                                                          //cantidad,costo,id,articulo
                                                          setCosto(val.target.value);
                                                        }}
                                                        // helperText={(errors.colonia && touched.colonia) && errors.colonia}
                                                        margin="normal"
                                                        // error={(errors.colonia && touched.colonia) && errors.colonia}
                                                    />
                                </Grid> */}
                                  <Grid container justify="center" alignItems="center" style={{ marginTop: '2px', marginBottom: '2px' }} >
                                      <Button  variant="outlined" className={classes.button} 
                                          type="button"
                                          onClick={setItemsTable}
                                          style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff', width: '50%' }}
                                          >
                                            Agregar
                                          </Button>
                                  </Grid>   
                                </Grid>
                                  
                                                      
                                                      
                                          
                            

                      </Card>
                      </Grid>
                      <Grid item xs={12} md={12}>
                      <Card className={classes.card}>
                      <Grid container justify="center" alignItems="center" >
                                                            <TableContainer component={Paper} className={classes.table}>
                                                                                          <Table className={classes.table} aria-label="customized table">
                                                                                            <TableHead>
                                                                                              <TableRow>
                                                                                                <StyledTableCell align="center">Id Articulo</StyledTableCell>
                                                                                                <StyledTableCell>Articulo</StyledTableCell>
                                                                                                <StyledTableCell align="center">Cantidad</StyledTableCell>
                                                                                                <StyledTableCell align="center">Costo</StyledTableCell>
                                                                                                <StyledTableCell align="center">Quitar</StyledTableCell>
                                                                                              </TableRow>
                                                                                            </TableHead>
                                                                                            <TableBody>
                                                                                              {tableArticulos.map((row) => (
                                                                                                <StyledTableRow key={row.id}>
                                                                                                  <StyledTableCell align="center">{row.id}</StyledTableCell>
                                                                                                  <StyledTableCell component="th" scope="row">
                                                                                                    {row.articulo}
                                                                                                  </StyledTableCell>
                                                                                                  <StyledTableCell align="center">{row.cantidad}</StyledTableCell>
                                                                                                  <StyledTableCell align="center">{row.unidad_desc}</StyledTableCell>
                                                                                                  <StyledTableCell align="center"><IconButton style={{ color: '#d9534f',fontSize: 15 }} onClick={()=>{eliminarItem(row)}}><DeleteIcon /></IconButton></StyledTableCell>
                                                                                                </StyledTableRow>
                                                                                              ))}
                                                                                            </TableBody>
                                                                                          </Table>
                                                                                        </TableContainer>
                                                                                        <div className={classes.buttons}>
                                                          
                                                            <Button  variant="outlined" className={classes.button} 
                                                            type="button"
                                                            onClick={cancelEntrada}
                                                            style={{ textTransform: "none", backgroundColor: '#d9534f' ,color: '#fff', width: '100%' }} 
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
                                                      
                      {/* <CardActionArea component="a" href="#">
                        <Card className={classes.card}> */}
                          {/* <div className={classes.cardDetails}>
                            <CardContent>
                              <Typography component="h2" variant="h5">
                                
                              </Typography>
                              <Typography variant="subtitle1" color="textSecondary">
                            
                              </Typography>
                              <Typography variant="subtitle1" paragraph>
                              
                              </Typography>
                              <Typography variant="subtitle1" color="primary">
                                Continue reading...
                              </Typography>
                            </CardContent>
                          </div> */}
                          {/* <Hidden xsDown>
                            <CardMedia className={classes.cardMedia}  />
                          </Hidden> */}
                        {/* </Card>
                      </CardActionArea> */}
                      </Card>
                      </Grid>
                      </Grid>
                    </Form>
                        )}
               
                </Formik>   
          
      
       
  );
}


export default connect(mapStateToProps, mapDispatchToProps)(MAgregar2)