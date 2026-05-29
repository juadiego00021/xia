import React, { useEffect } from 'react';
import { connect } from "react-redux";

//import { mapDispatchToProps, mapStateToProps } from "./../../actions/main/OrdenAction";
import { mapDispatchToProps, mapStateToProps } from "../../../actions/Almacenes/CargasAction";
import Link from '@material-ui/core/Link';
import { makeStyles } from '@material-ui/core/styles';
import { withStyles } from '@material-ui/core/styles';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
//import Title from '../Generales/Title';
import IconButton from '@material-ui/core/IconButton';
import DeleteIcon from '@material-ui/icons/Delete';
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import PersonAddIcon from '@material-ui/icons/PersonAdd';
import PlaylistAddIcon from '@material-ui/icons/PlaylistAdd';
import Tooltip from '@material-ui/core/Tooltip';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import Divider from '@material-ui/core/Divider';
import Input from '@material-ui/core/Input';
import InputLabel from '@material-ui/core/InputLabel';
import FormHelperText from '@material-ui/core/FormHelperText';
import FormControl from '@material-ui/core/FormControl';
import InputAdornment from '@material-ui/core/InputAdornment';
import Dialog from '@material-ui/core/Dialog';
import MuiDialogTitle from '@material-ui/core/DialogTitle';
import MuiDialogContent from '@material-ui/core/DialogContent';
import MuiDialogActions from '@material-ui/core/DialogActions';
//import IconButton from '@material-ui/core/IconButton';
import CloseIcon from '@material-ui/icons/Close';
import Typography from '@material-ui/core/Typography';
import RemoveShoppingCartIcon from '@material-ui/icons/RemoveShoppingCart';
import Avatar from '@material-ui/core/Avatar';
import ImageIcon from '@material-ui/icons/Image';
//import { validaAlpha, validaNumeros, validaFloats, valida2Decimales } from "../../Utils/Validator";
//import useSound from 'use-sound';
//import clearSfx from '../../sound/button-21.mp3';
import { useTheme } from '@material-ui/core/styles';
import MobileStepper from '@material-ui/core/MobileStepper';
// import Paper from '@material-ui/core/Paper';
// import Typography from '@material-ui/core/Typography';
// import Button from '@material-ui/core/Button';
import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';
import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';
// import IconButton from '@material-ui/core/IconButton';
import Grid from "@material-ui/core/Grid";
import Paper from '@material-ui/core/Paper';
//import { getValueSplit } from "./../../Utils/Validator";
// import DeleteIcon from '@material-ui/icons/Delete';
// import Tooltip from '@material-ui/core/Tooltip';

function preventDefault(event) {
  event.preventDefault();
}

const useStyles = makeStyles((theme) => ({
  seeMore: {
    marginTop: theme.spacing(3),
  },
  margin: {
    margin: theme.spacing(1),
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
 small_row:{
  width: 120
 },
 closeButton: {
  position: 'absolute',
  right: theme.spacing(1),
  top: theme.spacing(1),
  color: theme.palette.grey[500],
},
paper: {
  marginTop: theme.spacing(8),
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
},
avatar: {
  margin: theme.spacing(1),
  backgroundColor: 'gray',
},

}));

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
  img: {
    height: 255,
    maxWidth: 400,
    overflow: 'hidden',
    display: 'block',
    width: '100%',
  },
  header_img: {
    flexWrap: 'wrap',
  },
  grow: {
    flexGrow: 1,
  },
});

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



