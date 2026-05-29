import Container from '@material-ui/core/Container';
import Grid from '@material-ui/core/Grid';
import Paper from '@material-ui/core/Paper';
import { fade, makeStyles } from '@material-ui/core/styles';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import Typography from '@material-ui/core/Typography';
import clsx from 'clsx';
import React, { useRef } from 'react';
import { connect } from "react-redux";
import { useHistory } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import { mapDispatchToProps, mapStateToProps } from "../../../actions/Almacenes/Salidas/SalidasAction";
import ImpSalidas from './ImpStock';





const useStyles = makeStyles((theme) => ({
  seeMore: {
    marginTop: theme.spacing(3),
    marginBottom: theme.spacing(3),
  },
  container: {
    paddingTop: theme.spacing(4),
    paddingBottom: theme.spacing(4),
  },
  container_table: {
    //paddingTop: theme.spacing(4),
    paddingBottom: theme.spacing(4),
  },

  paper: {
    padding: theme.spacing(2),
    display: 'flex',
    overflow: 'auto',
    flexDirection: 'column',
  },
  papertop: {
    padding: theme.spacing(2),
    paddingTop: theme.spacing(4),
    display: 'flex',
    overflow: 'auto',
    flexDirection: 'column',
    alignContent: 'center',
    alignItems: 'center'
  },
  fixedHeight: {
    height: 130,
  },
  appBar: {
    top: 'auto',
    bottom: 0,
  },
  grow: {
    flexGrow: 1,
  },
  fabButton: {
    position: 'absolute',
    zIndex: 1,
    top: -30,
    left: 0,
    right: 0,
    margin: '0 auto',
  },
  icons_group: {
    '& > *': {
      margin: theme.spacing(1),
    },
  },
  search: {
    //borderBottomColor: 'red'
  },
  search_content: {
  marginTop: '10px',
  padding: '2px 4px',
  display: 'flex',
  alignItems: 'center',
  width: 400,
  border: '1px solid #ced4da',
  '&:focus': {
    boxShadow: `${fade(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
    borderColor: theme.palette.primary.main,
    },
  },
  input: {
    marginLeft: theme.spacing(1),
    flex: 1,
  },
  // input: {
  //   marginLeft: theme.spacing(1),
  //   flex: 1,
  //   backgroundColor: theme.palette.common.white,
  //   //border: '1px solid #ced4da',
  //   transition: theme.transitions.create(['border-color', 'box-shadow']),

  //   '&:focus': {
  //     boxShadow: `${fade(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
  //     borderColor: theme.palette.primary.main,
  //   },
  // },
  iconButton: {
    padding: 10,
  },
  divider: {
    height: 28,
    margin: 4,
  },
  modal: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',

  },

  menu: {
    //flexGrow: 1,
    //width: '100%',
    backgroundColor: theme.palette.background.paper,


  },
  closeButton: {
    position: 'absolute',
    right: theme.spacing(1),
    top: theme.spacing(1),
    color: theme.palette.grey[500],
  },

}));

const styles2 = (theme) => ({
  root: {
    margin: 0,
    padding: theme.spacing(2),
  },
  closeButton: {
    position: 'absolute',
    right: theme.spacing(1),
    top: theme.spacing(1),
    color: theme.palette.grey[500],
  },
});




const MDetallesStock = ({ isOpenMSalidas, handleChange_salidas, salidas, set_salidas, getPDF, getExcel, _busqueda, salidas_busqueda }) => {
  const history = useHistory();
  const classes = useStyles();
  const [tipo, setTipo] = React.useState(0);
  const [valBusqueda, setBusqueda] = React.useState("");

  const handleOpen = (_tipo) => {
    handleChange_salidas(true);
    setTipo(_tipo);
    console.log(_tipo)
  };

  const handleOpenDelete = (_tipo, values) => {
    handleChange_salidas(true);
    set_salidas(values);
    setTipo(_tipo);
  };

  const handleOpenEditar = (_tipo, values) => {
    handleChange_salidas(true);
    setTipo(_tipo);
    set_salidas(values);
  };

  const handleOpenVer = (_tipo, values) => {
    handleChange_salidas(true);
    setTipo(_tipo);
    set_salidas(values);
  };

  const handleClose = () => {
    handleChange_salidas(false);
    setTipo(0);
  };





  const updatevalue = (e) => {
    setBusqueda(e.target.value)
   
  }

  const handlebusqueda = () => {
    console.log(valBusqueda)
    _busqueda(valBusqueda, salidas);
  }
  const busqueda = (item) => {
    _busqueda(item, salidas);
  }

  const changeValue = (e) => {
    if (e.key === 'Enter') {
      _busqueda(valBusqueda, salidas);
    }
  }
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const toAlmacenes = () => {
    history.push('/almacenes');
  }
  const toEntradas = () => {
    history.push('/entradas');
  }

  const fixedHeightPaper = clsx(classes.paper, classes.fixedHeight);
  const fixedHeightPaper2 = clsx(classes.papertop, classes.fixedHeight);

  return (
    <div>
      <div className={classes.menu} >
       
      </div>
      <main className={classes.content}>
        <div className={classes.appBarSpacer} />
        <Container maxWidth="lg" className={classes.container}>
          <Grid container spacing={3}>
          <Grid container justify="center" alignItems="center">
          <Typography component="h5" alignContent= "center" variant="h6"  color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                                              Detalles del Salida 
                                            </Typography>
            </Grid>
            
            <Grid item xs={12} className={classes.container_table}>
              <Paper className={classes.paper}>
                <Table size="small">
                  <TableHead>
                    <TableRow>

                      <TableCell>Id</TableCell>
                      <TableCell>Articulo</TableCell>
                      <TableCell>Descripcion</TableCell>
                      <TableCell>Stock Minimo</TableCell>
                      <TableCell>Stock Maxixo</TableCell>
                      <TableCell>Stock Actual</TableCell>
                      
                    </TableRow>
                  </TableHead>
                  <TableBody>
        
                    {salidas_busqueda.map((row) => (
                      <TableRow key={row.id}>
                        <TableCell>{row.id}</TableCell>
                        <TableCell>{row.folio}</TableCell>
                        <TableCell>{row.fecha}</TableCell>
                       <TableCell>{row.descripcion}</TableCell>
                        <TableCell>{row.cantidad}</TableCell>
                        <TableCell>{row.almacen}</TableCell>
                      
                       
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Paper>
            </Grid>
          </Grid>
       
       
          
          <div style={{ display: "none" }}><ImpSalidas  ref={componentRef} title={"Salidas"} salidas_busqueda={salidas_busqueda} classes={classes}/></div> 

  
        </Container>


   

      </main>
    </div>
  );
}

export default connect(mapStateToProps, mapDispatchToProps)(MDetallesStock)