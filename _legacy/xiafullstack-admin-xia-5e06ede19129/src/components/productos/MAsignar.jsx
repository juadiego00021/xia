import { Button, makeStyles, TextField } from "@material-ui/core";
import Container from '@material-ui/core/Container';
import FormControl from '@material-ui/core/FormControl';
import Grid from "@material-ui/core/Grid";
import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import Paper from '@material-ui/core/Paper';
import Select from '@material-ui/core/Select';
import Typography from '@material-ui/core/Typography';
import { Form, Formik } from 'formik';
import React, {useEffect} from "react";
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../actions/Productos/ModalProductosAction";
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import Autocomplete from '@material-ui/lab/Autocomplete';



 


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
}));



//export default function AuthContent(props){
  const MAsignar =({ handleChange_productos, producto_selected,_get_Gpo_Impuesto, backdrop, _update,segmentos,
    marcas,
    presentacion,
    unidades,
    fabricantes,user, subunidades,
    _asignar, gpoImpuestoProducto,
    _setProductoGpoImpuesto,
    gpoimpuestos, gpoimpuestos_busqueda
  }) => {
    
      const classes = useStyles();
      const [showPassword, setShowHide] = React.useState(false);
      const [activeStep, setActiveStep] = React.useState(0);


      useEffect(() => {
        //_getProductoGpoImpuesto();
        backdrop(true);
        _get_Gpo_Impuesto();
        backdrop(false);
      }, []);
      const handleNext = () => {
        setActiveStep(activeStep + 1);
      };
    
      const handleBack = () => {
        setActiveStep(activeStep - 1);
      };
      const handleClickShowPassword = () => {
        //setValues({ ...values, showPassword: !values.showPassword });
        setShowHide(!showPassword);
      };
    
      const handleMouseDownPassword = (event) => {
        event.preventDefault();
      };

      const [age, setAge] = React.useState('');

      const handleClose = () => {
        //_setProductoGpoImpuesto();
        handleChange_productos(false);
        //setTipo(0);
      };

  // const handleChange = (event) => {
  //   setAge(event.target.value);
  // };
      
      return (
       <div>
           
           <Container  component="main" maxWidth="sm">
          
          
          <Paper className={classes.paperInside}  >
            <div  >
                                        <Grid container justify="center" alignItems="center" >
                                        <Typography component="h5" variant="h6"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                                        {gpoImpuestoProducto.length > 0 ? ' Grupo Asignado' : 'Asignar Impuesto-Grupo'}
                                            </Typography>
                                        </Grid>
                {gpoImpuestoProducto.length > 0 ?                        
                <React.Fragment>
                  <div>
                  <Grid>
                  <TableContainer component={Paper}>
                    <Table className={classes.table} size="small" aria-label="a dense table">
                      <TableHead>
                        <TableRow>
                          <TableCell align="right">Id Grupo</TableCell>
                          <TableCell>Nombre de Grupo</TableCell>
                          <TableCell align="right">Tipo Impuesto</TableCell>
                          <TableCell align="right">Porcentaje</TableCell>
                          <TableCell align="right">Descripcion Impuesto</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {gpoImpuestoProducto.map((row, i) => (
                          <TableRow key={i}>
                            <TableCell align="right">{row.idGpo}</TableCell>
                            <TableCell component="th" scope="row">
                              {row.nombreGpo}
                            </TableCell>
                            <TableCell align="right">{row.tipoImpuesto}</TableCell>
                            <TableCell align="right">{row.porcentaje}%</TableCell>
                            <TableCell align="right">{row.descripcionImp}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>                     
                                                
                  </Grid>
                                                
                                                </div>
                                               <Grid container alignItems="center" justify="space-between" style={{ marginTop: '20px' }}>
                                           <Grid item>
                                         
                                              <Button  variant="outlined" className={classes.button} 
                                                     type="button"
                                                     onClick={handleClose}
                                                     style={{ textTransform: "none", backgroundColor: '#d9534f' ,color: '#fff', width: '100%' }} 
                                                     >
                                                       Cancelar
                                                     </Button>
                                           </Grid>
                                           <Grid item>
                                         
                                                 
                                                 <Button 
                                                 variant="contained" 
                                                 type="button"
                                                 onClick={handleClose}
                                                 className={classes.button} 
                                                 style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff' }} 
                                                 >ACEPTAR</Button>
                                               
                                             
                                          </Grid>
                                       </Grid>
                </React.Fragment>                       
                :
                <React.Fragment>
                 <Formik
                 initialValues={{ 
                    idImpuestoGpoRel: '',
                    nombreGpo: '',
                   desccorta: producto_selected.producDesccorta,
                   item: producto_selected,
                  }}
                 validate={values => {
                     const errors = {};
                    
                   if (!values.desccorta) {
                       errors.desccorta = 'Campo Requerido.';
                   } 
                     if (!values.idImpuestoGpoRel) {
                         errors.idImpuestoGpoRel = 'Campo Requerido.';
                     } 
                    
                    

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
                        _asignar(values,user);
                      //  setTimeout(() => {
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
                            setFieldValue
                        }) => (
                            <Form onSubmit={handleSubmit} className={classes.form} autoComplete="off">
                                 <div>
                                      <Grid container >
                                        {/*  {(() => {
                                          switch (activeStep) {
                                          case 0:
                                              return ( */}
                                                <React.Fragment>
                                              {/*   <Grid item xs={12} sm={6}>
                                                      
                                                      <TextField
                                                                       label="Código Sku"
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
                                               </Grid>  */}
                                                <Grid item xs={12} sm={12}>
                                                      
                                                       <TextField
                                                                        label="Descripcion corta"
                                                                        name="desccorta"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        disabled
                                                                        className={classes.textField}
                                                                        value={values.desccorta}
                                                                        onChange={handleChange}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.desccorta && touched.desccorta) && errors.desccorta}
                                                                        margin="normal"
                                                                        error={(errors.desccorta && touched.desccorta) && errors.desccorta}
                                                                     />
                                                </Grid>
                                                <Grid item xs={12}>
                                                <Autocomplete
                                                                freeSolo
                                                                id="free-solo-2-demo"
                                                                disableClearable
                                                                options={gpoimpuestos.map((option) =>option.id+"-"+option.nombreGpo)}
                                                                renderInput={(params) => (
                                                                  <TextField
                                                                    {...params}
                                                                    label="Grupo Impuesto"
                                                                    name="idImpuestoGpoRel"
                                                                    margin="normal"
                                                                    variant="outlined"
                                                                    className={classes.textField}
                                                                    InputProps={{ ...params.InputProps, type: 'search' }}
                                                                    helperText={(errors.idImpuestoGpoRel && touched.idImpuestoGpoRel) && errors.idImpuestoGpoRel}
                                                                    error={(errors.idImpuestoGpoRel && touched.idImpuestoGpoRel) && errors.idImpuestoGpoRel}
                                                                  />
                                                                )}
                                                                onChange={(event,val) =>{ 
                                                                  const listValues = val.split('-')
                                                                  setFieldValue("idImpuestoGpoRel", listValues.length > 0 ?listValues[0] : '');
                                                                  setFieldValue("nombreGpo", listValues.length > 0 ?listValues[1] : '');}}
                                                              />
                                                      {/* <TextField
                                                        name="idImpuestoGpoRel"
                                                        label="Id Impuesto Gpo Rel"
                                                        variant="outlined"
                                                        fullWidth
                                                        className={classes.textField}
                                                        value={values.idImpuestoGpoRel}
                                                        onChange={handleChange}
                                                        onBlur={handleBlur}
                                                        helperText={(errors.idImpuestoGpoRel && touched.idImpuestoGpoRel) && errors.idImpuestoGpoRel}
                                                        margin="normal"
                                                        error={(errors.idImpuestoGpoRel && touched.idImpuestoGpoRel) && errors.idImpuestoGpoRel}
                                                      /> */}
                                                    </Grid>
                                                   {/*  <Grid item xs={12} sm={6}>
                                                      
                                                       <TextField
                                                                        label="Codigo de Barras"
                                                                        name="codbarras"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        className={classes.textField}
                                                                        value={values.codbarras}
                                                                        onChange={handleChange}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.codbarras && touched.codbarras) && errors.codbarras}
                                                                        margin="normal"
                                                                        error={(errors.codbarras && touched.codbarras) && errors.codbarras}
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
                                                            value={values.umedida}
                                                            onChange={handleChange}
                                                            onBlur={handleBlur}
                                                            helperText={(errors.umedida && touched.umedida) && errors.umedida}
                                                            margin="normal"
                                                            error={(errors.umedida && touched.umedida) && errors.umedida}
                                                          >
                                                            <MenuItem value="">
                                                              <em>Ninguno</em>
                                                            </MenuItem>
                                                            {unidades.map((row) => (
                                                              <MenuItem value={row.id}>{row.proundDescripcion}</MenuItem>  
                                                            ))}
                                                          </Select>
                                                        </FormControl>
                                                        </Grid> */}
                                                    </React.Fragment>
                                         
                                        
                                      </Grid>
                                                
                                                 </div>
                                                <Grid container alignItems="center" justify="space-between" style={{ marginTop: '20px' }}>
                                            <Grid item>
                                          
                                               <Button  variant="outlined" className={classes.button} 
                                                      type="button"
                                                      onClick={handleClose}
                                                      style={{ textTransform: "none", backgroundColor: '#d9534f' ,color: '#fff', width: '100%' }} 
                                                      >
                                                        Cancelar
                                                      </Button>
                                            </Grid>
                                            <Grid item>
                                          
                                                  
                                                  <Button 
                                                  variant="contained" 
                                                  type="submit" 
                                                  className={classes.button} 
                                                  style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff' }} 
                                                  disabled={isSubmitting}>GUARDAR</Button>
                                                
                                              
                                           </Grid>
                                        </Grid>
                                    
                           </Form>
                        )}
               
                 </Formik>   
                </React.Fragment>}
            </div>   
            </Paper>  
                    
          
      </Container>
           
       </div>
  );
}


export default connect(mapStateToProps, mapDispatchToProps)(MAsignar)