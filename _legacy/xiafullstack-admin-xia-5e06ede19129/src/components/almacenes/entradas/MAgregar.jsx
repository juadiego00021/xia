import { Button, makeStyles, TextField, withStyles } from "@material-ui/core";
import Container from '@material-ui/core/Container';
import Grid from "@material-ui/core/Grid";
import Paper from '@material-ui/core/Paper';
import Typography from '@material-ui/core/Typography';
import { Form, Formik } from 'formik';
import React from "react";
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../../actions/Almacenes/Entradas/ModalEntradasAction";
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableRow from '@material-ui/core/TableRow';
import TableHead from '@material-ui/core/TableHead';
import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import FormControl from '@material-ui/core/FormControl';
import Select from '@material-ui/core/Select';
import Autocomplete from '@material-ui/lab/Autocomplete';
import DeleteIcon from '@material-ui/icons/Delete'; 
import IconButton from '@material-ui/core/IconButton';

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

const MAgregar =({ handleChange_entradas, register, productos}) => {
    
      const classes = useStyles();
      const [showPassword, setShowHide] = React.useState(false);
      const [tipo, setTipo] = React.useState('');
      const [tableArticulos, setTableArt] = React.useState([]);
      const [itemArticulo, setItemArticulo] = React.useState('');
      const [cantidad, setCantidad] = React.useState('');
      const [costo, setCosto] = React.useState('');
      const [traspaso, setTraspaso] = React.useState('');
      const [aValues, setAValues] = React.useState([]);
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
  const setItemsTable = () => {
    console.log("cantidad:"+cantidad);
    console.log("costo:"+costo);
    console.log(itemArticulo);
    setTableArt(tableArticulos.concat({
      'id':itemArticulo.id,
      'articulo':itemArticulo.articulo,
      'cantidad':cantidad,
      'costo':costo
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

      return (
       <div>
           
           <Container  component="main" maxWidth="sm">
          
          
          <Paper className={classes.paperInside}  >
            <div  >
                                        <Grid container justify="center" alignItems="center" >
                                        <Typography component="h5" variant="h6"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                                              Registrar Entrada
                                            </Typography>
                                        </Grid>
                                                              
                <Formik
                initialValues={{ codigo: '',nombre: '', tipo: '',direccion: '', cp: '', colonia: '',cantidad:'',costo:'',id:'',articulo:''}}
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
                            <Form onSubmit={handleSubmit} className={classes.form}>
                            
                                                <div>
                                               
                                                  <Grid container spacing={2} >
                                                    <Grid item xs={12} sm={6}>
                                                      <FormControl variant="outlined" className={classes.formControl} fullWidth>
                                                          <InputLabel id="umedida-label">Tipo de Entrada</InputLabel>
                                                          <Select
                                                            labelId="umedida-label"
                                                            name="umedida"
                                                            label="Unidad de Medida"
                                                            value={tipo}
                                                            onChange={handleChange2}
                                                            // onBlur={handleBlur}
                                                            margin="normal"
                                                          >
                                                            <MenuItem value="">
                                                              <em>Ninguno</em>
                                                            </MenuItem>
                                                            <MenuItem value='1'>TRASPASO</MenuItem>
                                                            <MenuItem value='2'>COMPRA</MenuItem>  
                                                            <MenuItem value='3'>DEVOLUCION</MenuItem>  
                                                            <MenuItem value='4'>OTRO</MenuItem>  
                                                          </Select>
                                                        </FormControl>
                                                  </Grid>
                                                    <Grid item xs={12} sm={6}>
                                                        
                                                        <TextField
                                                                        label="Codigo"
                                                                        name="codigo"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        autoFocus
                                                                        className={classes.textField}
                                                                        value={values.codigo}
                                                                        onChange={handleChange}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.codigo && touched.codigo) && errors.codigo}
                                                                        margin="normal"
                                                                        error={(errors.codigo && touched.codigo) && errors.codigo}
                                                                      />
                                                </Grid>
                                                    <Grid item xs={12}>
                                                        
                                                        <TextField
                                                                          label="Descripcion"
                                                                          name="nombre"
                                                                          variant="outlined"
                                                                          fullWidth
                                                                          className={classes.textField}
                                                                          value={values.nombre}
                                                                          onChange={handleChange}
                                                                          onBlur={handleBlur}
                                                                          helperText={(errors.nombre && touched.nombre) && errors.nombre}
                                                                          margin="normal"
                                                                          error={(errors.nombre && touched.nombre) && errors.nombre}
                                                                      />
                                                  </Grid>
                                                  </Grid>
                                             {/* agregar articulos  */}
                                            
                                             { tipo === '' ?
    <div>
                  <Grid container spacing={2} >
                            <Grid container justify="center" alignItems="center" >
                                <Typography variant="subtitle1"  color="primary" style={{ marginTop: '25px', marginBottom: '25px' }}>
                                  Seleccione un Tipo
                                </Typography>
                            </Grid>
                  </Grid>
    </div>
    : tipo === '1' ?
    <div>
      <Grid container spacing={2} >
                            <Grid container justify="center" alignItems="center" >
                                <Typography variant="subtitle1"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                                  Busqueda por Traspaso
                                </Typography>
                            </Grid>
                            {/* <Grid item xs={12}  >
                          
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
                                  
                                  </Grid> */}
                            <Grid item xs={12}>
                                
                                <TextField
                                                  label="Taspaso"
                                                  name="traspaso"
                                                  variant="outlined"
                                                  fullWidth
                                                  className={classes.textField}
                                                  value={traspaso}
                                                  onChange={(val)=>{
                                                    //cantidad,costo,id,articulo
                                                    //console.log(val.target.value)
                                                    setTraspaso(val.target.value);
                                                  }}
                                                  onBlur={(val)=>{
                                                    //cantidad,costo,id,articulo
                                                    //setCantidad(val.target.value);
                                                    setTraspaso(val.target.value);
                                                  }}
                                                  // helperText={(errors.cp && touched.cp) && errors.cp}
                                                  margin="normal"
                                                  // error={(errors.cp && touched.cp) && errors.cp}
                                              />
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
                            <Grid container justify="center" alignItems="center" >
                                <Button  variant="outlined" className={classes.button} 
                                    type="button"
                                    onClick={setItemsTable2}
                                    style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff', width: '50%' }}
                                    >
                                      Buscar
                                    </Button>
                            </Grid>   
                          </Grid>
    </div>
    :
    <div>
      <Grid container spacing={2} >
                            <Grid container justify="center" alignItems="center" >
                                <Typography variant="subtitle1"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                                  Agregar articulo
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
                          </Grid>
                            <Grid container justify="center" alignItems="center" >
                                <Button  variant="outlined" className={classes.button} 
                                    type="button"
                                    onClick={setItemsTable}
                                    style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff', width: '50%' }}
                                    >
                                      Agregar
                                    </Button>
                            </Grid>   
                          </Grid>
    </div>
}                    
                          
                        
                                                </div>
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
                                                                                          <StyledTableRow key={row.id_articulo}>
                                                                                            <StyledTableCell align="center">{row.id}</StyledTableCell>
                                                                                            <StyledTableCell component="th" scope="row">
                                                                                              {row.articulo}
                                                                                            </StyledTableCell>
                                                                                            <StyledTableCell align="center">{row.cantidad}</StyledTableCell>
                                                                                            <StyledTableCell align="center">{row.costo}</StyledTableCell>
                                                                                            <StyledTableCell align="center"><IconButton style={{ color: '#d9534f',fontSize: 15 }} ><DeleteIcon /></IconButton></StyledTableCell>
                                                                                          </StyledTableRow>
                                                                                        ))}
                                                                                      </TableBody>
                                                                                    </Table>
                                                                                  </TableContainer>
                                                  </Grid>
                                                
                                                <div className={classes.buttons}>
                                                    
                                                      <Button  variant="outlined" className={classes.button} 
                                                      type="button"
                                                      onClick={handleClose}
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
                                                
                                    
                           </Form>
                        )}
               
                </Formik>   
            
            
            </div>   
            </Paper>  
                    
          
      </Container>
           
       </div>
  );
}


export default connect(mapStateToProps, mapDispatchToProps)(MAgregar)