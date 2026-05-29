import React from 'react';

import { makeStyles } from '@material-ui/core/styles';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import Busqueda from './Right/Busqueda';
import Articulos from './Right/Articulos';
import Divider from '@material-ui/core/Divider';

const useStyles = makeStyles((theme) => ({
    right: {
        backgroundColor: '#f2edf3',
        borderRadius: theme.shape.borderRadius,
      }
  }));

export default function Right(props) {
  const classes = useStyles();
  

  return (
   
    <Grid item xs={12} md={7} className={classes.right}>
      <Busqueda />
      <Divider variant="middle" />
      <Articulos />
    </Grid>
  );
}