import { Button, makeStyles, TextField } from "@material-ui/core";
import Container from '@material-ui/core/Container';
import FormControl from '@material-ui/core/FormControl';
import Grid from "@material-ui/core/Grid";
import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import Paper from '@material-ui/core/Paper';
import Select from '@material-ui/core/Select';
import InputAdornment from '@material-ui/core/InputAdornment';
import Typography from '@material-ui/core/Typography';
import { Form, Formik } from 'formik';
import React, { useEffect } from 'react';
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../../actions/Productos/precios/ModalPreciosAction";
import Divider from '@material-ui/core/Divider';
import Autocomplete from '@material-ui/lab/Autocomplete';


import PropTypes from 'prop-types';
//import { makeStyles } from '@material-ui/core/styles';
import AppBar from '@material-ui/core/AppBar';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
//import Typography from '@material-ui/core/Typography';
import Box from '@material-ui/core/Box';

//import InputLabel from '@material-ui/core/InputLabel';
import FormHelperText from '@material-ui/core/FormHelperText';
//import FormControl from '@material-ui/core/FormControl';
//import Select from '@material-ui/core/Select';
import AddCircleOutlineIcon from '@material-ui/icons/AddCircleOutline';
import IconButton from '@material-ui/core/IconButton';
import Tooltip from '@material-ui/core/Tooltip';
import DeleteIcon from '@material-ui/icons/Delete';

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`scrollable-auto-tabpanel-${index}`}
      aria-labelledby={`scrollable-auto-tab-${index}`}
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

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.any.isRequired,
  value: PropTypes.any.isRequired,
};

function a11yProps(index) {
  return {
    id: `scrollable-auto-tab-${index}`,
    'aria-controls': `scrollable-auto-tabpanel-${index}`,
  };
}
 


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
  minWidth: 200,
},
selectEmpty: {
  marginTop: theme.spacing(2),
},
root: {
  flexGrow: 1,
  width: '100%',
  backgroundColor: theme.palette.background.paper,
},
formControl: {
  margin: theme.spacing(1),
  minWidth: 120,
},
selectEmpty: {
  marginTop: theme.spacing(2),
},

}));



