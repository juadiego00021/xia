import { Button, makeStyles } from "@material-ui/core";
//import { BASEURL_IMG } from "../../data";
import Container from '@material-ui/core/Container';
import Grid from "@material-ui/core/Grid";
import Paper from '@material-ui/core/Paper';
import Typography from '@material-ui/core/Typography';
import React from "react";
import { connect } from "react-redux";
import { mapDispatchToProps, mapStateToProps } from "../../../actions/Productos/fabricante/ModalFabricanteAction";




 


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
}));




//export default function AuthContent(props){
  const MDelete =({ handleChange_fabricantes, fabricante_selected, _deleteiTem }) => {
    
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
        handleChange_fabricantes(false);
        //setTipo(0);
      };

      const _borrar = () => {
        //handleChange_fabricantes(false);
        //setTipo(0);
        _deleteiTem(fabricante_selected);
      };
  // const handleChange = (event) => {
  //   setAge(event.target.value);
  // };
      
      return (
       <div>
           
           <Container  component="main" maxWidth="sm">
          
          
          <Paper className={classes.paperInside}  >
            <div  >
                                        <Grid container justify="center" alignItems="center" >
                                        <Typography component="h5" variant="h6"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                                              Borrar
                                            </Typography>
                                        </Grid>
                                        <div>
            

                                                    <Grid item xs={12}>
                                                    <Typography component="h6" variant="h6"  style={{ marginTop: '25px', marginBottom: '5px', marginLeft: '25px', marginRight:'25px' }}>
                                                        ¿Desa borrar el fabricante {fabricante_selected.id}?
                                                      </Typography>
                                                    </Grid>
                                               
                                                </div>
                                                <div className={classes.buttons}>
                                                    
                                                      <Button  variant="outlined" className={classes.button} 
                                                      type="button"
                                                      onClick={handleClose}
                                                      style={{ textTransform: "none", backgroundColor: '#d9534f' ,color: '#fff', width: '100%' }} 
                                                      >
                                                        Cancelar
                                                      </Button>
                                                    
                                                    <Button
                                                      variant="contained"
                                                      type="button"
                                                      onClick={_borrar}
                                                      style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff', width: '100%' }}
                                                      className={classes.button}
                                                    >
                                                      Aceptar
                                                    </Button>
                                                  </div>
                                                {/* <Grid container spacing={2} alignItems="center">
                                                <Grid item xs={12} sm={6} alignContent="center" alignItems="center">
                                                    <Button variant="contained"  type="button"   style={{ textTransform: "none", backgroundColor: '#d9534f' ,color: '#fff', width: '100%' }} >Cancelar</Button>    
                                                      
                                                </Grid >
                                                <Grid item xs={12} sm={6} alignContent="center" alignItems="center">
                                                    <Button variant="contained"  type="submit"    style={{ textTransform: "none", backgroundColor: '#5cb85c', color: '#fff', width: '100%' }} >Guardar</Button>  
                                                </Grid>
                                                </Grid> */}
                                                
                                      {/* <Grid container justify="center" style={{ marginTop: '20px', paddingBottom: '20px' }}>
                                      <Button variant="contained" type="submit" color="primary" size="large" style={{ textTransform: "none", color: '#fff' }} >Registrarse</Button>
                                        </Grid> */}
                                    
                         
            </div>   
            </Paper>  
                    
          
      </Container>
           
       </div>
  );
}


export default connect(mapStateToProps, mapDispatchToProps)(MDelete)