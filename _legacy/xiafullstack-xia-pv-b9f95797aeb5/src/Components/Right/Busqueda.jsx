import React from 'react';

import { makeStyles, fade } from '@material-ui/core/styles';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import InputBase from '@material-ui/core/InputBase';

import SearchIcon from '@material-ui/icons/Search';


const useStyles = makeStyles(theme => ({
    offset: theme.mixins.toolbar,
    
   
    grow: {
      flexGrow: 1,
    },
   
    search: {
      position: 'relative',
      borderRadius: theme.shape.borderRadius,
      backgroundColor: fade("#81bd68", 0.15),
      '&:hover': {
        backgroundColor: fade("#81bd68", 0.25),
      },
      marginRight: theme.spacing(2),
      marginLeft: 0,
      width: '100%',
      [theme.breakpoints.up('sm')]: {
        marginLeft: theme.spacing(3),
        width: 'auto',
      },
    },
    searchIcon: {
      padding: theme.spacing(0, 2),
      height: '100%',
      position: 'absolute',
      pointerEvents: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    inputRoot: {
      color: 'inherit',
    },
    inputInput: {
      padding: theme.spacing(1, 1, 1, 0),
      // vertical padding + font size from searchIcon
      paddingLeft: `calc(1em + ${theme.spacing(4)}px)`,
      transition: theme.transitions.create('width'),
      width: '100%',
      [theme.breakpoints.up('md')]: {
        width: '20ch',
      },
    },
    busqueda:{
        paddingTop: theme.spacing(2),
        paddingBottom: theme.spacing(2),
        background: "#fff",
        marginLeft: 4,
    }
}));

export default function Busqueda(props) {
  const classes = useStyles();
  

  return (
   
    <Grid item xs={12} md={12} className={classes.busqueda}>
             <div className={classes.grow} />
              <div className={classes.search} >
                <div className={classes.searchIcon}>
                  <SearchIcon  />
                </div>
                <InputBase
                  className="searchTop"
                  placeholder="Buscar Articulo"
                  classes={{
                    root: classes.inputRoot,
                    input: classes.inputInput,
                  }}
                  inputProps={{ 'aria-label': 'search' }}
                />
              </div>
    </Grid>
  );
}