//export default function AuthContent(props){
  const MAgregarMayoreo =({ handleChange_precios, register,user, productos,productos_precio_selected, backdrop }) => {
    
      const classes = useStyles();
      const [showPassword, setShowHide] = React.useState(false);
      const [activeStep, setActiveStep] = React.useState(0);
      const [product_selected, setProductSelected] = React.useState();
      const [rows, setRows] = React.useState([defaultState]);

      const [value, setValue] = React.useState(0);


      const [state, setState] = React.useState({
        age: '',
        name: 'hai',
      });

  const handleChangeTab = (event, newValue) => {
    setValue(newValue);
  };


      const handleNext = () => {
        setActiveStep(activeStep + 1);
      };
    
      const handleBack = () => {
        setActiveStep(activeStep - 1);
      };

      useEffect(() => {
        backdrop(false);
        //_get_productos_precio();
        //backdrop(false);
      }, []);
      
      const handleClickShowPassword = () => {
        //setValues({ ...values, showPassword: !values.showPassword });
        setShowHide(!showPassword);
      };
    
      const handleMouseDownPassword = (event) => {
        event.preventDefault();
      };

      const [age, setAge] = React.useState('');

      const handleClose = () => {
        handleChange_precios(false);
        //setTipo(0);
      };
  // const handleChange = (event) => {
  //   setAge(event.target.value);
  // };

  // const busqueda = (e) => {
  //   //setBusqueda(e.target.value)
  //   //console.log('Busqueda:'+e.target.value);
  //   //  console.log(valBusqueda)
  //   if (e.key === 'Enter') {
  //     console.log('Busqueda:'+e.target.value);
  //     //console.log(valBusqueda)
  //     //get_Articulos_by_desc(e.target.value)
  //     //history.push('/busqueda');
  //   }
  // }


  /** add rows **/
  const getInput = (event,val) => {
    console.log(val);
    setProductSelected(val)
}

const handleOnChange = (index, name, value) => {
  const copyRows = [...rows];
  copyRows[index] = {
    ...copyRows[index],
    [name]: value
  };
  setRows(copyRows);
};

const handleOnAdd = () => {
  setRows(rows.concat(defaultState));
};

const handleOnRemove = index => {
  const copyRows = [...rows];
  copyRows.splice(index, 1);
  setRows(copyRows);
};

      
      return (
       <div>
           
         <Container  component="main" maxWidth="sm">
          
          
          <Paper className={classes.paperInside}  >
            <div  >
                                        <Grid container justify="center" alignItems="center" >
                                        <Typography component="h5" variant="h6"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                                               Registrar Precio Mayoreo de Articulo {productos_precio_selected.producCodigo } 
                                            </Typography>
                                        </Grid>

   
                                      <div>
                                      <Grid container >
                                      <div className={classes.root}>
{/*       <AppBar position="static" color="default">
        <Tabs
          value={value}
          onChange={handleChangeTab}
          indicatorColor="primary"
          textColor="primary"
          variant="scrollable"
          scrollButtons="auto"
          aria-label="scrollable auto tabs example"
        >
          <Tab label="Precio Regular" {...a11yProps(0)} />
          <Tab label="Precio Promocion" {...a11yProps(1)} />
          {/* <Tab label="Item Three" {...a11yProps(2)} />
          <Tab label="Item Four" {...a11yProps(3)} />
          <Tab label="Item Five" {...a11yProps(4)} />
          <Tab label="Item Six" {...a11yProps(5)} />
          <Tab label="Item Seven" {...a11yProps(6)} /> 
        </Tabs>
      </AppBar>
      <TabPanel value={value} index={0}> */}
        
    {/*   <React.Fragment> */}

      
      {rows.map((row, index) => (
        <Row
          {...row}
          onChange={(name, value) => handleOnChange(index, name, value)}
          onRemove={() => handleOnRemove(index)}
          key={index}
        />
      ))}
      {/* <button onClick={handleOnAdd}>Agregar</button> */}
      <Tooltip title="Agregar" arrow>
                        <IconButton  aria-label="add"  onClick={()=> handleOnAdd()} style={{ color: '#5cb85c' }}>
                          <AddCircleOutlineIcon />
                        </IconButton>
                        </Tooltip>
    



    </div>
                                      </Grid>

                                                
                                                </div>
                                                <Grid container alignItems="center" justify="space-between" style={{ marginTop: '20px' }}>
                                            <Grid item>
                                            
                                              
                                               <Button  variant="outlined" className={classes.button} 
                                                      type="button"
                                                      onClick={handleClose}
                                                      style={{ textTransform: "none", backgroundColor: '#d9534f' ,color: '#fff', width: '100%' }} 
                                                      >
                                                        CANCELAR
                                                      </Button>
                                            </Grid>
                                            <Grid item>
                                           
                                                  
                                                  <Button 
                                                  variant="contained" 
                                                  /* type="submit"  */
                                                  onClick={handleClose}
                                                  className={classes.button} 
                                                  style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff' }} 
                                                  /* disabled={isSubmitting} */
                                                  >GUARDAR</Button>
                                                
                                             
                                           </Grid>
                                        </Grid>
                                                {/* <div className={classes.buttons}>
                                                    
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
                                                  </div> */}
                                                {/* <Grid container spacing={2} alignItems="center">
                                                <Grid item xs={12} sm={6} alignContent="center" alignItems="center">
                                                    <Button variant="contained"  type="button"   style={{ textTransform: "none", backgroundColor: '#d9534f' ,color: '#fff', width: '100%' }} >Cancelar</Button>    
                                                      
                                                </Grid >
                                                <Grid item xs={12} sm={6} alignContent="center" alignItems="center">
                                                    <Button variant="contained"  type="submit"    style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff', width: '100%' }} >Guardar</Button>  
                                                </Grid>
                                                </Grid> */}
                                                
                                      {/* <Grid container justify="center" style={{ marginTop: '20px', paddingBottom: '20px' }}>
                                      <Button variant="contained" type="submit" color="primary" size="large" style={{ textTransform: "none", color: '#fff' }} >Registrarse</Button>
                                        </Grid> */}
                                    
                {/*            </Form>
                        )}
               
                </Formik>    */}
            </div>   
            </Paper>  
                    
          
      </Container>
           
       </div>
  );
}


