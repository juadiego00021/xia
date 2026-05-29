import React from 'react';

import { makeStyles, fade } from '@material-ui/core/styles';
import Grid from '@material-ui/core/Grid';


import ListarProductos from './ListarProductos';
import Calculator from './Calculator';
import Typography from '@material-ui/core/Typography';



const useStyles = makeStyles((theme) => ({
  sidebarAboutBox: {
    //padding: theme.spacing(1),
    backgroundColor: fade(theme.palette.primary.contrastText, 0.25),
  },
  sidebarSection: {
    marginTop: theme.spacing(1),
  },
  left: {
    backgroundColor: 'white',
    //padding: theme.spacing(1),
    //marginLeft: 1,
  }
}));


export default function Left(props) {
  const classes = useStyles();
  
  

  return (
    <Grid item xs={12} md={5} className={classes.left}>
      
          <ListarProductos></ListarProductos>
          <Calculator></Calculator>
      
    </Grid>
    // <Grid item xs={6} className={classes.left}>
   
    //   <ListarProductos></ListarProductos>
    //   <Calculator></Calculator>
     
    // </Grid>
  );
}
