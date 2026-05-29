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
import React from "react";
import { connect } from "react-redux";
import { SET_BACKDROP } from "../../actions/Actions";
import { mapDispatchToProps, mapStateToProps } from "../../actions/Productos/promociones/ModalProductosAction";

import FormLabel from '@material-ui/core/FormLabel';
import FormGroup from '@material-ui/core/FormGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import FormHelperText from '@material-ui/core/FormHelperText';
import Switch from '@material-ui/core/Switch';

 
//import Grid from '@material-ui/core/Grid';
import List from '@material-ui/core/List';
import Card from '@material-ui/core/Card';
import CardHeader from '@material-ui/core/CardHeader';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import Checkbox from '@material-ui/core/Checkbox';
//import Button from '@material-ui/core/Button';
import Divider from '@material-ui/core/Divider';

import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';

import AddCircleOutlineIcon from '@material-ui/icons/AddCircleOutline';
import IconButton from '@material-ui/core/IconButton';
import Tooltip from '@material-ui/core/Tooltip';
import DeleteIcon from '@material-ui/icons/Delete';



import Popper from '@material-ui/core/Popper';
//import MenuItem from '@material-ui/core/MenuItem';
import MenuList from '@material-ui/core/MenuList';

import { options_busqueda_producto } from './../../data';
import Dialog from '@material-ui/core/Dialog';
import CloseIcon from '@material-ui/icons/Close';
import Slide from '@material-ui/core/Slide';
import useMediaQuery from '@material-ui/core/useMediaQuery';

import ArrowDropDownIcon from '@material-ui/icons/ArrowDropDown';
import ClickAwayListener from '@material-ui/core/ClickAwayListener';
import Grow from '@material-ui/core/Grow';
import SearchIcon from '@material-ui/icons/Search';
import InputBase from '@material-ui/core/InputBase';
import Fade from '@material-ui/core/Fade';
import { fade } from '@material-ui/core/styles';


import Radio from '@material-ui/core/Radio';
import RadioGroup from '@material-ui/core/RadioGroup';
//import FormControlLabel from '@material-ui/core/FormControlLabel';
//import FormControl from '@material-ui/core/FormControl';
//import FormLabel from '@material-ui/core/FormLabel';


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
cardHeader: {
  padding: theme.spacing(1, 2),
},
list: {
  width: 200,
  height: 230,
  backgroundColor: theme.palette.background.paper,
  overflow: 'auto',
},
button: {
  margin: theme.spacing(0.5, 0),
},
search_content: {
  marginTop: '10px',
  padding: '2px 4px',
  display: 'flex',
  alignItems: 'center',
  width: '100%',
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
}));



//export default function AuthContent(props){
    const MAgregar =({ handleChange_productos, register, user, backdrop, closeModal}) => {
    
      const classes = useStyles();
      const [showPassword, setShowHide] = React.useState(false);
      const [activeStep, setActiveStep] = React.useState(0);
      const [tipo, setTipo] = React.useState([{id:1,nombre: 'Descuento'},{id:2,nombre: 'Regalo'}]);
      const [tipoSelected, setTipoSelected] = React.useState('');

      const [rows, setRows] = React.useState([]);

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
        handleChange_productos(false);
        //setTipo(0);
      };
  // const handleChange = (event) => {
  //   setAge(event.target.value);
  // };
      
