import React from 'react';

import { makeStyles, fade } from '@material-ui/core/styles';
import Grid from '@material-ui/core/Grid';


import ListarProductos from './ListarProductos';
import Calculator from './Calculator';
import Typography from '@material-ui/core/Typography';

const useStyles = makeStyles((theme) => ({
   
    footer: {
      padding: theme.spacing(3, 2),
      marginTop: 'auto',
      backgroundColor: "#000",
      // backgroundColor:
      //   theme.palette.type === 'light' ? theme.palette.grey[200] : theme.palette.grey[800],
    },
  }));


export default function Footer(props) {
  const classes = useStyles();
  
  

  return (
    <footer className={classes.footer}>
        
      </footer>
  );
}


