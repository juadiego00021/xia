import React from 'react';
import Typography from '@material-ui/core/Typography';
import Toolbar from '@material-ui/core/Toolbar';
import { makeStyles } from '@material-ui/core/styles';
import {
  useHistory,
  Link
} from "react-router-dom";


const useStyles = makeStyles((theme) => ({
  toolbarSecondary: {

    overflowX: 'auto',
  },
  //subitulo
  toolbarTitle: {
    padding: theme.spacing(1, 0, 0, 3),
    marginTop: "30px",
    minHeight: "32px",
    textDecoration: "wavy",
    textDecorationColor: "#FF8E53",
    borderWidth: '0 0 3px 3px',
    position: "relative",
    borderStyle: "solid",
    borderImage: `linear-gradient(#B6B6B6 50%, #000000 90%) 6`,
    paddingTop: "0rem",
    border: "1vmin solid",
    width: "auto",
    fontSize: "30px",
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    textAlign: "center",
    fontSize: '25px',
    marginLeft: "3px",
    marginRight: "3px",
    fontWeight: "bold"
  },

}));



export default function Subtitulo(props) {
  const history = useHistory();
  //const NHeader = () => {
  const classes = useStyles();
  const { titulo } = props;

  return (
    <Toolbar component="nav" variant="dense" className={classes.toolbarSecondary}>
      <Typography variant="h6" className={classes.toolbarTitle}>
        {titulo}
      </Typography>
    </Toolbar>
  );
}