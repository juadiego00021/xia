import React, { useRef, useEffect } from 'react';
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../actions/main/MainProductsAction";
import PropTypes from 'prop-types';
import { makeStyles } from '@material-ui/core/styles';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import Divider from '@material-ui/core/Divider';
import clsx from 'clsx';
//import Markdown from './Markdown';
// import Orden from './Orden';
import Paper from '@material-ui/core/Paper';
import Button from '@material-ui/core/Button';
import Tooltip from '@material-ui/core/Tooltip';
import IconButton from '@material-ui/core/IconButton';
import PersonAddIcon from '@material-ui/icons/PersonAdd';
import Autocomplete from '@material-ui/lab/Autocomplete';
import { withStyles } from '@material-ui/core/styles';
//import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import MuiDialogTitle from '@material-ui/core/DialogTitle';
import MuiDialogContent from '@material-ui/core/DialogContent';
import MuiDialogActions from '@material-ui/core/DialogActions';
//import IconButton from '@material-ui/core/IconButton';
import CloseIcon from '@material-ui/icons/Close';
//import Typography from '@material-ui/core/Typography';
import { TextField } from "@material-ui/core";
import Movimientos from "./Movimientos";
import {filtracionPorID} from '../../Utils/Utils';
import { _today} from '../../Utils/Fecha';
import ButtonGroup from '@material-ui/core/ButtonGroup';
import PrintIcon from '@material-ui/icons/Print';
import { useReactToPrint } from 'react-to-print';
import TicketMovimientos from "./TicketMovimientos";
import TicketCorteZ from "./TicketCorteZ";
import TicketCorteX from "./TicketCorteX";
import { get_storage } from "./../../store/storage";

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
    height: 500,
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
input_fecha: {
  display: 'flex',
  flexWrap: 'wrap',
  flexGrow: 1,
},
textField: {
  marginLeft: theme.spacing(1),
  marginRight: theme.spacing(1),
  width: 200,
},
root: {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  '& > *': {
    margin: theme.spacing(1),
  },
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




//export default function MainProducts(props) {
const MainMovimientos = ({ backdrop, articulos, articulos_seleccionados, add_cart, consultacorteZ, alm_mov_detalle, consultamovimientosxdia, user, set_movimientos, resetTotales }) => {

  const classes = useStyles();
  // const { posts, title } = props;
  const fixedHeightPaper = clsx(classes.paper, classes.fixedHeight);
  const [open, setOpen] = React.useState(false);
  const [aValues, setAValues] = React.useState([]);
  const componentRefM = useRef();
  const componentRefX = useRef();
  const componentRefZ = useRef();

  useEffect(() => {
    //
     console.log("uid ==>",JSON.parse(get_storage('uid')));
     if(JSON.parse(get_storage('uid')) !== []){
      backdrop(true);
      //consultacorteZ(JSON.parse(get_storage('uid')));
      //backdrop(true);
      resetTotales();
      set_movimientos(user);
      //consultaArticulos(JSON.parse(get_storage('uid')));
    //   console.log("user ==>",JSON.parse(get_storage('uid')) !== null)
     }
    
  }, []);
  


  const handlePrintMovimientos = useReactToPrint({
    content: () => componentRefM.current,
  });

  const handlePrintCorteX = useReactToPrint({
    content: () => componentRefX.current,
  });
  const handlePrintCorteZ = useReactToPrint({
    content: () => componentRefZ.current,
  });

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  

  
  const selectArticulo = ( value ) =>{
    //console.log("aValues", value);
   // setAValues(value);
   backdrop(true);
    var articulo = filtracionPorID(articulos,'idProd',value);
    console.log("articulo", articulo);
    add_cart(articulo,articulos_seleccionados);
    
    setAValues([]);
  }

  return (
    <Grid item xs={12} md={12}>
      {/* <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      <Divider /> */}
      <Grid item xs={12}>
      <Paper className={classes.paper}>
              <Grid container spacing={2}>
              <form className={classes.input_fecha} noValidate>
                <TextField
                  id="date"
                  label="Fecha"
                  type="date"
                  defaultValue={_today()}
                  className={classes.textField}
                  InputLabelProps={{
                    shrink: true,
                  }}
                  onChange={(event)=>{
                    console.log(event.target.value);
                    backdrop(true);
                    consultamovimientosxdia(user, event.target.value);
                  }}
                />
              </form>
              <div className={classes.root}>
              <ButtonGroup color="secondary" aria-label="outlined secondary button group">
        <Button
        startIcon={<PrintIcon />}
        onClick={handlePrintMovimientos}>Imprimir Movimientos</Button>
        <Button onClick={handlePrintCorteX}>Corte X</Button>
        <Button onClick={handlePrintCorteZ}>Corte Z</Button>
      </ButtonGroup>
      </div>
                    
             </Grid>
      </Paper>
            
    </Grid>
      <Grid item xs={12}>
              
              <Paper className={fixedHeightPaper} style={{marginTop:'10px'}}>    
                 <Movimientos />
              </Paper>
       </Grid>
       <div style={{ display: "none" }}><TicketMovimientos ref={componentRefM} title={"Ticket"}  classes={classes} /></div>
       <div style={{ display: "none" }}><TicketCorteX ref={componentRefX} title={"Ticket"}  classes={classes} /></div>
       <div style={{ display: "none" }}><TicketCorteZ ref={componentRefZ} title={"Ticket"}  classes={classes} /></div>
       {/* <div style={{ display: "none" }}><Ticket ref={componentRef} title={"Ticket"}  classes={classes} resumen_orden={resumen_orden} articulos_seleccionados={articulos_seleccionados} cantidad={cantidad}/></div>
       <div style={{ display: "none" }}><Ticket ref={componentRef} title={"Ticket"}  classes={classes} resumen_orden={resumen_orden} articulos_seleccionados={articulos_seleccionados} cantidad={cantidad}/></div> */}
    </Grid>
  );
}

export default connect(mapStateToProps, mapDispatchToProps)(MainMovimientos)
// MainProducts.propTypes = {
//   posts: PropTypes.array,
//   title: PropTypes.string,
// };