//export default function Orden() {
  function Orden({  remove_cart, updateValue, updateValueSubUnidad, articuloscargaList, isOpenModalArtCargas, articulosEncontradosList }) {
    const theme = useTheme();
    const classes = useStyles();
//    const [play] = useSound(clearSfx);
    const [open, setOpen] = React.useState(false);
    const [rows, setRows] = React.useState([]);
    const [productoSeleccionado, setProductoSeleccionado] = React.useState([]);
    const [activeStep, setActiveStep] = React.useState(0);
    const maxSteps = productoSeleccionado.length === 0 ? 0  : productoSeleccionado.img.length;
    const [errorModal, setErrorModal] = React.useState(false);
    // useEffect(() => {
      
    //     console.log("articulos_seleccionados",articulos_seleccionados);
    //   }, []);
  
  //const [open, setOpen] = React.useState(false);

  // const handleClickOpen = () => {
  //   setOpen(true);
  // };
  // const handleClose = () => {
  //   setOpen(false);
  // };
  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const remove_item = ( value ) =>{
    //console.log("aValues", value);
   // setAValues(value);
    //var articulo = filtracionPorID(articulos,'id',value);
    //console.log("articulo", articulo);
    remove_cart(value,articuloscargaList);
//    play();
    //setAValues([]);
    focus();
  }

  const focus = () =>{
    //let opts = {view: window, bubbles: true, cancelable: true, buttons: 1};
    //let btn = document.querySelector('#btnfocus');
    let iptTxt = document.querySelector('#busqueda');
    console.log("btn", iptTxt);
    iptTxt.focus();
    //await simulateMouseClick(btn);
    //btn.dispatchEvent(new MouseEvent("click",opts));
    
  }
  
  const changeValue = async(event, row) =>{
    console.log("Event==>",event.target.value);
    //console.log(row);
    await updateValue(event.target.value, row, articuloscargaList )
    //await   updateTotales(articulos_seleccionados)
   
    //setCantidad(event.target.value);
  }

  const changeValueSubCantidad = async(event, row) =>{
    console.log("Event sub cantidad==>",event.target.value);
    console.log("row===>",row);
    
      
    
    await updateValueSubUnidad(event.target.value, row, articuloscargaList )

   
    
    //await   updateTotales(articulos_seleccionados)
   
    //setCantidad(event.target.value);
  }

  const verImg = (row) =>{
    console.log("verImg==>",row);
    setOpen(true);
    setProductoSeleccionado(row);
    //console.log(row);
    //await updateValue(event.target.value, row, articulos_seleccionados )
    //await   updateTotales(articulos_seleccionados)
   
    //setCantidad(event.target.value);
  }
  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const changeValue2 = async(event, row) =>{
    console.log("Event==>",event.target.value);
    //console.log(row);
   // await updateValue(event.target.value, row, articulos_seleccionados )
    //await   updateTotales(articulos_seleccionados)
   
    //setCantidad(event.target.value);
  }
  return (
    <React.Fragment>
      {/* <Title>Articulos Seleccionados</Title> */}
      {/* <div disableSpacing className={classes.btn_add}>
      <Tooltip title="Agregar Articulo" arrow> 
      <IconButton aria-label="delete"  size="medium" onClick={handleClickOpen}>
          <PlaylistAddIcon fontSize="inherit" className={classes.icon_btn_add} style={{fontWeight: 'bold'}} />
        </IconButton>
      </Tooltip>
      </div>  */}
      {/* <Dialog onClose={handleClose} aria-labelledby="customized-dialog-title" open={open}  maxWidth='lg'>
        <DialogTitle id="customized-dialog-title" onClose={handleClose}>
          Agregar Articulos
        </DialogTitle>
        <DialogContent dividers>
          <Typography gutterBottom>
            Aqui va toda la parte de Articulos
          </Typography>
          
          </DialogContent>
          <DialogActions>
            <Button autoFocus onClick={handleClose} color="primary">
              Seleccionar
            </Button>
          </DialogActions>
        </Dialog> */}
       {articuloscargaList.length > 0 ? 
       
       <Table size="small">
        <TableHead>
          <TableRow>
            {/* <TableCell></TableCell> */}
            <TableCell>Codigo</TableCell>
            <TableCell>Descripcion</TableCell>
            <TableCell>Cantidad Cajas</TableCell>
            <TableCell>Cantidad Piezas</TableCell>
            {/* <TableCell>Precio Cajas</TableCell>
            <TableCell>Precio Piezas</TableCell> */}
            {/* <TableCell >Descuento</TableCell> */}
            <TableCell align="right"></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          
          {articuloscargaList.map((row) => (
            
            <TableRow key={row.id}>
             {/*  <TableCell align="right">
              <Tooltip title="Ver Imagenes" arrow>
              {row.img.length === 0 ?
              <Avatar onClick={()=>verImg(row)}>
              <ImageIcon />
            </Avatar>
              
              :
              <Avatar alt=""  src={`data:image/*;base64,${row.img[0].imagenB64}`} 
              width="100" className={classes.small} onClick={()=>verImg(row)}></Avatar>
                }
                </Tooltip>
                </TableCell> */}
              <TableCell>{row.item.producCodigo}</TableCell>   
              <TableCell>{row.item.producDesccorta}</TableCell> 
               <TableCell className={classes.small_row}>
              <TextField
                  id="filled-number"
                  size="small"
                  type="text"
                  value={row.cantidad}
                 // onKeyPress={(e) => validaNumeros(e)}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  defaultValue={row.cantidad}
                  onChange={(e)=>changeValue(e, row)}
                /></TableCell>
                <TableCell className={classes.small_row}>
              <TextField
                  id="filled-number"
                  size="small"
                  type="text"
                  value={row.sub_cantidad}
                  //onKeyPress={(e) => validaNumeros(e)}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  defaultValue={row.sub_cantidad}
                  onChange={(e)=>{
                    changeValueSubCantidad(e, row)
                    //const listValues = aValues.split('-');

                    // //console.log("listValues ===>",listValues)
                    // //console.log("listValues 2===>",listValues[0])
                    
                    // if(listValues.length > 0){
                    //   var currentItem = productos_catalogos.filter(row => row['id'] == listValues[0]);
                    //  // console.log("currentItem==>", currentItem)
                    //  // console.log("producFactconver1==>", currentitem.producFactconver1)
                       if(e.target.value >= row.item.facConvert){
                          //dispara el error  
                          //alert("Las subunidades deben ser menores a la presentación del producto.");
                          setErrorModal(true);
                       } else{

                        setErrorModal(false);
                       }
                    // }
                  }}
                  helperText={ row.error ? "Subunidad Incorrecta":"" }
                  error={row.error}
                />
                </TableCell>
              
              {/* <TableCell  >{row.descuento}</TableCell> */}
              <TableCell align="right">
              <IconButton aria-label="delete" className={classes.margin} onClick={()=>{remove_item(row);}}>
                <DeleteIcon fontSize="small" style={{color:'#fb8886'}}/>
              </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>  
        :<div className={classes.paper}>
        <Avatar className={classes.avatar} >
        <RemoveShoppingCartIcon/>
        </Avatar>
        <Typography component="h1" variant="h5" style={{color:'gray'}}>
          Sin articulos para cargar.
        </Typography></div>
                } 
      {/* RemoveShoppingCartIcon */}
      <Dialog open={open} onClose={handleClose} aria-labelledby="form-dialog-title">
        {/* <DialogTitle id="form-dialog-title">Total a Pagar</DialogTitle> */}
        <DialogContent>
        <Paper className={classes.paperInside}  >
            <div  >
                                        <Grid container justify="center" alignItems="center" >
                                        {/* <Typography component="h5" variant="h6"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                                              Imagenes del Producto {producto_selected.producDesccorta}
                                            </Typography> */}
                                        </Grid>
                                        
                                        <div>
                                          {maxSteps > 0   ?  <Grid  spacing={3} alignItems="center">
                                              <div className={classes.root}>
                                                <Paper square elevation={0} className={classes.header}>
                                                  <Typography>{productoSeleccionado.img[activeStep].descriptionSort}</Typography>
                                                  <p className={classes.grow}></p>
                                                  {/* <Tooltip title="Eliminar" arrow>
                                                  <IconButton aria-label="delete" onClick={()=> removeImage(productoSeleccionado.img[activeStep])} >
                                                    <DeleteIcon style={{ color: '#d9534f' }} />
                                                  </IconButton>
                                                  </Tooltip> */}
                                                </Paper>
                                                <img
                                                  className={classes.img}
                                                  // src={productoSeleccionado.img[activeStep].imagenB64}
                                                  src={`data:image/*;base64,${productoSeleccionado.img[activeStep].imagenB64}`} 
                                                  width="250"
                                                  alt={productoSeleccionado.img[activeStep].descriptionSort}
                                                />
                                                 {/* <button onClick={() => removeImage(productoSeleccionado.img[activeStep].id)}>X</button> */}
                                                <MobileStepper
                                                  steps={maxSteps}
                                                  position="static"
                                                  variant="text"
                                                  activeStep={activeStep}
                                                  nextButton={
                                                    <Button size="small" onClick={handleNext} disabled={activeStep === maxSteps - 1}>
                                                      SIGUIENTE
                                                      {theme.direction === 'rtl' ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
                                                    </Button>
                                                  }
                                                  backButton={
                                                    <Button size="small" onClick={handleBack} disabled={activeStep === 0}>
                                                      {theme.direction === 'rtl' ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
                                                      ATRAS
                                                    </Button>
                                                  }
                                                />
                                              </div>
                                        </Grid> : <Grid container justify="center" alignItems="center" >
                                        <Typography component="h5" variant="h6"  style={{ color: '#191919',marginTop: '25px', marginBottom: '5px' }}>
                                              Sin Imagenes para mostrar
                                            </Typography>
                                        </Grid>  }
                                       

                                                   
                                               
                                                </div>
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
                                    
                         
            </div>   
            </Paper>  
     {/*  <Paper elevation={1} className={classes.sidebarAboutBox}> */}
      {/* <Typography variant="h6" gutterBottom>
        {productoSeleccionado !== [] ? productoSeleccionado.id : ""}
      </Typography>
      
    {/* importe a pagar */}
   {/* <Divider /> */}
      {/* <List disablePadding>
        
          <ListItem className={classes.listItem} >
            <ListItemText primary="Importe Total"  />
            <Typography variant="body2">${resumen_orden.total}</Typography>
          </ListItem>
          <ListItem className={classes.listItem} >
            <ListItemText primary="Importe Ingresado"  />
            <Typography variant="body2">${cantidad}</Typography>
          </ListItem>
         
        <ListItem className={classes.listItem}>
          <ListItemText primary="Diferencia" style={{color:'#fb8886'}} />
          <Typography variant="h5" className={classes.total} style={{color:'#fb8886', fontWeight: 'bold'}}>
            ${getValueSplit(resumen_orden.total - cantidad)}
          </Typography>
        </ListItem>
      </List>
      <Divider /> */}
      {/* cliente */}
      
        
      {/* <List className={classes.list}>
              <ListSubheader className={classes.subheader}>Ingresa una Cantidad</ListSubheader>
              <ListItem button>
              <FormControl fullWidth className={classes.margin}>
                <InputLabel htmlFor="standard-adornment-amount">Cantidad</InputLabel>
                <Input
                  id="standard-adornment-amount"
                  value={cantidad}
                  onChange={handleChange}
                  startAdornment={<InputAdornment position="start">$</InputAdornment>}
                />
              </FormControl>
              </ListItem>
          
        </List>
      
                
                <div className={classes.buttons}>
                    <Button onClick={handleClose} className={classes.button}
                    style={{color:'#fb8886'}}
                    >
                      Cancelar
                    </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={checkoutOrder}
                    className={classes.button}
                    // disabled={ cantidad >= resumen_orden.total ? false : true}
                    style={{color:'#455775', backgroundColor:'#9eeecf', fontWeight:'bold'}}
                  >
                    Pagar
                  </Button>
                </div> */}
       

      {/* </Paper> */}
      
      </DialogContent>
        {/* <DialogActions>
          <Button onClick={handleClose} color="primary">
            Cancel
          </Button>
          <Button onClick={handleClose} color="primary">
            Subscribe
          </Button>
        </DialogActions> */}
      </Dialog>
    </React.Fragment>
  );
}

export default connect(mapStateToProps, mapDispatchToProps)(Orden)