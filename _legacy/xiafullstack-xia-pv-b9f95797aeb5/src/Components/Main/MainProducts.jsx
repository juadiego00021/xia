import React from 'react';
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../actions/main/MainProductsAction";
import PropTypes from 'prop-types';
import { makeStyles } from '@material-ui/core/styles';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import Divider from '@material-ui/core/Divider';
import clsx from 'clsx';
//import Markdown from './Markdown';
import Orden from './Orden';
import Paper from '@material-ui/core/Paper';
import Button from '@material-ui/core/Button';
// import IconButton from '@material-ui/core/IconButton';
import DeleteIcon from '@material-ui/icons/Delete';
import Tooltip from '@material-ui/core/Tooltip';
import IconButton from '@material-ui/core/IconButton';
import PersonAddIcon from '@material-ui/icons/PersonAdd';
import Autocomplete from '@material-ui/lab/Autocomplete';
import { withStyles } from '@material-ui/core/styles';
import { fade,  useTheme } from '@material-ui/core/styles';
//import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import MuiDialogTitle from '@material-ui/core/DialogTitle';
import MuiDialogContent from '@material-ui/core/DialogContent';
import MuiDialogActions from '@material-ui/core/DialogActions';
//import IconButton from '@material-ui/core/IconButton';
import CloseIcon from '@material-ui/icons/Close';
import ViewColumnIcon from '@material-ui/icons/ViewColumn';

import ButtonGroup from '@material-ui/core/ButtonGroup';
import ArrowDropDownIcon from '@material-ui/icons/ArrowDropDown';
import ClickAwayListener from '@material-ui/core/ClickAwayListener';
import Grow from '@material-ui/core/Grow';
import SearchIcon from '@material-ui/icons/Search';
import Popper from '@material-ui/core/Popper';
import MenuItem from '@material-ui/core/MenuItem';
import MenuList from '@material-ui/core/MenuList';
import InputBase from '@material-ui/core/InputBase';
//import Typography from '@material-ui/core/Typography';
import { TextField } from "@material-ui/core";
import { beep, clearSound } from "./../../Utils/Utils";
import {filtracionPorID, filterContain} from './../../Utils/Utils';
import useSound from 'use-sound';

import beepSfx from '../../sound/beep-29.mp3';
import { options_busqueda_producto } from './../../data';

import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TablePagination from '@material-ui/core/TablePagination';
import TableRow from '@material-ui/core/TableRow';

import CheckIcon from '@material-ui/icons/Check';

import FormControl from '@material-ui/core/FormControl';
import Select from '@material-ui/core/Select';
import NativeSelect from '@material-ui/core/NativeSelect';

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
    height: 400,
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
}
}));


