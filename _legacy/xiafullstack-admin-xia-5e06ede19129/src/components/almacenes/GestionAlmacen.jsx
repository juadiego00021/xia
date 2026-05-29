import { makeStyles } from "@material-ui/core";
import AppBar from '@material-ui/core/AppBar';
import Box from '@material-ui/core/Box';
import Tab from '@material-ui/core/Tab';
import Tabs from '@material-ui/core/Tabs';
import Typography from '@material-ui/core/Typography';
import PropTypes from 'prop-types';
import React, { useEffect } from "react";
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../actions/Almacenes/ModalAlmacenesAction";
import StyledBreadcrumbs from "../Genericos/StyledBreadcrumbs";
import Subtitulo from "../Genericos/Subtitulo";
import Cargas from "./cargas/Cargas";
import Detalles from "./Detalles";
import Stock from "./stock/Stock";
import Movimientos from "./movimientos/Movimientos";
import RegistraCargas  from "./cargas/RegistraCargas";
import Informes from "./Informes";

import AgregaArticulos from "./cargas/AgregaArticulos";
import AgregaArticulosMovs from "./movimientos/AgregaArticulosMovs";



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
  
 


  const GestionAlmacen =({ handleChange_almacenes, almacen_selected }) => {
    
      const classes = useStyles();
      const [showPassword, setShowHide] = React.useState(false);
      const [migajas, setMigajas] = React.useState([{"name":"Inicio","linkTo":"/inicio"},{"name":"Gestion de Almacenes","linkTo":"/almacenes"},{"name": ""+almacen_selected.erp_code,"linkTo":"/gestionalm"}]);
      const [value, setValue] = React.useState(0);


      useEffect(() => {
        
  
      }, []);

    
      const handleChange = (event, newValue) => {
        setValue(newValue);
      };

      
      const handleClickShowPassword = () => {
       setShowHide(!showPassword);
      };
    
      const handleMouseDownPassword = (event) => {
        event.preventDefault();
      };

      const [age, setAge] = React.useState('');

      const handleClose = () => {
        handleChange_almacenes(false);
      };


  
      
      return (
       <div>
            <Subtitulo titulo="Gestion de Almacenes" />
           <StyledBreadcrumbs items={migajas} />
           <AppBar position="static" color="default">
        <Tabs
          value={value}
          onChange={handleChange}
          indicatorColor="primary"
          textColor="primary"
          variant="scrollable"
          scrollButtons="auto"
          aria-label="scrollable auto tabs example"
        >
          <Tab label="Detalles" {...a11yProps(0)} />
          <Tab label="Stock" {...a11yProps(1)} />
          <Tab label="Cargas Almacen" {...a11yProps(2)} />
          <Tab label="Movimientos" {...a11yProps(3)} />
          <Tab label="Inventarios" {...a11yProps(4)} />
          <Tab label="Informes" {...a11yProps(5)} />
          
        </Tabs>
      </AppBar>
      <TabPanel value={value} index={0}>
        <Detalles />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Stock/>
      </TabPanel>
      <TabPanel value={value} index={2}>
        <AgregaArticulos />
        {/* <RegistraCargas /> */}
         {/* <Cargas /> */}
      </TabPanel>
      <TabPanel value={value} index={3}>
       {/*  <Movimientos /> */}
        <AgregaArticulosMovs />
      </TabPanel>
      <TabPanel value={value} index={4}>
        Inventarios
      </TabPanel>
      <TabPanel value={value} index={5}>
      <Informes/>
      </TabPanel>
      
           
       </div>
  );
}


export default connect(mapStateToProps, mapDispatchToProps)(GestionAlmacen)