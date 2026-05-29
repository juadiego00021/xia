import Box from '@material-ui/core/Box';
import Container from '@material-ui/core/Container';
import MuiDialogActions from '@material-ui/core/DialogActions';
import MuiDialogContent from '@material-ui/core/DialogContent';
import MuiDialogTitle from '@material-ui/core/DialogTitle';
import Grid from '@material-ui/core/Grid';
import IconButton from '@material-ui/core/IconButton';
import Paper from '@material-ui/core/Paper';
import { fade, makeStyles, withStyles } from '@material-ui/core/styles';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import TextField from '@material-ui/core/TextField';
import Tooltip from '@material-ui/core/Tooltip';
import Typography from '@material-ui/core/Typography';
import CloseIcon from '@material-ui/icons/Close';
import GridOnIcon from '@material-ui/icons/GridOn';
import PictureAsPdfIcon from '@material-ui/icons/PictureAsPdf';
import PrintIcon from '@material-ui/icons/Print';
import clsx from 'clsx';
import PropTypes from 'prop-types';
import React, { useRef } from 'react';
import { connect } from "react-redux";
import { useHistory } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import { mapDispatchToProps, mapStateToProps } from "../../../actions/Almacenes/Salidas/SalidasAction";
import ImpStock from './ImpStock';

import VisibilityIcon from '@material-ui/icons/Visibility';


import Style from "../Style"
const useStyles = makeStyles(Style);

const movimientos_almacen = [
  {
    id: '1',
    folio: 'MOV1',
    codigo: 'MOV1',
    tipo_movimiento: 'CARGA',
    almacen_origen: 'ALM1',
    almacen_destino: 'ALM2',
    fecha_movimiento: '03-09-2021'
  },
  {
    id: '2',
    folio: 'MOV2',
    codigo: 'MOV2',
    tipo_movimiento: 'DESCARGA',
    almacen_origen: 'ALM1',
    almacen_destino: 'ALM2',
    fecha_movimiento: '03-09-2021'
  },
  {
    id: '3',
    folio: 'MOV3',
    codigo: 'MOV3',
    tipo_movimiento: 'CARGA',
    almacen_origen: 'ALM1',
    almacen_destino: 'ALM2',
    fecha_movimiento: '03-09-2021'
  },
  {
    id: '4',
    folio: 'MOV4',
    codigo: 'MOV4',
    tipo_movimiento: 'CARGA',
    almacen_origen: 'ALM1',
    almacen_destino: 'ALM2',
    fecha_movimiento: '03-09-2021'
  },

];






const useStyles = makeStyles((theme) => ({
  
  seeMore: {
    marginTop: theme.spacing(3),
    marginBottom: theme.spacing(3),
  },
  container: {

    paddingBottom: theme.spacing(4),
  },
  container_table: {
    //paddingTop: theme.spacing(4),
    paddingBottom: theme.spacing(4),
  },

  paper: {
    padding: theme.spacing(2),
    //display: 'flex',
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






TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.any.isRequired,
  value: PropTypes.any.isRequired,
};

function a11yProps(index) {
  return {
    id: `scrollable-force-tab-${index}`,
    'aria-controls': `scrollable-force-tabpanel-${index}`,
  };
}

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`scrollable-force-tabpanel-${index}`}
      aria-labelledby={`scrollable-force-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box p={3}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

const DialogTitle = withStyles(styles2)((props) => {
  const { children, classes, onClose, ...other } = props;
  return (
    <MuiDialogTitle disableTypography className={classes.root} {...other}>
      <Typography variant="h6">{children}</Typography>
      {onClose ? (
        <IconButton aria-label="close" className={classes.closeButton} onClick={onClose}>
          <CloseIcon />
        </IconButton>
      ) : null}
    </MuiDialogTitle>
  );
});

const DialogContent = withStyles((theme) => ({
  root: {
    padding: theme.spacing(2),
  },
}))(MuiDialogContent);

const DialogActions = withStyles((theme) => ({
  root: {
    margin: 0,
    padding: theme.spacing(1),
  },
}))(MuiDialogActions);

const _Movimientos = ({ isOpenMSalidas, handleChange_salidas, salidas, set_salidas, getPDF, getExcel, _busqueda, salidas_busqueda }) => {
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
  const classes = useStyles();
  return (
    <div>

      <main className={classes.content}>
        <div className={classes.appBarSpacer} />
        <Container maxWidth="lg" className={classes.container}>
          <Grid container spacing={3} justify="center" alignItems="center">

            <Typography component="h5" variant="h6" color="primary" style={{ marginTop: '25px', marginBottom: '5px' }}>
                Movimientos
            </Typography>
            <Grid item xs={12} md={12} lg={12}  alignItems="right">
              <Paper className={fixedHeightPaper2} alignItems="right">
            
            <div className={classes.icons_group} alignItems="right">
             
                <Tooltip title="Exportar a Excel" arrow>
                <IconButton aria-label="delete" style={{ color:'#5cb85c',fontSize: 11 }} 
                // onClick={getExcel}
                >
                  <GridOnIcon />
                </IconButton>
                </Tooltip>
                <Tooltip title="Exportar a PDF" arrow>
                <IconButton style={{ color: '#d9534f',fontSize: 15 }} 
                // onClick={getPDF}
                >
                  <PictureAsPdfIcon />
                </IconButton>
                </Tooltip>
                 <Tooltip title="Imprimir" arrow>
                <IconButton style={{ color: '#46b8da', fontSize: 15 }}  onClick={handlePrint}>
                  <PrintIcon />
                </IconButton>
                </Tooltip> 
                
               
                
              </div>
</Paper>
</Grid>
            {/* Recent Deposits */}

            <Grid item xs={12} className={classes.container_table}>
              <Paper className={classes.paper}>
               
                <Table size="small">
                  <TableHead className={classes.tableS}>
                    <TableRow>

                      <TableCell>Id</TableCell>
                      <TableCell>Codigo</TableCell>
                      <TableCell>Tipo Movimiento</TableCell>
                      <TableCell>Almacen Origen</TableCell>
                      <TableCell>Almacen Destino</TableCell>
                      <TableCell>Fecha Movimiento</TableCell>
                      <TableCell>Detalles</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                 
                    {movimientos_almacen.map((row) => (
                      <TableRow key={row.id}>
                        <TableCell>{row.id}</TableCell>
                        <TableCell>{row.codigo}</TableCell>
                        <TableCell>{row.tipo_movimiento}</TableCell>
                       <TableCell >{row.almacen_origen}</TableCell>
                       <TableCell>{row.almacen_destino}</TableCell>
                       <TableCell >{row.fecha_movimiento}</TableCell>
                       <TableCell >
                        <Tooltip title="Ver Detalles" arrow>
                          <IconButton style={{ color: '#f0ad4e', fontSize: 15 }} ><VisibilityIcon /></IconButton>
                         </Tooltip>
                      </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                
              </Paper>
            </Grid>
          </Grid>
        
          <div style={{ display: "none" }}>
          </div>

          <div style={{ display: "none" }}><ImpStock ref={componentRef} title={"Stock"} salidas_busqueda={salidas_busqueda} classes={classes} /></div>
        </Container>
        </main>
    </div>
  );

}

export default connect(mapStateToProps, mapDispatchToProps)(_Movimientos)