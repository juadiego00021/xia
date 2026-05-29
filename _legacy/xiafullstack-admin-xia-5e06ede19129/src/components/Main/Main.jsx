import React, { useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { useHistory } from 'react-router-dom';
import { mapStateToProps, mapDispatchToProps } from "./../../actions/Main/MainAction";
import Typography from '@material-ui/core/Typography';
import Container from '@material-ui/core/Container';
import Paper from '@material-ui/core/Paper';
//import Button from '@material-ui/core/Button';
import CameraIcon from '@material-ui/icons/PhotoCamera';
import LocalGroceryStoreIcon from '@material-ui/icons/LocalGroceryStore';
import StorefrontIcon from '@material-ui/icons/Storefront';
import AttachMoneyIcon from '@material-ui/icons/AttachMoney';
import AccountBalanceIcon from '@material-ui/icons/AccountBalance';
import DescriptionIcon from '@material-ui/icons/Description';
import BusinessIcon from '@material-ui/icons/Business';
import SettingsIcon from '@material-ui/icons/Settings';
import ShoppingCartIcon from '@material-ui/icons/ShoppingCart';
import StoreIcon from '@material-ui/icons/Store';
import AssessmentIcon from '@material-ui/icons/Assessment';
import LocalShippingIcon from '@material-ui/icons/LocalShipping';
import DesktopWindowsIcon from '@material-ui/icons/DesktopWindows';
import CategoryIcon from '@material-ui/icons/Category';
//import Card from '@material-ui/core/Card';
import CardActions from '@material-ui/core/CardActions';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import Grid from '@material-ui/core/Grid';
import Toolbar from '@material-ui/core/Toolbar';
import CardHeader from '@material-ui/core/CardHeader';
import { config, BASEURL_SELLING_POINT } from './../../data';
import { Button } from 'ui-neumorphism'
import LocalOfferIcon from '@material-ui/icons/LocalOffer';

//import 'ui-neumorphism/dist/index.css'


import {
  H4,
  H5,
  H6,
  Card,
  Body2,
  Caption,
  Subtitle2,
  IconButton,
  withResize,
  ToggleButton,
  ProgressCircular,
} from 'ui-neumorphism'

import {
    Link
  } from "react-router-dom";

import { connect } from "react-redux"
import { Box } from '@material-ui/core';
import Styles from '../../Styles/Style';


//function Main() {
  function Main({get_almacenes,get_productos, backdrop,_get_marcas,_get_presentacion,_get_unidades,_get_segmento,_get_fabricante, _get_productos_precio, darkMode,_get_productos_catalogos, get_productos_2, _get_subunidades, _get_Gpo_Impuesto, _get_Impuestos }) {
  const classes = Styles();
  const history = useHistory();
  //const [darkMode, setDarkMode] = useState(false);
  const [elevation, setElevation] = useState(1);

  const almacenes= () => {
    //setTheme(true);
    //this.darkState = true;
    backdrop(true);
    //get_productos();
    //_get_productos_catalogos();
    //_get_unidades();
    //get_almacenes();
    _get_marcas();
    _get_presentacion();
    _get_unidades();
    //_get_segmento();
    _get_fabricante();
    //_get_productos_precio();
    _get_subunidades();
    history.push('/almacenes');
  }

  const productos= () => {
    //backdrop(true);
    //get_productos_2();
    //_get_Gpo_Impuesto();
    //_get_Impuestos();
      //get_productos();
    //_get_productos_catalogos();
    _get_marcas();
    _get_presentacion();
    _get_unidades();
    //_get_segmento();
    _get_fabricante();
    //_get_productos_precio();
    _get_subunidades();
    
    history.push('/productos');
  }
  
  const  promociones= () => {
    history.push('/promociones');
  }
  // const backdrop = () => {
  //   backdrop(true);
  // }
  
  const configuracion= () => {
    //setTheme(true);
    //this.darkState = true;
    backdrop(true);
    //get_productos();
    //_get_productos_catalogos();
    //_get_unidades();
    //get_almacenes();
    history.push('/configuracion');
    backdrop(false);
  }
  

  const usuarios= () => {
    backdrop(true);
    history.push('/usuarios');
    backdrop(false);
  }

  const pv= () => {
    //backdrop(true);
    //history.push('/usuarios');
    //backdrop(false);
    window.location.href = BASEURL_SELLING_POINT; 
  }
  
  

  return (
    <main>
        {/* Hero unit */}
        <div className={classes.main}>
          <Container maxWidth="sm" className={classes.cardGrid}>
          
                    <Box width="auto" textAlign="center" m={1} >
                           <br/>
                           <br/>
                        </Box>
                
          </Container>
        </div>
        <Container className={classes.cardGrid} maxWidth="md">
          {/* End hero unit */}
          <Grid container spacing={1}>
            
            {/* menu item */}
              <Grid item  xs={12} sm={6} md={2} align="center" onClick={almacenes}>
                <Card className={classes.card}
                elevation={elevation}
                dark = {darkMode}
                style={{ padding: '16px', width: '90%', margin: '16px 0px' }}
              >
                <Card
                  flat
                  style={{
                    width: '50px',
                    height: '50px',
                    marginBottom: '8px',
                    paddingTop: '4px'
                  }}
                >
                  <StoreIcon />
                  {/* <Icon path={mdiArmFlex} size={1} color='var(--primary)' /> */}
                </Card>
                <Subtitle2  >Almacenes</Subtitle2>
                {/* <Subtitle2 style={{ marginBottom: '8px' }}>training</Subtitle2> */}
                {/* <Caption secondary>In progress..</Caption> */}
              </Card>
                
              </Grid>
            {/* fin menu item */}

            {/* menu item */}
            <Grid item  xs={12} sm={6} md={2} align="center" onClick={productos}>
                <Card className={classes.card}
                elevation={elevation}
                dark = {darkMode}
                style={{ padding: '16px', width: '90%', margin: '16px 0px' }}
              >
                <Card
                  flat
                  style={{
                    width: '50px',
                    height: '50px',
                    marginBottom: '8px',
                    paddingTop: '4px'
                  }}
                >
                  <CategoryIcon />
                  {/* <Icon path={mdiArmFlex} size={1} color='var(--primary)' /> */}
                </Card>
               <Subtitle2>Productos</Subtitle2>
                {/* <Subtitle2 style={{ marginBottom: '8px' }}>training</Subtitle2>
                <Caption secondary>In progress..</Caption> */}
              </Card>
                
              </Grid>
            {/* fin menu item */}
            

            
{/* menu item */}
<Grid item  xs={12} sm={6} md={2} align="center"  onClick={promociones}>
                <Card className={classes.card}
                elevation={elevation}
                dark = {darkMode}
                style={{ padding: '16px', width: '90%', margin: '16px 0px' }}
              >
                <Card
                  flat
                  style={{
                    width: '50px',
                    height: '50px',
                    marginBottom: '8px',
                    paddingTop: '4px'
                  }}
                >
                  <LocalOfferIcon />
                  {/* <Icon path={mdiArmFlex} size={1} color='var(--primary)' /> */}
                </Card>
               <Subtitle2>Promociones</Subtitle2> 
                {/* <Subtitle2 className={classes.Subtitle} style={{ marginBottom: '8px' }}>training</Subtitle2>
                <Caption secondary>In progress..</Caption> */}
              </Card>
                
              </Grid>
            {/* fin menu item */}
{/* menu item */}
{/* <Grid item  xs={12} sm={6} md={2} align="center" >
                <Card className={classes.card}
                elevation={elevation}
                dark = {darkMode}
                style={{ padding: '16px', width: '90%', margin: '16px 0px' }}
              >
                <Card
                  flat
                  style={{
                    width: '50px',
                    height: '50px',
                    marginBottom: '8px',
                    paddingTop: '4px'
                  }}
                >
                  <LocalGroceryStoreIcon />
                  
                </Card>
               <Subtitle2>Compras</Subtitle2> 
                
              </Card>
                
              </Grid> */}
            {/* fin menu item */}

{/* menu item */}
<Grid item  xs={12} sm={6} md={2} align="center" >
                <Card className={classes.card}
                elevation={elevation}
                dark = {darkMode}
                style={{ padding: '16px', width: '90%', margin: '16px 0px' }}
              >
                <Card
                  flat
                  style={{
                    width: '50px',
                    height: '50px',
                    marginBottom: '8px',
                    paddingTop: '4px'
                  }}
                >
                  <AttachMoneyIcon />
                  {/* <Icon path={mdiArmFlex} size={1} color='var(--primary)' /> */}
                </Card>
               <Subtitle2>Ventas</Subtitle2> 
                {/* <Subtitle2 className={classes.Subtitle} style={{ marginBottom: '8px' }}>training</Subtitle2>
                <Caption secondary>In progress..</Caption> */}
              </Card>
                
              </Grid>
            {/* fin menu item */}

{/* menu item */}
<Grid item  xs={12} sm={6} md={2} align="center" >
                <Card className={classes.card}
                elevation={elevation}
                dark = {darkMode}
                style={{ padding: '16px', width: '90%', margin: '16px 0px' }}
              >
                <Card
                  flat
                  style={{
                    width: '50px',
                    height: '50px',
                    marginBottom: '8px',
                    paddingTop: '4px'
                  }}
                >
                  <DesktopWindowsIcon />
                  {/* <Icon path={mdiArmFlex} size={1} color='var(--primary)' /> */}
                </Card>
               <Subtitle2>Caja</Subtitle2>
                {/* <Subtitle2 className={classes.Subtitle} style={{ marginBottom: '8px' }}>training</Subtitle2>
                <Caption secondary>In progress..</Caption> */}
              </Card>
                
              </Grid>
            {/* fin menu item */}

{/* menu item */}
<Grid item  xs={12} sm={6} md={2} align="center" >
                <Card className={classes.card}
                elevation={elevation}
                dark = {darkMode}
                style={{ padding: '16px', width: '90%', margin: '16px 0px' }}
              >
                <Card
                  flat
                  style={{
                    width: '50px',
                    height: '50px',
                    marginBottom: '8px',
                    paddingTop: '4px'
                  }}
                >
                  <DescriptionIcon />
                </Card>
               <Subtitle2>Facturacion</Subtitle2>
              </Card>
                
              </Grid>
            {/* fin menu item */}

{/* menu item */}
<Grid item  xs={12} sm={6} md={2} align="center" >
                <Card className={classes.card}
                elevation={elevation}
                dark = {darkMode}
                style={{ padding: '16px', width: '90%', margin: '16px 0px' }}
              >
                <Card
                  flat
                  style={{
                    width: '50px',
                    height: '50px',
                    marginBottom: '8px',
                    paddingTop: '4px'
                  }}
                >
                  <LocalShippingIcon />
                </Card>
               <Subtitle2>Logistica</Subtitle2>
              </Card>
                
              </Grid>
            {/* fin menu item */}

{/* menu item */}
<Grid item  xs={12} sm={6} md={2} align="center" >
                <Card className={classes.card}
                elevation={elevation}
                dark = {darkMode}
                style={{ padding: '16px', width: '90%', margin: '16px 0px' }}
              >
                <Card
                  flat
                  style={{
                    width: '50px',
                    height: '50px',
                    marginBottom: '8px',
                    paddingTop: '4px'
                  }}
                >
                  <AccountBalanceIcon />
                </Card>
               <Subtitle2>Contabilidad</Subtitle2>
              </Card>
                
              </Grid>
            {/* fin menu item */}

{/* menu item */}
<Grid item  xs={12} sm={6} md={2} align="center" >
                <Card className={classes.card}
                elevation={elevation}
                dark = {darkMode}
                style={{ padding: '16px', width: '90%', margin: '16px 0px' }}
              >
                <Card
                  flat
                  style={{
                    width: '50px',
                    height: '50px',
                    marginBottom: '8px',
                    paddingTop: '4px'
                  }}
                >
                  <BusinessIcon />
                </Card>
               <Subtitle2>Empresa</Subtitle2>
              </Card>
                
              </Grid>
            {/* fin menu item */}

{/* menu item */}
<Grid item  xs={12} sm={6} md={2} align="center"  onClick={pv}>
                <Card className={classes.card}
                elevation={elevation}
                dark = {darkMode}
                style={{ padding: '16px', width: '90%', margin: '16px 0px' }}
              >
                <Card
                  flat
                  style={{
                    width: '50px',
                    height: '50px',
                    marginBottom: '8px',
                    paddingTop: '4px'
                  }}
                >
                  <StorefrontIcon />
                </Card>
               <Subtitle2>PV</Subtitle2>
               
              </Card>
                
              </Grid>
            {/* fin menu item */}

{/* menu item */}
<Grid item  xs={12} sm={6} md={2} align="center" >
                <Card className={classes.card}
                elevation={elevation}
                dark = {darkMode}
                style={{ padding: '16px', width: '90%', margin: '16px 0px' }}
              >
                <Card
                  flat
                  style={{
                    width: '50px',
                    height: '50px',
                    marginBottom: '8px',
                    paddingTop: '4px'
                  }}
                >
                  <ShoppingCartIcon />
                  
                </Card>
               <Subtitle2>E-Commerce</Subtitle2>
              
              </Card>
                
              </Grid>
            {/* fin menu item */}

{/* menu item */}
<Grid item  xs={12} sm={6} md={2} align="center" >
                <Card className={classes.card}
                elevation={elevation}
                dark = {darkMode}
                style={{ padding: '16px', width: '90%', margin: '16px 0px' }}
              >
                <Card
                  flat
                  style={{
                    width: '50px',
                    height: '50px',
                    marginBottom: '8px',
                    paddingTop: '4px'
                  }}
                >
                  <AssessmentIcon />
                  
                </Card>
               <Subtitle2>Reportes</Subtitle2>
               
              </Card>
                
              </Grid>
            {/* fin menu item */}

{/* menu item */}
<Grid item  xs={12} sm={6} md={2} align="center"  onClick={configuracion} >
                <Card className={classes.card}
                elevation={elevation}
                dark = {darkMode}
                style={{ padding: '16px', width: '90%', margin: '16px 0px' }}
              >
                <Card
                  flat
                  style={{
                    width: '50px',
                    height: '50px',
                    marginBottom: '8px',
                    paddingTop: '4px'
                  }}
                >
                  <SettingsIcon />
                  
                </Card>
               <Subtitle2>Configuracion</Subtitle2>
               
              </Card>
                
              </Grid>
            {/* fin menu item */}



          </Grid>
        </Container>
      
      </main>
    
      
       
      

  );
}


export default connect(mapStateToProps, mapDispatchToProps)(Main)