/** list**/
const [checked, setChecked] = React.useState([]);
  const [left, setLeft] = React.useState([0, 1, 2, 3]);
  const [right, setRight] = React.useState([4, 5, 6, 7]);

  const leftChecked = intersection(checked, left);
  const rightChecked = intersection(checked, right);

  const handleToggle = (value) => () => {
    const currentIndex = checked.indexOf(value);
    const newChecked = [...checked];

    if (currentIndex === -1) {
      newChecked.push(value);
    } else {
      newChecked.splice(currentIndex, 1);
    }

    setChecked(newChecked);
  };

  const numberOfChecked = (items) => intersection(checked, items).length;

  const handleToggleAll = (items) => () => {
    if (numberOfChecked(items) === items.length) {
      setChecked(not(checked, items));
    } else {
      setChecked(union(checked, items));
    }
  };

  const handleCheckedRight = () => {
    setRight(right.concat(leftChecked));
    setLeft(not(left, leftChecked));
    setChecked(not(checked, leftChecked));
  };

  const handleCheckedLeft = () => {
    setLeft(left.concat(rightChecked));
    setRight(not(right, rightChecked));
    setChecked(not(checked, rightChecked));
  };

  const customList = (title, items) => (
    <Card>
      <CardHeader
        className={classes.cardHeader}
        avatar={
          <Checkbox
            onClick={handleToggleAll(items)}
            checked={numberOfChecked(items) === items.length && items.length !== 0}
            indeterminate={numberOfChecked(items) !== items.length && numberOfChecked(items) !== 0}
            disabled={items.length === 0}
            inputProps={{ 'aria-label': 'all items selected' }}
          />
        }
        title={title}
        subheader={`${numberOfChecked(items)}/${items.length} Seleccionados`}
      />
      <Divider />
      <List className={classes.list} dense component="div" role="list">
        {items.map((value) => {
          const labelId = `transfer-list-all-item-${value}-label`;

          return (
            <ListItem key={value} role="listitem" button onClick={handleToggle(value)}>
              <ListItemIcon>
                <Checkbox
                  checked={checked.indexOf(value) !== -1}
                  tabIndex={-1}
                  disableRipple
                  inputProps={{ 'aria-labelledby': labelId }}
                />
              </ListItemIcon>
              <ListItemText id={labelId} primary={`Producto ${value + 1}`} />
            </ListItem>
          );
        })}
        <ListItem />
      </List>
    </Card>
  );
