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
import { mapDispatchToProps, mapStateToProps } from "../../actions/clientes/ClientesAction";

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
import { withStyles } from '@material-ui/core/styles';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
// import Paper from '@material-ui/core/Paper';
import useSound from 'use-sound';
import clearSfx from '../../sound/button-21.mp3';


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
  table: {
    minWidth: 500,
    padding: theme.spacing(1, 0),
  },
}));
const StyledTableCell = withStyles((theme) => ({
  head: {
    backgroundColor: theme.palette.common.black,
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
//export default function Sidebar(props) {
const Clientes = ({ backdrop, clientes_selecionado, clientes}) => {  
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
    //resetValue();
    //setCantidad(0);
    //play();
  }

  const checkoutOrder = () =>{
    // resetValue();
    // setCantidad(0);
     setOpen(false);
    // handlePrint();
    // play();
  }

  return (
    <div>
      
        
      <List className={classes.list}>
              <ListSubheader className={classes.subheader}>Datos de Cliente</ListSubheader>
              <ListItem button>
                <ListItemAvatar>
                  <Avatar alt="Profile Picture" src='' />
                </ListItemAvatar>
                <ListItemText primary={clientes_selecionado[0].desc} secondary={clientes_selecionado[0].id} />
                <Typography variant="body2">
                <Tooltip title="Agregar Cliente" arrow> 
                    <IconButton aria-label="delete"  size="medium" style={{ marginTop:'0px'}} onClick={handleClickOpen}>
                        <PersonAddIcon fontSize="inherit" className={classes.icon_btn_add} style={{fontWeight: 'bold'}} />
                        </IconButton>
                    </Tooltip>
                </Typography>
              </ListItem>
          
        </List>
      
      <Dialog open={open} onClose={handleClose} aria-labelledby="form-dialog-title">
        {/* <DialogTitle id="form-dialog-title">Total a Pagar</DialogTitle> */}
        <DialogContent>
        
     {/*  <Paper elevation={1} className={classes.sidebarAboutBox}> */}
      <Typography variant="h6" gutterBottom>
        Clientes
      </Typography>
      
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
      </List> */}
      <TableContainer component={Paper}>
      <Table className={classes.table} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell align="left">ID cliente</StyledTableCell>
            <StyledTableCell align="left">Nombre</StyledTableCell>
            <StyledTableCell align="left">Direccion</StyledTableCell>
            {/* <StyledTableCell align="right">Carbs&nbsp;(g)</StyledTableCell>
            <StyledTableCell align="right">Protein&nbsp;(g)</StyledTableCell> */}
          </TableRow>
        </TableHead>
        <TableBody>
        <StyledTableRow >
              {/* <StyledTableCell component="th" scope="row">
                {row.name}
              </StyledTableCell> */}
              <StyledTableCell align="left">1</StyledTableCell>
              <StyledTableCell align="left">Cliente 1</StyledTableCell>
              <StyledTableCell align="left">Av. Central</StyledTableCell>
              {/* <StyledTableCell align="right">{row.protein}</StyledTableCell> */}
            </StyledTableRow>
            <StyledTableRow >
              {/* <StyledTableCell component="th" scope="row">
                {row.name}
              </StyledTableCell> */}
              <StyledTableCell align="left">2</StyledTableCell>
              <StyledTableCell align="left">Cliente 1</StyledTableCell>
              <StyledTableCell align="left">Av. Central</StyledTableCell>
              {/* <StyledTableCell align="right">{row.protein}</StyledTableCell> */}
            </StyledTableRow>
          {/* {rows.map((row) => (
            <StyledTableRow key={row.name}>
              <StyledTableCell component="th" scope="row">
                {row.name}
              </StyledTableCell>
              <StyledTableCell align="right">{row.calories}</StyledTableCell>
              <StyledTableCell align="right">{row.fat}</StyledTableCell>
              <StyledTableCell align="right">{row.carbs}</StyledTableCell>
              <StyledTableCell align="right">{row.protein}</StyledTableCell>
            </StyledTableRow>
          ))} */}
        </TableBody>
      </Table>
    </TableContainer>
      <Divider />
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
          
        </List> */}
      
                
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
                    Seleccionar
                  </Button>
                </div>
       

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
     
    </div>
  );
}
export default connect(mapStateToProps, mapDispatchToProps)(Clientes)
