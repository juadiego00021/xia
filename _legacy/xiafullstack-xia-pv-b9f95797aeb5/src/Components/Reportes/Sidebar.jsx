import React, { useRef }   from 'react';
import PropTypes from 'prop-types';
import { connect } from "react-redux";
import { makeStyles } from '@material-ui/core/styles';
import Grid from '@material-ui/core/Grid';
import Paper from '@material-ui/core/Paper';
import Typography from '@material-ui/core/Typography';
import Link from '@material-ui/core/Link';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import Divider from '@material-ui/core/Divider';
import Button from '@material-ui/core/Button';
import TextField from '@material-ui/core/TextField';
import Tooltip from '@material-ui/core/Tooltip';
import IconButton from '@material-ui/core/IconButton';
import PersonAddIcon from '@material-ui/icons/PersonAdd';
import ListItemAvatar from '@material-ui/core/ListItemAvatar';
import Avatar from '@material-ui/core/Avatar';
import ListSubheader from '@material-ui/core/ListSubheader';
import { mapDispatchToProps, mapStateToProps } from "../../actions/main/Checkout.js";

import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';
import Input from '@material-ui/core/Input';
import InputLabel from '@material-ui/core/InputLabel';
import FormHelperText from '@material-ui/core/FormHelperText';
import FormControl from '@material-ui/core/FormControl';
import InputAdornment from '@material-ui/core/InputAdornment';
import { CancelTwoTone } from '@material-ui/icons';
import { getValueSplit } from "./../../Utils/Validator";
import { useReactToPrint } from 'react-to-print';
// import { Ticket } from "./Ticket";
import useSound from 'use-sound';
import clearSfx from '../../sound/button-21.mp3';
import Clientes  from "./../Clientes/Clientes";

const useStyles = makeStyles((theme) => ({
  sidebarAboutBox: {
    padding: theme.spacing(2),
    backgroundColor: 'white',
  },
  sidebarSection: {
    marginTop: theme.spacing(3),
  },
  listItem: {
    padding: theme.spacing(1, 0),
  },
  total: {
    fontWeight: 700,
  },
  title: {
    marginTop: theme.spacing(2),
  },
  buttons: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
  button: {
    marginTop: theme.spacing(3),
    marginLeft: theme.spacing(1),
  },
  text: {
    padding: theme.spacing(2, 2, 0),
  },
  paper: {
    paddingBottom: 50,
  },
  list: {
    marginBottom: theme.spacing(2),
  },
  subheader: {
    backgroundColor: theme.palette.background.paper,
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
}));

//export default function Sidebar(props) {
const Sidebar = ({ backdrop, resumen_orden, resetValue, articulos_seleccionados, user, checkout, clientes_selecionado }) => {  
  const classes = useStyles();
  const [open, setOpen] = React.useState(false);
  const [cantidad, setCantidad] = React.useState(0);
  const [play] = useSound(clearSfx);
  const componentRef = useRef();


  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });


  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleChange = (event) => {
    setCantidad(event.target.value);
  };

  const cancelOrder = () =>{
    resetValue();
    setCantidad(0);
    play();
  }

  const checkoutOrder = () =>{
    resetValue();
    setCantidad(0);
    setOpen(false);
    handlePrint();
    backdrop(true);
    checkout(articulos_seleccionados, resumen_orden, user, clientes_selecionado);
    //play();
  }

  return (
    <Grid item xs={12} md={4}>
      <Paper elevation={1} className={classes.sidebarAboutBox}>
      <Typography variant="h6" gutterBottom>
        Resumen de Orden
      </Typography>
      
    {/* importe a pagar */}
    <Divider />
      {/* <List disablePadding>
        
          <ListItem className={classes.listItem} >
            <ListItemText primary="Subtotal"  />
            <Typography variant="body2">${resumen_orden.subtotal}</Typography>
          </ListItem>
          <ListItem className={classes.listItem} >
            <ListItemText primary="Descuento"  />
            <Typography variant="body2">${resumen_orden.descuento}</Typography>
          </ListItem>
         
        <ListItem className={classes.listItem}>
          <ListItemText primary="Total" style={{color:'#fb8886'}} />
          <Typography variant="h4" className={classes.total} style={{color:'#fb8886', fontWeight: 'bold'}}>
            ${resumen_orden.total}
          </Typography>
        </ListItem>
      </List> */}
      <Divider />
      {/* cliente */}
      
      {/* <Clientes /> */}
      {/* <List className={classes.list}>
              <ListSubheader className={classes.subheader}>Datos de Cliente</ListSubheader>
              <ListItem button>
                <ListItemAvatar>
                  <Avatar alt="Profile Picture" src='' />
                </ListItemAvatar>
                <ListItemText primary={"Cliente Mostrador"} secondary={"1"} />
                <Typography variant="body2">
                <Tooltip title="Agregar Cliente" arrow> 
                    <IconButton aria-label="delete"  size="medium" style={{ marginTop:'0px'}} onClick={()=>{}}>
                        <PersonAddIcon fontSize="inherit" className={classes.icon_btn_add} style={{fontWeight: 'bold'}} />
                        </IconButton>
                    </Tooltip>
                </Typography>
              </ListItem>
          
        </List> */}
      {/* <React.Fragment>
                
                <div className={classes.buttons}>
                    <Button  className={classes.button}
                    style={{color:'#fb8886'}}
                    onClick={cancelOrder}
                    >
                      cancelar
                    </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleClickOpen}
                    className={classes.button}
                    disabled={resumen_orden.total <= 0}
                    style={{color:'#455775', backgroundColor:'#9eeecf', fontWeight:'bold'}}
                  >
                    Pagar
                  </Button>
                </div>
       </React.Fragment> */}

      </Paper>
      {/* <Dialog open={open} onClose={handleClose} aria-labelledby="form-dialog-title"> */}
        {/* <DialogTitle id="form-dialog-title">Total a Pagar</DialogTitle> */}
        {/* <DialogContent> */}
        
     {/*  <Paper elevation={1} className={classes.sidebarAboutBox}> */}
      {/* <Typography variant="h6" gutterBottom>
        Resumen de Orden
      </Typography> */}
      
    {/* importe a pagar */}
    <Divider />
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
      
{/*         
      <List className={classes.list}>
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
      
      {/* </DialogContent> */}
        {/* <DialogActions>
          <Button onClick={handleClose} color="primary">
            Cancel
          </Button>
          <Button onClick={handleClose} color="primary">
            Subscribe
          </Button>
        </DialogActions> */}
      {/* </Dialog> */}
      {/* <div style={{ display: "none" }}><Ticket ref={componentRef} title={"Ticket"}  classes={classes} resumen_orden={resumen_orden} articulos_seleccionados={articulos_seleccionados} cantidad={cantidad}/></div> */}
    </Grid>
  );
}
export default connect(mapStateToProps, mapDispatchToProps)(Sidebar)