/** fin list **/

  /** add rows **/
  const getInput = (event,val) => {
    console.log(val);
    //setProductSelected(val)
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


/** menu y busqueda  **/

//const [tipo, setTipo] = React.useState(0);
const options = options_busqueda_producto;
const [valBusqueda, setBusqueda ] = React.useState("");


const updatevalue = (e) => {
  setBusqueda(e.target.value)
 
}

const [openMenu, setOpenMenu] = React.useState(false);
const anchorRef = React.useRef(null);
const [selectedIndex, setSelectedIndex] = React.useState(0);

const handleClickMenu = () => {
  console.info(`You clicked ${options[selectedIndex]}`);
};

const handleMenuItemClickMenu = (event, index) => {
  setSelectedIndex(index);
  setOpenMenu(false);
};

const handleToggleMenu = () => {
  setOpenMenu((prevOpen) => !prevOpen);
};

const handleCloseMenu = (event) => {
  if (anchorRef.current && anchorRef.current.contains(event.target)) {
    return;
  }

  setOpenMenu(false);
};



/*   const filterData = (value) =>{
  console.log(value);
  //console.log("tmpMangaList", mangaListTmp);
  //console.log("mangaList", mangaList);
   //updatevalue(value);

  if(value.length != ""){
    console.log("diferente de vacio");
    _busqueda( filterContain(productos,"producDescripcion",value));
  }else{
    console.log("vacio");
    _busqueda(productos);
  }
  
} */


const handlebusqueda = () => {
  //console.log(valBusqueda)
  //console.log("selected index", options[selectedIndex]);
  //console.log("selected index:", selectedIndex);
  
  // backdrop(true);
  if(valueRadioTipo === '1'){
    handleOnAdd();
  } else {
    setShowTicketDescuento(true);
  }
  
  //_busqueda(valBusqueda, selectedIndex);
}
const busqueda = (item) => {
  //_busqueda(item,productos);
}

const changeValue = (e) => {
  console.log(e.key);
  if (e.key === 'Enter') {
            console.log("enter");
            e.preventDefault();
            handlebusqueda();
            //backdrop(true);
          //_busqueda(valBusqueda,productos);
       }
}


 /** radio tipo**/


 const [valueRadioTipo, setValueRadioTipo] = React.useState('1');
 const [showTicketDescuento, setShowTicketDescuento] = React.useState(false);

  const handleChangeRadioTipo = (event) => {
    setValueRadioTipo(event.target.value);
  };


      return (
       <div>
           
         <Container  component="main" maxWidth="sm">
          
          
          <Paper className={classes.paperInside}  >
            <div  >
                                       

                    
             {/*    <Formik
                initialValues={{ tipo: '',descripcion: '',vigenciaini: '', vigenciafin: '', plataforma: false, pv: false, cantidad: ''}}
                    validate={values => {
                        const errors = {};
                   

                        return errors;
                    }}
                    onSubmit={(values, { setSubmitting }) => {
                        
                        alert("Guardando...");
                        
                        handleChange_productos(false);
                      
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
                        }) => (
                            <Form onSubmit={handleSubmit} className={classes.form} autoComplete="off">
                             */}
                                      
                                      <Grid container  >
                                      {(() => {
                                          switch (activeStep) {
                                          case 0:
                                              return (
                                                
                                                <React.Fragment>
                                                   <Grid container justify="center" alignItems="center" >
                                        <Typography component="h5" variant="h6"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                                              Registrar Promociones
                                            </Typography>
                                        </Grid>
                                                <Grid item xs={12} >
                                                      
                                                <FormControl variant="outlined" className={classes.formControl} fullWidth>
                                                          <InputLabel id="tipo-label">Tipo</InputLabel>
                                                          <Select
                                                            labelId="tipo-label"
                                                            // onChange={handleChange}
                                                            className={classes.textField}
                                                            name="tipo"
                                                            label="Tipo"
                                                            //value={values.tipo}
                                                            //onChange={handleChange}
                                                            //onBlur={handleBlur}
                                                            //helperText={(errors.tipo && touched.tipo) && errors.tipo}
                                                            margin="normal"
                                                            //error={(errors.tipo && touched.tipo) && errors.tipo}
                                                          >
                                                            <MenuItem value="">
                                                              <em>Ninguno</em>
                                                            </MenuItem>
                                                            {tipo.map((row) => (
                                                              <MenuItem value={row.id}>{row.nombre}</MenuItem>  
                                                            ))}
                                                          </Select>
                                                        </FormControl>
                                                        
                                               </Grid>
                                                <Grid item xs={12} >
                                                      
                                                       <TextField
                                                                        label="Descripcion"
                                                                        name="descripcion"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        className={classes.textField}
                                                                        //value={values.descripcion}
                                                                       // onChange={handleChange}
                                                                        //onBlur={handleBlur}
                                                                        //helperText={(errors.descripcion && touched.descripcion) && errors.descripcion}
                                                                        margin="normal"
                                                                        //error={(errors.descripcion && touched.descripcion) && errors.descripcion}
                                                                     />
                                                </Grid>
                                                <Grid item xs={6} >
                                                <TextField
                                                    id="vigenciaini"
                                                    label="Vigencia Inicio"
                                                    type="date"
                                                    name="vigenciaini"
                                                    //value={values.vigenciaini}
                                                    defaultValue="2022-05-17"
                                                    className={classes.textField}
                                                    InputLabelProps={{
                                                      shrink: true,
                                                    }}
                                                    //onChange={handleChange}
                                                    //onBlur={handleBlur}
                                                    //helperText={(errors.vigenciaini && touched.vigenciaini) && errors.vigenciaini}
                                                    margin="normal"
                                                    //error={(errors.vigenciaini && touched.vigenciaini) && errors.vigenciaini}
                                                  />
                                                      {/*  <TextField
                                                                        label="User Name"
                                                                        name="user"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        className={classes.textField}
                                                                        value={values.user}
                                                                        onChange={handleChange}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.user && touched.user) && errors.user}
                                                                        margin="normal"
                                                                        error={(errors.user && touched.user) && errors.user}
                                                                     /> */}
                                                </Grid>
                                                <Grid item xs={6}>
                                                <TextField
                                                    id="vigenciafin"
                                                    label="Vigencia Fin"
                                                    name="vigenciafin"
                                                    //value={values.vigenciafin}
                                                    type="date"
                                                    defaultValue="2022-05-17"
                                                    className={classes.textField}
                                                    InputLabelProps={{
                                                      shrink: true,
                                                    }}
                                                    //onChange={handleChange}
                                                    //onBlur={handleBlur}
                                                    //helperText={(errors.vigenciafin && touched.vigenciafin) && errors.vigenciafin}
                                                    margin="normal"
                                                    //error={(errors.vigenciafin && touched.vigenciafin) && errors.vigenciafin}
                                                  />
                                                    {/*   <TextField
                                                        name="password"
                                                        label="Password"
                                                        variant="outlined"
                                                        fullWidth
                                                        className={classes.textField}
                                                        value={values.password}
                                                        onChange={handleChange}
                                                        onBlur={handleBlur}
                                                        helperText={(errors.password && touched.password) && errors.password}
                                                        margin="normal"
                                                        error={(errors.password && touched.password) && errors.password}
                                                      /> */}
                                                    </Grid>
                                                    <Grid item xs={6}>
                                               
                                                    <FormControl component="fieldset" paddingTop='20px'>
                                                        <FormLabel component="legend">Visible:</FormLabel>
                                                        <FormGroup>
                                                          <FormControlLabel
                                                            control={<Switch 
                                                              //checked={values.plataforma} 
                                                            //onChange={handleChange} 
                                                            name="plataforma" />}
                                                            label="Plataforma"
                                                          />
                                                          <FormControlLabel
                                                            control={<Switch 
                                                              //checked={values.pv} 
                                                            //onChange={handleChange} 
                                                            name="pv" />}
                                                            label="Punto de Venta"
                                                          />
                                                        {/*   <FormControlLabel
                                                            control={<Switch checked={state.antoine} onChange={handleChange} name="antoine" />}
                                                            label="Antoine Llorca"
                                                          /> */}
                                                        </FormGroup>
                                                        {/* <FormHelperText>Be careful</FormHelperText> */}
                                                      </FormControl>
                                                    </Grid>
                                                    <Grid item xs={6} >
                                                <TextField
                                                    id="cantidad"
                                                    label="Paquetes Disponibles"
                                                    
                                                    name="cantidad"
                                                   // value={values.cantidad}
                                                    
                                                    className={classes.textField}
                                                    InputLabelProps={{
                                                      shrink: true,
                                                    }}
                                                    //onChange={handleChange}
                                                    //onBlur={handleBlur}
                                                    //helperText={(errors.cantidad && touched.cantidad) && errors.cantidad}
                                                    margin="normal"
                                                    //error={(errors.cantidad && touched.cantidad) && errors.cantidad}
                                                  />
                                                      {/*  <TextField
                                                                        label="User Name"
                                                                        name="user"
                                                                        variant="outlined"
                                                                        fullWidth
                                                                        className={classes.textField}
                                                                        value={values.user}
                                                                        onChange={handleChange}
                                                                        onBlur={handleBlur}
                                                                        helperText={(errors.user && touched.user) && errors.user}
                                                                        margin="normal"
                                                                        error={(errors.user && touched.user) && errors.user}
                                                                     /> */}
                                                </Grid>
                                                 
                                                    </React.Fragment>
                                              )
                                        case 1:
                                          return (
                                            <React.Fragment>
                                              
                                             <Grid
                                            container
                                            spacing={2}
                                            justifyContent="center"
                                            alignItems="center"
                                          >

      <Grid container justify="center" alignItems="center" >
          <Typography component="h5" variant="h6"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
          Requisitos / Beneficios
          </Typography>
          
      </Grid>
      <Grid container  >
          
          <FormControl component="fieldset" style={{marginLeft: '10px'}}>
            <FormLabel component="legend">Tipo</FormLabel>
            <RadioGroup aria-label="gender" name="gender1" value={valueRadioTipo} onChange={handleChangeRadioTipo}>
              <FormControlLabel value="1" control={<Radio />} label="SKU" />
              <FormControlLabel value="2" control={<Radio />} label="Ticket" />
            </RadioGroup>
          </FormControl>
      </Grid>
      <Grid item xs={12} md={12} lg={12}  alignItems="center">
                    <Paper component="form" className={classes.search_content}  ref={anchorRef} aria-label="split button">
                        
                      <InputBase
                        className={classes.input}
                        placeholder={'Busqueda por '+options[selectedIndex]}
                        onChange={updatevalue}
                        //onChange={(e) => filterData(e.target.value)} 
                        //onKeyDown={changeValue}
                        onKeyPress={changeValue}
                        // inputProps={{ 'aria-label': 'search google maps' }}
                      />
                      {/* <IconButton type="submit" className={classes.iconButton} aria-label="search">
                        <SearchIcon />
                      </IconButton> */}
                      <Divider className={classes.divider} orientation="vertical" />
                      <IconButton color="primary" className={classes.iconButton} aria-label="directions" 
                      //onClick={handlebusqueda}
                      disabled
                      >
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
                        {/* <MenuIcon /> */}
                        {/* <Button */}
                      {/*    color="primary"
                          size="small"
                          aria-controls={openMenu ? 'split-button-menu' : undefined}
                          aria-expanded={openMenu ? 'true' : undefined}
                          aria-label="select merge strategy"
                          aria-haspopup="menu"
                          onClick={handleToggleMenu}
                        > */}
                          <ArrowDropDownIcon />
                        {/* </Button> */}
                      </IconButton> 
                    </Paper>
                  </Grid>
                  <Popper open={openMenu} anchorEl={anchorRef.current} role={undefined} placement={'left-start'} transition disablePortal>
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
                    </Popper>

                    {valueRadioTipo === '1' ? (
                      <Grid>
                        <Grid container justify="center" alignItems="center" >
                            <Typography component="h5" variant="h6"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                            Sku Seleccionado
                            </Typography>
                        </Grid>
                        <Table className={classes.table} size="small" aria-label="a dense table">
                          <TableHead>
                            <TableRow>
                              <TableCell>SKU</TableCell>
                              <TableCell>Cantidad Requerida</TableCell>
                              <TableCell>Unidad de Medida</TableCell>
                              <TableCell>Clase de Descuento</TableCell>
                              <TableCell>Valor de Condicion</TableCell>
                              <TableCell>Eliminar</TableCell>
                            </TableRow>
                          </TableHead>
                        </Table>
                        {rows.map((row, index) => (
                          <Row
                            {...row}
                            onChange={(name, value) => handleOnChange(index, name, value)}
                            onRemove={() => handleOnRemove(index)}
                            key={index}
                          />
                        ))}
                      </Grid>
                    ) : (
                      <Grid>
                        <Grid container justify="center" alignItems="center" >
                            <Typography component="h5" variant="h6"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                            Monto de Ticket
                            </Typography>
                        </Grid>
                        <Table className={classes.table}  aria-label="a dense table">
                          <TableHead>
                            <TableRow>
                              <TableCell>Monto de Compra</TableCell>
                              <TableCell>SKU</TableCell>
                              <TableCell>Cantidad Requerida</TableCell>
                              <TableCell>Unidad de Medida</TableCell>
                              <TableCell>Clase de Descuento</TableCell>
                              <TableCell>Valor de Condicion</TableCell>
                              
                            </TableRow>
                          </TableHead>
                          <TableBody >
                          
                            <TableRow >
                            <TableCell  >
                              <TextField
                                  label="Monto"
                                  name="nombre"
                                  variant="standard"
                                  //width="100%"
                                  fullWidth
                                  
                                  //size="small"
                                  style={{ 
                                    width: '100%',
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
                              </TableCell>
                              <TableCell >
                              <TextField
                                  label="SKU"
                                  name="nombre"
                                  variant="standard"
                                  //width="50%"
                                  disabled
                                  //size="small"
                                  style={{ 
                                    //width: '20%',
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
                              </TableCell>
                              <TableCell >
                              <TextField
                                  label="Cantidad Minima"
                                  name="nombre"
                                  variant="standard"
                                  //width="30%"
                                  autoComplete="off"
                                  //size="small"
                                  style={{ 
                                    //width: '15%',
                                    padding: '5px'}}
                                  //className={classes.textField}
                                  //value={values.pdesc}
                                  //onChange={handleChange}
                                  //onBlur={handleBlur}
                                  //helperText={(errors.pdesc && touched.pdesc) && errors.pdesc}
                                  margin="normal"
                                  //error={(errors.pdesc && touched.pdesc) && errors.pdesc}
                                />
                                </TableCell>
                              <TableCell >
                              {/*   </Grid>
                                <Grid item xs={4} sm={4}> */}
                                  <FormControl variant="standard" 
                                  style={{  padding: '5px', marginTop: '12px', 
                                  //width: '20%'
                                }}
                                  //size="small"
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
                                </TableCell>
                              <TableCell align="right">
                                <FormControl variant="standard" 
                                  style={{  padding: '5px', marginTop: '12px', 
                                  //width: '20%'
                                }}
                                  //size="small"
                                  //className={classes.formControl} 
                                  //</Grid>style={{margin: '16px 0 0 0'}}
                                  >
                                  <InputLabel htmlFor="outlined-age-native-simple">Tipo</InputLabel>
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
                                    <option value={10}>DESC %</option>
                                    <option value={20}>N/A</option>
                                    
                                  </Select>
                                </FormControl>
                                </TableCell>
                              <TableCell >
                                <TextField
                                  label="Valor"
                                  name="nombre"
                                  variant="standard"
                                  //width="50%"
                                  
                                  //size="small"
                                  style={{ 
                                    //width: '15%',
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
                              </TableCell>
                              
                              
                            </TableRow>
                            
                        </TableBody>
                        </Table>
                     
                      </Grid>
                    )}
    
      {/* <button onClick={handleOnAdd}>Agregar</button> */}
  {/*     <Tooltip title="Agregar" arrow>
                        <IconButton  aria-label="add"  onClick={()=> handleOnAdd()} style={{ color: '#5cb85c' }}>
                          <AddCircleOutlineIcon />
                        </IconButton>
                        </Tooltip> */}
 
 
                                        </Grid>
                                          </React.Fragment>);
                                      // case 2:
                                      // return (
                                      //   <React.Fragment>
                                      // </React.Fragment>);

                                      default:
                                          throw new Error('Unknown step');
                                      }
                                  })()}
                                      </Grid>

                                            

<Grid container alignItems="center" justify="space-between" style={{ marginTop: '20px', marginBottom: '20px' }}>
                                            <Grid item>
                                            {activeStep !== 0 && (
                                                  
                                                  <Button onClick={handleBack} className={classes.button}>
                                                    Atras
                                                  </Button>
                                                
                                              )}
                                              {activeStep === 0 && (
                                               <Button  variant="outlined" className={classes.button} 
                                                      type="button"
                                                      onClick={handleClose}
                                                      style={{ textTransform: "none", backgroundColor: '#d9534f' ,color: '#fff', width: '100%' }} 
                                                      >
                                                        Cancelar
                                                      </Button>)}
                                            </Grid>
                                            <Grid item>
                                            {activeStep  !== 1 && (
                                                  
                                                  <Button
                                                  variant="contained"
                                                  color="primary"
                                                  onClick={handleNext}
                                                  className={classes.button}
                                                  style={{ textTransform: "none", color: '#fff' }} 
                                                >
                                                  Siguiente
                                                </Button>
                                                
                                              )}
                                            {activeStep  === 1 && (
                                                  
                                                  <Button 
                                                  variant="contained" 
                                                  //type="submit" 
                                                  className={classes.button} 
                                                  onClick={handleClose}
                                                  style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff' }} 
                                                  //disabled={isSubmitting}
                                                  >GUARDAR</Button>
                                                
                                              )}
                                           </Grid>
                                        </Grid>
                                               
                                    
                       {/*     </Form>
                        )}
               
                </Formik>    */}
            </div>   
            </Paper>  
                    
          
      </Container>
           
       </div>
  );
}





const defaultState = {
  sku: "",
  cantidad: "",
  unidad: "",
  tipo: "",
  valor: "",
  area: ""
};

function Row({ onChange, onRemove, nombre, email, telefono, area }) {
  return (
    <Grid item xs={12} sm={12}>
      {/* <Grid item xs={4} sm={4}> */}
      <TextField
         label="SKU"
         name="nombre"
         variant="outlined"
         //width="50%"
         disabled
         size="small"
         style={{ width: '20%',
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
         style={{ width: '15%',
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
         style={{  padding: '5px', marginTop: '12px', width: '20%'}}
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

      <FormControl variant="outlined" 
         style={{  padding: '5px', marginTop: '12px', width: '20%'}}
         size="small"
         //className={classes.formControl} 
         //</Grid>style={{margin: '16px 0 0 0'}}
         >
        <InputLabel htmlFor="outlined-age-native-simple">Tipo</InputLabel>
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
          <option value={10}>DESC %</option>
          <option value={20}>N/A</option>
          
        </Select>
      </FormControl>
      <TextField
         label="Valor"
         name="nombre"
         variant="outlined"
         //width="50%"
         disabled
         size="small"
         style={{ width: '15%',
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



function not(a, b) {
  return a.filter((value) => b.indexOf(value) === -1);
}

function intersection(a, b) {
  return a.filter((value) => b.indexOf(value) !== -1);
}

function union(a, b) {
  return [...a, ...not(b, a)];
}
export default connect(mapStateToProps, mapDispatchToProps)(MAgregar)