const defaultState = {
  nombre: "",
  email: "",
  telefono: "",
  area: ""
};

function Row({ onChange, onRemove, nombre, email, telefono, area }) {
  return (
    <Grid item xs={12} sm={12}>
      {/* <Grid item xs={4} sm={4}> */}
      <TextField
         label="Precio Mayorista"
         name="nombre"
         variant="outlined"
         //width="50%"
         size="small"
         style={{ width: '33%',
          padding: '5px'}}
          autoComplete="off"
         //className={classes.textField}
         //value={values.pdesc}
         //onChange={handleChange}
         //onBlur={handleBlur}
         //helperText={(errors.pdesc && touched.pdesc) && errors.pdesc}
         margin="normal"
         //error={(errors.pdesc && touched.pdesc) && errors.pdesc}
      />
    {/*   </Grid>
      <Grid item xs={4} sm={4}> */}
    {/*   <input
        value={nombre}
        onChange={e => onChange("nombre", e.target.value)}
        placeholder="Nombre del contacto"
      /> */}
      <TextField
         label="Cantidad Minima"
         name="nombre"
         variant="outlined"
         //width="30%"
         autoComplete="off"
         size="small"
         style={{ width: '33%',
          padding: '5px'}}
         //className={classes.textField}
         //value={values.pdesc}
         //onChange={handleChange}
         //onBlur={handleBlur}
         //helperText={(errors.pdesc && touched.pdesc) && errors.pdesc}
         margin="normal"
         //error={(errors.pdesc && touched.pdesc) && errors.pdesc}
      />
    {/*   </Grid>
      <Grid item xs={4} sm={4}> */}
         <FormControl variant="outlined" 
         style={{  padding: '5px', marginTop: '12px'}}
         size="small"
         //className={classes.formControl} 
         //</Grid>style={{margin: '16px 0 0 0'}}
         >
        <InputLabel htmlFor="outlined-age-native-simple">UNIDAD</InputLabel>
        <Select
          native
          //value={state.age}
          //onChange={handleChange}
          label="Age"
          
          style={{  padding: '5px'}}
          //className={classes.textField}
          inputProps={{
            name: 'age',
            id: 'outlined-age-native-simple',
          }}
        >
          <option aria-label="None" value="" />
          <option value={10}>PIEZA</option>
          <option value={20}>CAJA</option>
          <option value={30}>UNIDAD</option>
        </Select>
      </FormControl>
   {/*    </Grid> */}
     {/*  <input
        placeholder="Email"
        value={email}
        onChange={e => onChange("email", e.target.value)}
      />
      <input
        placeholder="Teléfono"
        value={telefono}
        onChange={e => onChange("telefono", e.target.value)}
      />
      <input
        placeholder="Área o Sector"
        value={area}
        onChange={e => onChange("area", e.target.value)}
      /> */}
      {/* <button onClick={onRemove}>Eliminar</button> */}
      <Tooltip title="Eliminar" arrow
      
      >
                        <IconButton  aria-label="delete"  onClick={()=> onRemove()} style={{ color: '#d9534f', marginTop: '12px' }}>
                          <DeleteIcon  />
                        </IconButton>
                        </Tooltip>
      
      </Grid>
  );
}

export default connect(mapStateToProps, mapDispatchToProps)(MAgregarMayoreo)