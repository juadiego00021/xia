import { Button, makeStyles } from "@material-ui/core";
import Container from '@material-ui/core/Container';
import Grid from "@material-ui/core/Grid";
import Paper from '@material-ui/core/Paper';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableRow from '@material-ui/core/TableRow';
import Typography from '@material-ui/core/Typography';
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../actions/Productos/ModalProductosAction";
import { filtracionPorID  } from "./../../Utils/Utils";



 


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
    padding:  theme.spacing(0,2,0,2)
  }
}));



//export default function AuthContent(props){
  const MDetalles =({ handleChange_productos, producto_selected, segmentos, marcas, presentacion, unidades, fabricantes,subunidades,producFactconver1 }) => {
    const [descSegmento, setSegmento ] = React.useState("");
    const [descMarca, setMarca ] = React.useState("");
    const [descPresentacion, setPresentacion ] = React.useState("");
    const [descUnidad, setUnidad ] = React.useState("");
    const [descFabricante, setFabricante ] = React.useState("");
    const [descSubunidades, setSubunidades ] = React.useState("");
    const [descFactor, setFactor ] = React.useState("");
    
    
    
    useEffect(() => {
      //segmento
     // let _segmento = filtracionPorID(segmentos,'id',producto_selected.idSegmento);
//      setSegmento(_segmento !== [] ? _segmento[0].prosegDescripcion : "" ); 
      //marca
      let _marca = filtracionPorID(marcas,'id',producto_selected.idMarca);
      setMarca(_marca !== [] ? _marca[0].promarDescripcion : "" ); 
      //presentacion
      let _presentacion = filtracionPorID(presentacion,'id',producto_selected.idPresentacion);
      setPresentacion(_presentacion !== [] ? _presentacion[0].propreDescripcion : "" ); 
      //unidad
      let _unidad = filtracionPorID(unidades,'id',producto_selected.idUnidadMedida);
      setUnidad(_unidad !== [] ? _unidad[0].proundDescripcion : "" ); 
      //fabricante
      let _fabricante = filtracionPorID(fabricantes,'id',producto_selected.idFabricante);
      setFabricante(_fabricante !== [] ? _fabricante[0].profteDescripcion : "" ); 
      //subunidad
      let _subUnidad = filtracionPorID(subunidades,'id',producto_selected.idSubUnidadMedida);
      setSubunidades(_subUnidad !== [] ? _subUnidad[0].proundDescripcion : "" ); 
      //factor
      //let _factor = filtracionPorID(producFactconver1,'id',producto_selected.producFactconver1);
      //setFactor(_factor !== [] ? _factor[0].proundDescripcion : "" ); 
      }, []);
      


      const classes = useStyles();
      const [showPassword, setShowHide] = React.useState(false);
      
      const handleClickShowPassword = () => {
        //setValues({ ...values, showPassword: !values.showPassword });
        setShowHide(!showPassword);
      };
    
      const handleMouseDownPassword = (event) => {
        event.preventDefault();
      };

      const [age, setAge] = React.useState('');

      const handleClose = () => {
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
                                              Detalles del Producto {producto_selected.id_store}
                                            </Typography>
                                            <TableContainer component={Paper} className={classes.table}>
                                              <Table className={classes.table} size="small" aria-label="a dense table">
                                                {/* <TableHead>
                                                  <TableRow>
                                                    <TableCell>Dessert (100g serving)</TableCell>
                                                    <TableCell align="right">Calories</TableCell>
                                                  </TableRow>
                                                </TableHead> */}
                                                <TableBody>
                                                <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        ID
                                                      </TableCell>
                                                      <TableCell align="right">{producto_selected.id}</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                      Código Sku
                                                      </TableCell>
                                                      <TableCell align="right">{producto_selected.producCodigo}</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Codigo de Barras
                                                      </TableCell>
                                                      <TableCell align="right">{producto_selected.producCodbarras}</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Desc Corta
                                                      </TableCell>
                                                      <TableCell align="right">{producto_selected.producDesccorta}</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Descripcion Larga
                                                      </TableCell>
                                                      <TableCell align="right">{producto_selected.producDescripcion}</TableCell>
                                                    </TableRow>
                                                    
                                                     <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Fabricante
                                                      </TableCell>
                                                      <TableCell align="right">{ 
                                                      descFabricante
                                                    }</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Marca
                                                      </TableCell>
                                                      <TableCell align="right">{
                                                      descMarca
                                                      }</TableCell>
                                                    </TableRow>

                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Presentacion
                                                      </TableCell>
                                                      <TableCell align="right">{
                                                      descPresentacion
                                                      }</TableCell>
                                                    </TableRow>
                                                    {/* <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Segmento
                                                      </TableCell>
                                                      <TableCell align="right">{
                                                        descSegmento                                                      }</TableCell>
                                                    </TableRow> */}
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Unidad Medida
                                                      </TableCell>
                                                      <TableCell align="right">{
                                                       descUnidad
                                                      }</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                       Factor de conversion
                                                      </TableCell>
                                                      <TableCell align="right">{
                                                       producto_selected.producFactconver1
                                                      }</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Sub Unidad
                                                      </TableCell>
                                                      <TableCell align="right">{
                                                       descSubunidades
                                                      }</TableCell>
                                                    </TableRow>
                                                    


                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Usuario creacion
                                                      </TableCell>
                                                      <TableCell align="right">{producto_selected.sUsuario}</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Fecha Creacion
                                                      </TableCell>
                                                      <TableCell align="right">{producto_selected.sFecha}</TableCell>
                                                    </TableRow>
                                                  
                                                </TableBody>
                                              </Table>
                                            </TableContainer>
                                            <div className={classes.buttons}>
                                                    
                                                      {/* <Button  variant="outlined" className={classes.button} 
                                                      type="button"
                                                      onClick={handleClose}
                                                      style={{ textTransform: "none", backgroundColor: '#d9534f' ,color: '#fff', width: '100%' }} 
                                                      >
                                                        Cancelar
                                                      </Button> */}
                                                    
                                                    <Button
                                                      variant="contained"
                                                      type="button"
                                                      onClick={handleClose}
                                                      style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff', width: '100%' }}
                                                      className={classes.button}
                                                    >
                                                      Aceptar
                                                    </Button>
                                                  </div>
                                        </Grid>
                                        
                                       
 
            </div>   
            </Paper>  
                    
          
      </Container>
           
       </div>
  );
}


export default connect(mapStateToProps, mapDispatchToProps)(MDetalles)