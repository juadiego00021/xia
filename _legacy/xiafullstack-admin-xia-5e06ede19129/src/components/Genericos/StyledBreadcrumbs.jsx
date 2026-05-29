import React from 'react';
import Typography from '@material-ui/core/Typography';
import Toolbar from '@material-ui/core/Toolbar';
import Button from '@material-ui/core/Button';
import Breadcrumbs from '@material-ui/core/Breadcrumbs';
import NavigateNextIcon from '@material-ui/icons/NavigateNext';
import StoreIcon from '@material-ui/icons/Store';
import { fade, makeStyles } from '@material-ui/core/styles';
import {
  useHistory,
    Link
  } from "react-router-dom";
  

  const useStyles = makeStyles((theme) => ({
    toolbarSecondary: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    textAlign: "justify",
    fontSize: '18px',
    marginLeft: "8px",
    marginRight: "8px",
    color: "#000000",
        overflowX: 'auto',
      },
      toolbarTitle: {
        padding: theme.spacing(1,0,0,3),
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    textAlign: "justify",
    fontSize: '18px',
    marginLeft: "8px",
    marginRight: "8px",
    color: "#000000",
        overflowX: 'auto',
      },
      link: {
        display: 'flex',
        
      },
      icon: {
        marginRight: theme.spacing(0.5),
        width: 20,
        height: 20,
      },
       }));


  
  export default function StyledBreadcrumbs(props) {
    const history = useHistory();
    //const NHeader = () => {
     const classes = useStyles();
     const { items } = props;
    function handleClick(event) {
      event.preventDefault();
      console.info('You clicked a breadcrumb.');
    }
    return (
        <Toolbar component="nav" className={classes.toolbarSecondary}>
        <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />}  className={classes.toolbarTitle}>
        {items.map((item) => (
          <Link
            color="#fff"
            noWrap
            key={item.name}
            href='#'
            onClick={()=>{history.push(item.linkTo)}}
            className={classes.toolbarLink}
          >
            {item.name}
          </Link>
        ))}
        
        {/* <Link color="inherit" href="/getting-started/installation/" onClick={handleClick}>
          Core
        </Link>
        <Typography color="textPrimary">Breadcrumb</Typography> */}
      </Breadcrumbs>
      </Toolbar>
    );
  }