const styles = (theme) => ({
    root: {
      padding: '2px 4px',
    display: 'flex',
    alignItems: 'center',
    width: 400,
    },
    closeButton: {
      position: 'absolute',
      right: theme.spacing(1),
      top: theme.spacing(1),
      color: theme.palette.grey[500],
    },
    paper: {
      padding: theme.spacing(2),
      display: 'flex',
      overflow: 'auto',
      flexDirection: 'column',
    },
    papertop: {
      padding: theme.spacing(2),
      paddingTop: theme.spacing(4),
      display: 'flex',
      overflow: 'auto',
      flexDirection: 'column',
      alignContent: 'center',
      alignItems: 'center'
    },
    fixedHeight: {
      height: 130,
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
   icons_group:{
    '& > *': {
      margin: theme.spacing(1),
    },
  },
  search:{
    //borderBottomColor: 'red'
  },
  search_content: {
    marginTop: '10px',
    padding: '2px 4px',
    //display: 'flex',
    //alignItems: 'center',
    //width: 400,
    border: '1px solid #ced4da',
    '&:focus': {
      boxShadow: `${fade(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
      borderColor: theme.palette.primary.main,
    },
  },
  input: {
    marginLeft: theme.spacing(1),
    flex: 1,
  },
  // input: {
  //   marginLeft: theme.spacing(1),
  //   flex: 1,
  //   backgroundColor: theme.palette.common.white,
  //   //border: '1px solid #ced4da',
  //   transition: theme.transitions.create(['border-color', 'box-shadow']),
   
  //   '&:focus': {
  //     boxShadow: `${fade(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
  //     borderColor: theme.palette.primary.main,
  //   },
  // },
  iconButton: {
    padding: 10,
  },
  divider: {
    height: 28,
    margin: 4,
  },
  modal: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    
  },
  
  menu: {
    //flexGrow: 1,
    //width: '100%',
    backgroundColor: theme.palette.background.paper,
    
    
  },
  closeButton: {
    position: 'absolute',
    right: theme.spacing(1),
    top: theme.spacing(1),
    color: theme.palette.grey[500],
  },
  container: {
    maxHeight: 440,
  },
  });
  

  const BootstrapInput = withStyles((theme) => ({
    root: {
      'label + &': {
        marginTop: theme.spacing(3),
      },
    },
    input: {
      borderRadius: 4,
      position: 'relative',
      backgroundColor: theme.palette.background.paper,
      border: '1px solid #ced4da',
      fontSize: 16,
      padding: '10px 26px 10px 12px',
      transition: theme.transitions.create(['border-color', 'box-shadow']),
      // Use the system font instead of the default Roboto font.
      fontFamily: [
        '-apple-system',
        'BlinkMacSystemFont',
        '"Segoe UI"',
        'Roboto',
        '"Helvetica Neue"',
        'Arial',
        'sans-serif',
        '"Apple Color Emoji"',
        '"Segoe UI Emoji"',
        '"Segoe UI Symbol"',
      ].join(','),
      '&:focus': {
        borderRadius: 4,
        borderColor: '#80bdff',
        boxShadow: '0 0 0 0.2rem rgba(0,123,255,.25)',
      },
    },
  }))(InputBase);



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
const MainProducts = ({ backdrop, articulos, articulos_seleccionados, add_cart, alertas, updateValueSubUnidad, add_cart_subunidades, _busqueda, productos, user, openModal, articulosEncontrados, _setModal  }) => {

  const classes = useStyles();
  const options = options_busqueda_producto;
  // const { posts, title } = props;
  const fixedHeightPaper = clsx(classes.paper, classes.fixedHeight);
  const [open, setOpen] = React.useState(false);
  const [aValues, setAValues] = React.useState([]);
  const [play] = useSound(beepSfx);
  /** menu **/
  const inputRef = React.useRef();

/** tabla **/
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  //const [openModal, setOpenModal] = React.useState(false);

  // const handleClickOpenModal = () => {
  //   setOpenModal(true);
  // };
  // const handleCloseModal = () => {
  //   setOpenModal(false);
  // };

  const handleModal  = () => {
    _setModal(!openModal);
  };


  const setFocus = () => {
    inputRef.current.focus();
  }

  
  
  const seleccionaItem = (rowSelect) =>{ 
    //const selectArticulo = ( value ) =>{
    //alert("busca"+valBusqueda);
  //console.log(valBusqueda)
  console.log("selected index", options[selectedIndex]);
  console.log("selected index:", selectedIndex);
    
    backdrop(true);
    var row = filtracionPorID(articulos_seleccionados,'idProd',rowSelect.idProd);
      console.log("row seleccionada ==>", row);
      add_cart_subunidades(rowSelect,articulos_seleccionados, row);
    //_busqueda(valBusqueda, selectedIndex, user, articulos_seleccionados);
    /* var articulo = filtracionPorID(articulos,'idProd',value);
    console.log("articulo encontrado ==>", articulo);
    if(articulo.length == 1){
      console.log("===>articulo si encontrado");
      var row = filtracionPorID(articulos_seleccionados,'idProd',articulo[0].idProd);
      console.log("row seleccionada ==>", row);
      add_cart_subunidades(articulo,articulos_seleccionados, row);
      _busqueda(valBusqueda, selectedIndex, user);
      //backdrop(false);
    }else{
      backdrop(false);
      console.log("===>articulo no encontrado");
      alertas('Articulo no encontrado.','error')
    } */
    //console.log("articulo", articulo);
    //add_cart(articulo,articulos_seleccionados);
    _setModal(false);
    play();
    setAValues([]); 
    //play();
    setBusqueda("");
    setFocus();
  }
  const selectArticulo = (  ) =>{ 
    //const selectArticulo = ( value ) =>{
    //alert("busca"+valBusqueda);
  //console.log(valBusqueda)
  console.log("selected index", options[selectedIndex]);
  console.log("selected index:", selectedIndex);
    
    backdrop(true);
    _busqueda(valBusqueda, selectedTxt, user, articulos_seleccionados);
    //_busqueda(valBusqueda, selectedIndex, user, articulos_seleccionados);
    /* var articulo = filtracionPorID(articulos,'idProd',value);
    console.log("articulo encontrado ==>", articulo);
    if(articulo.length == 1){
      console.log("===>articulo si encontrado");
      var row = filtracionPorID(articulos_seleccionados,'idProd',articulo[0].idProd);
      console.log("row seleccionada ==>", row);
      add_cart_subunidades(articulo,articulos_seleccionados, row);
      _busqueda(valBusqueda, selectedIndex, user);
      //backdrop(false);
    }else{
      backdrop(false);
      console.log("===>articulo no encontrado");
      alertas('Articulo no encontrado.','error')
    } */
    //console.log("articulo", articulo);
    //add_cart(articulo,articulos_seleccionados);
    play();
    setAValues([]); 
    //play();
    setBusqueda("");
    setFocus();
  }

  const selectArticuloLector = ( value ) =>{
    console.log("selected index", options[selectedIndex]);
  console.log("selected index:", selectedIndex);
    
    backdrop(true);
    _busqueda(valBusqueda, selectedTxt, user, articulos_seleccionados);
    setBusqueda("");
   setFocus();
    //_busqueda(valBusqueda, selectedIndex, user, articulos_seleccionados);
   /*  console.log("value lector ==>", value);
    backdrop(true);
    var articulo = filtracionPorID(articulos,'producCodbarras',value);
    console.log("articulo encontrado ==>", articulo);
    if(articulo.length == 1){
      console.log("===>articulo si encontrado");
      var row = filtracionPorID(articulos_seleccionados,'idProd',articulo[0].idProd);
      console.log("row seleccionada ==>", row);
      add_cart_subunidades(articulo,articulos_seleccionados, row);
      //backdrop(false);
    }else{
      backdrop(false);
      console.log("===>articulo no encontrado");
      alertas('Articulo no encontrado.','error')
    }
    //add_cart(articulo,articulos_seleccionados);
    //play();
    play();
    setAValues([]); */

    // forma anterior 
   // setAValues(value);
  /*   backdrop(true);
    var articulo = filtracionPorID(articulos,'producCodbarras',value);
    console.log("articulo encontrado ==>", articulo);
    if(articulo.length == 1){
      console.log("===>articulo si encontrado");
      add_cart(articulo,articulos_seleccionados);
      //backdrop(false);
    }else{
      backdrop(false);
      console.log("===>articulo no encontrado");
      alertas('Articulo no encontrado.','error')
    }
    //add_cart(articulo,articulos_seleccionados);
    //play();

    setAValues([]); */
  }
  const changeValueSubCantidad = async(event, row) =>{
    console.log("Event sub cantidad==>",event.target.value);
    console.log("row===>",row);
    
      
    
    await updateValueSubUnidad(event.target.value, row, articulos_seleccionados )

   
    
    //await   updateTotales(articulos_seleccionados)
   
    //setCantidad(event.target.value);
  }
 /** busqueda **/
 const [openMenu, setOpenMenu] = React.useState(false);
 const anchorRef = React.useRef(null);
 const [selectedIndex, setSelectedIndex] = React.useState(0);
 const [selectedTxt, setSelectedTxt] = React.useState(options[0]);
// const [valBusqueda, setBusqueda ] = React.useState("");
const [tipo, setTipo] = React.useState(0);
const [valBusqueda, setBusqueda ] = React.useState("");


 const handleClickMenu = () => {
   console.info(`You clicked ${options[selectedIndex]}`);
 };

 const handleMenuItemClickMenu = (event) => {
  console.log("setSelectedIndex", event.target.value);

  setSelectedTxt(event.target.value);
   //setOpenMenu(false);
   setBusqueda("");
   setFocus();
 };

//  const handleMenuItemClickMenu = (event, index) => {
//   console.log("setSelectedIndex", index);
//    setSelectedIndex(index);
//    //setOpenMenu(false);
//    setFocus();
//  };

 const handleToggleMenu = () => {
   setOpenMenu((prevOpen) => !prevOpen);
   setFocus();
 };

 const handleCloseMenu = (event) => {
   if (anchorRef.current && anchorRef.current.contains(event.target)) {
     return;
   }

   setOpenMenu(false);
 };
 const handlebusqueda = () => {
  alert("busca"+valBusqueda);
  //console.log(valBusqueda)
  console.log("selected index", options[selectedIndex]);
  console.log("selected index:", selectedIndex);
  
  // backdrop(true);
  //_busqueda(valBusqueda, selectedIndex);
}
const busqueda = (item) => {
  //alert("busca");
  _busqueda(item,productos);
}

const changeValue = (e) => {
  console.log(e.key);
  if (e.key === 'Enter') {
            console.log("enter");
            e.preventDefault();
            //backdrop(true);
            selectArticuloLector("");
          //_busqueda(valBusqueda,productos);
       }
}
const updatevalue = (e) => {
  setBusqueda(e.target.value)
 
}
  return (
    <Grid item xs={12} md={8}>
      {/* <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      <Divider /> */}
      <Grid item xs={12}>
      <Paper className={classes.paper}>
              <Grid container spacing={2}>
              <Grid item xs={3} sm={3} ref={anchorRef} >
              <FormControl className={classes.margin}>
              {/* <InputLabel htmlFor="select-tipo"></InputLabel> */}
              <NativeSelect
                id="select-criteria"
                // value={age}
                // onChange={handleChange}
                 onChange={(event) => handleMenuItemClickMenu(event)}
                input={<BootstrapInput />}
              >
                 {options.map((option, index) => (
                  <option value={option}
                  //selected={index === selectedIndex}
                  //onClick={(event) => handleMenuItemClickMenu(event, index)}
                  >
                    {option}
                  </option>
                                  // <MenuItem
                                  //   key={option}
                                    
                                  //   selected={index === selectedIndex}
                                  //   onClick={(event) => handleMenuItemClickMenu(event, index)}
                                  // >
                                  //   {option}
                                  // </MenuItem>
                                ))}
                {/* <option aria-label="None" value="" />
                <option value={10}>Ten</option>
                <option value={20}>Twenty</option>
                <option value={30}>Thirty</option> */}
              </NativeSelect>
            </FormControl>
                {/* <IconButton 
                    //  className={classes.iconButton} 
                    //  aria-label="menu"
                     color="primary"
                     size="small"
                     aria-controls={openMenu ? 'split-button-menu' : undefined}
                     aria-expanded={openMenu ? 'true' : undefined}
                     aria-label="select merge strategy"
                     aria-haspopup="menu"
                     onClick={handleToggleMenu}
                     ><ArrowDropDownIcon /></IconButton>  */}
                </Grid>
                    <Grid item xs={7} sm={7}  >

                    <Grid >
                    <Grid item xs={12}>
                      <TextField
                        id="busqueda"
                        className={classes.textField}
                        fullWidth
                        value={valBusqueda}
                        //placeholder={'Busqueda por '+options[selectedIndex]}
                        placeholder={'Busqueda por '+ selectedTxt}
                        onChange={updatevalue}
                        //onChange={(e) => filterData(e.target.value)} 
                        //onKeyDown={changeValue}
                        autoComplete='off'
                        inputRef={inputRef}
                        onKeyPress={changeValue}
                      />
        </Grid>
{/*                 <Paper  component="form" className={classes.root}  ref={anchorRef} aria-label="split button">
                      
                    <InputBase
                      id="busqueda"
                      className={classes.textField}
                      placeholder={'Busqueda por '+options[selectedIndex]}
                      onChange={updatevalue}
                      //onChange={(e) => filterData(e.target.value)} 
                      //onKeyDown={changeValue}
                      style={{border:'1px solid red', }}
                      inputRef={inputRef}
                      onKeyPress={changeValue}
                      // inputProps={{ 'aria-label': 'search google maps' }}
                    />
                    
                    <Divider className={classes.divider} orientation="vertical" />
                    <IconButton color="primary" className={classes.iconButton} aria-label="directions" onClick={selectArticulo}>
                    <SearchIcon />
                    </IconButton>
                    <Divider className={classes.divider} orientation="vertical" />
                    <IconButton 
                    //  className={classes.iconButton} 
                    //  aria-label="menu"
                     color="primary"
                     size="small"
                     aria-controls={openMenu ? 'split-button-menu' : undefined}
                     aria-expanded={openMenu ? 'true' : undefined}
                     aria-label="select merge strategy"
                     aria-haspopup="menu"
                     onClick={handleToggleMenu}
                     >
                    
                        <ArrowDropDownIcon />
                      
                    </IconButton> 
                  </Paper> */}
                {/*   <Popper open={openMenu} anchorEl={anchorRef.current} role={undefined} placement={'bottom'} transition disablePortal>
                      {({ TransitionProps, placement }) => (
                        <Grow
                          {...TransitionProps}
                          style={{
                            transformOrigin: placement === 'bottom' ? 'center top' : 'center bottom',
                          }}
                        >
                          <Paper>
                            <ClickAwayListener onClickAway={handleCloseMenu}>
                              <MenuList id="split-button-menu">
                                {options.map((option, index) => (
                                  <MenuItem
                                    key={option}
                                    
                                    selected={index === selectedIndex}
                                    onClick={(event) => handleMenuItemClickMenu(event, index)}
                                  >
                                    {option}
                                  </MenuItem>
                                ))}
                              </MenuList>
                            </ClickAwayListener>
                          </Paper>
                        </Grow>
                      )}
                    </Popper> */}
                    {/* <Button variant="outlined" color="primary" onClick={handleModal}>
                      Open dialog
                    </Button> */}
                    <Dialog onClose={handleModal} aria-labelledby="customized-dialog-title" open={openModal}>
                        <DialogTitle id="customized-dialog-title" onClose={handleModal}>
                          Seleccione un Articulo
                        </DialogTitle>
                        <DialogContent dividers>
                        <Paper className={classes.root}>
                          <TableContainer className={classes.container}>
                            <Table stickyHeader aria-label="sticky table">
                              <TableHead>
                                <TableRow>
                                  
                                    <TableCell
                                      
                                      align={'Left'}
                                      style={{ minWidth: '40px' }}
                                    >
                                      Codigo SKu
                                    </TableCell>
                                    <TableCell
                                      
                                      align={'Left'}
                                      style={{ minWidth: '40px' }}
                                    >
                                      Descripcion
                                    </TableCell>
                                    <TableCell
                                      
                                      align={'Left'}
                                      style={{ minWidth: '40px' }}
                                    >
                                      Seleccionar
                                    </TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {articulosEncontrados.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, i) => {
                                  return (
                                    <TableRow  role="checkbox"  key={i}>
                                      <TableCell  align={'Left'}>
                                            {row.codigoSku}
                                          </TableCell>
                                          <TableCell  align={'Left'}>
                                            {row.desCortaProd}
                                          </TableCell>
                                          <TableCell  align={'Left'}>
                                          <IconButton color="primary" aria-label="upload picture" component="span"
                                          onClick={() => seleccionaItem(row)}>
                                            <CheckIcon />
                                          </IconButton>
                                          </TableCell>
                                      {/* {columns.map((column) => {
                                        const value = row[column.id];
                                        return (
                                          <TableCell key={column.id} align={column.align}>
                                            {column.format && typeof value === 'number' ? column.format(value) : value}
                                          </TableCell>
                                        );
                                      })} */}
                                    </TableRow>
                                  );
                                })}
                              </TableBody>
                            </Table>
                          </TableContainer>
                          <TablePagination
                            rowsPerPageOptions={[10, 25, 100]}
                            component="div"
                            count={articulosEncontrados.length}
                            rowsPerPage={rowsPerPage}
                            page={page}
                            onPageChange={handleChangePage}
                            onRowsPerPageChange={handleChangeRowsPerPage}
                          />
                        </Paper>
                        </DialogContent>
                        <DialogActions>
                          <Button autoFocus onClick={handleModal} color="primary">
                            Aceptar
                          </Button>
                        </DialogActions>
                      </Dialog>
                {/* </Grid> 
                <Grid item xs={12}> */}
        {/* <ButtonGroup variant="contained" color="primary" ref={anchorRef} aria-label="split button">
          <Button onClick={handleClickMenu}>{options[selectedIndex]}</Button>
          <Button
            color="primary"
            size="small"
            aria-controls={openMenu ? 'split-button-menu' : undefined}
            aria-expanded={openMenu ? 'true' : undefined}
            aria-label="select merge strategy"
            aria-haspopup="menu"
            onClick={handleToggleMenu}
          >
            <ArrowDropDownIcon />
          </Button>
        </ButtonGroup> */}
       
      </Grid>
                    {/*<Autocomplete
                              freeSolo
                              id="busqueda"
                              disableClearable
                              value={aValues}
                              options={articulos.map((option) => option.idProd + "-"+option.producCodigo+"-" + option.desCortaProd)}
                              //options={articulos.filter(item => item.listaPrecioVO !== null)}
                              //getOptionLabel={option => option.id + "-" + option.desCortaProd  }
                              renderInput={(params) => (
                                <TextField
                                  {...params}
                                  label="Buscar Articulo"
                                  name="busqueda"
                                  margin="normal"
                                  autoComplete='off'
                                  variant="outlined"
                                  size="small"
                                  autoFocus={true}
                                  className={classes.textField}
                                  InputProps={{ ...params.InputProps, type: 'search' }}
                                  inputRef={inputRef}
                                // helperText={(errors.desccorta && touched.desccorta) && errors.desccorta}
                                // error={(errors.desccorta && touched.desccorta) && errors.desccorta}
                                />
                              )}
                              onChange={(event, val) => {
                                //beep();
                                //clearSound();
                                console.log("select val:",val)
                                //aValues
                                setAValues(val);
                                const listValues = val.split('-');
                                console.log("listValues",listValues)
                                if(listValues.length>1){
                                  selectArticulo( listValues.length > 0 ? listValues[0] : 0);
                                }else{
                                  console.log("lector o entrada de teclado");
                                  selectArticuloLector( listValues.length > 0 ? listValues[0] : 0);
                                  
                                }
                                
                                //
                                //setItem({
                                //  'id': listValues.length > 0 ? listValues[0] : '',
                                 // 'articulo': listValues.length > 0 ? listValues[1] : ''
                               // })
                              }}
                            /> */}
                      </Grid>
                      <Grid item xs={2} sm={2}  >
                      <div className={classes.root}>
                      <ButtonGroup size="small" aria-label="small outlined button group" >
                      
                    <IconButton color="primary" className={classes.iconButton} aria-label="directions" onClick={selectArticulo}>
                      <SearchIcon />
                    </IconButton>
                    
                   
                        <IconButton aria-label="btnfocus"  id="btnfocus" color="secondary" className={classes.iconButton} onClick={setFocus} >
                              <ViewColumnIcon fontSize="small" />
                            </IconButton> 
                      </ButtonGroup>
                      </div>
                             {/* <IconButton aria-label="btnfocus"  id="btnfocus" color="secondary" className={classes.margin} onClick={setFocus} style={{marginTop:'10px'}}>
                              <ViewColumnIcon fontSize="small" />
                            </IconButton> */}
                      </Grid>
             </Grid>
      </Paper>
            
    </Grid>
      <Grid item xs={12}>
              
              <Paper className={fixedHeightPaper} style={{marginTop:'10px'}} onMouseEnter={()=>setFocus()}>    
                <Orden  />
              </Paper>
       </Grid>
    </Grid>
  );
}

export default connect(mapStateToProps, mapDispatchToProps)(MainProducts)
// MainProducts.propTypes = {
//   posts: PropTypes.array,
//   title: PropTypes.string,
// };