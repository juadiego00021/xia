import { Button, makeStyles } from "@material-ui/core";
import Container from '@material-ui/core/Container';
import Grid from "@material-ui/core/Grid";
import Paper from '@material-ui/core/Paper';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableRow from '@material-ui/core/TableRow';
import Typography from '@material-ui/core/Typography';
import React from "react";
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../actions/Almacenes/ModalAlmacenesAction";




 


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



//export default function AuthContent(props){
  const MDetalles =({ handleChange_almacenes, almacen_selected }) => {
    
      const classes = useStyles();
      const [showPassword, setShowHide] = React.useState(false);
      
      const handleClickShowPassword = () => {
        //setValues({ ...values, showPassword: !values.showPassword });
        setShowHide(!showPassword);
      };
    
      const handleMouseDownPassword = (event) => {
        event.preventDefault();
      };

      const [age, setAge] = React.useState('');

      const handleClose = () => {
        handleChange_almacenes(false);
        //setTipo(0);
      };
  // const handleChange = (event) => {
  //   setAge(event.target.value);
  // };
      
      return (
       <div>
           
           <Container  component="main" maxWidth="lg">
          
          
          <Paper className={classes.paperInside}  >
            <div  >
                                        <Grid container justify="center" alignItems="center" >
                                        <Typography component="h5" variant="h6"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                                              Detalles del Almacen {almacen_selected.id_store}
                                            </Typography>
                                            <TableContainer component={Paper} className={classes.table}>
                                              <Table className={classes.table} size="small" aria-label="a dense table">
                                                {/* <TableHead>
                                                  <TableRow>
                                                    <TableCell>Dessert (100g serving)</TableCell>
                                                    <TableCell align="right">Calories</TableCell>
                                                  </TableRow>
                                                </TableHead> */}
                                                <TableBody>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Codigo
                                                      </TableCell>
                                                      <TableCell align="right">{almacen_selected.erp_code}</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Descripcion
                                                      </TableCell>
                                                      <TableCell align="right">{almacen_selected.description}</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Fecha Creacion
                                                      </TableCell>
                                                      <TableCell align="right">{almacen_selected.creation_date}</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Direccion
                                                      </TableCell>
                                                      <TableCell align="right">{almacen_selected.location}</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Tipo Almacen
                                                      </TableCell>
                                                      <TableCell align="right">{almacen_selected.store_kind}</TableCell>
                                                    </TableRow>
                                                  
                                                </TableBody>
                                              </Table>
                                            </TableContainer>
                                            <div className={classes.buttons}>
                                                    
                                                     
                                                    
                                                    <Button
                                                      variant="contained"
                                                      type="button"
                                                      onClick={handleClose}
                                                      style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff', width: '100%' }}
                                                      className={classes.button}
                                                    >
                                                      Aceptar
                                                    </Button>
                                                  </div>
                                        </Grid>
                                        
                                       
 
            </div>   
            </Paper>  
                    
          
      </Container>
           
       </div>
  );
}


export default connect(mapStateToProps, mapDispatchToProps)(MDetalles)