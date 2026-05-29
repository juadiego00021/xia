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
import TableFooter from '@material-ui/core/TableFooter';
import TableHead from '@material-ui/core/TableHead';
import TablePagination from '@material-ui/core/TablePagination';
import React, {useEffect} from "react";
import {  useTheme } from '@material-ui/core/styles';
import { connect } from "react-redux";
import Tooltip from '@material-ui/core/Tooltip';
import IconButton from '@material-ui/core/IconButton';
import DeleteIcon from '@material-ui/icons/Delete';
import EditIcon from '@material-ui/icons/Edit';
import FirstPageIcon from '@material-ui/icons/FirstPage';
import GridOnIcon from '@material-ui/icons/GridOn';
import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';
import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';
import LastPageIcon from '@material-ui/icons/LastPage';
import PropTypes from 'prop-types';
import { mapDispatchToProps, mapStateToProps } from "../../../actions/Configuracion/usuarios/ModalUsuariosAction";




 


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


const useStyles1 = makeStyles((theme) => ({
  root: {
    flexShrink: 0,
    marginLeft: theme.spacing(2.5),
  },
}));

//export default function AuthContent(props){
  const MDetalles =({ handleChange_productos,backdrop, producto_selected, _get_alm_usr, usuario_selected, usuario_almacenes, _delete_item_user_alm }) => {
    
      const classes = useStyles();
      const [showPassword, setShowHide] = React.useState(false);
      
      const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(5);

    const emptyRows = rowsPerPage - Math.min(rowsPerPage, usuario_almacenes.length - page * rowsPerPage);




    const handleChangePage = (event, newPage) => {
      setPage(newPage);
    };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

      useEffect(() => {
        console.log("Entra modal", usuario_selected);
        backdrop(true);
        _get_alm_usr(usuario_selected);
        //backdrop(false);
      },  []);
      
      const handleClickShowPassword = () => {
        //setValues({ ...values, showPassword: !values.showPassword });
        setShowHide(!showPassword);
      };
    
      const handleMouseDownPassword = (event) => {
        event.preventDefault();
      };

      const [age, setAge] = React.useState('');

      const handleClose = () => {
        handleChange_productos(false);
        //setTipo(0);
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
                                              Detalles del Usuario {usuario_selected.id} - {usuario_selected.sUsuario}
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
                                                {/* <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        ID
                                                      </TableCell>
                                                      <TableCell align="right">{producto_selected.id}</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Codigo
                                                      </TableCell>
                                                      <TableCell align="right">{producto_selected.producCodigo}</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Desc Corta
                                                      </TableCell>
                                                      <TableCell align="right">{producto_selected.producDesccorta}</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Descripcion
                                                      </TableCell>
                                                      <TableCell align="right">{producto_selected.producDescripcion}</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Fabricante
                                                      </TableCell>
                                                      <TableCell align="right">{producto_selected.idFabricante}</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Marca
                                                      </TableCell>
                                                      <TableCell align="right">{producto_selected.idMarca}</TableCell>
                                                    </TableRow>

                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Presentacion
                                                      </TableCell>
                                                      <TableCell align="right">{producto_selected.idPresentacion}</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Segmento
                                                      </TableCell>
                                                      <TableCell align="right">{producto_selected.idSegmento}</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Unidad Medida
                                                      </TableCell>
                                                      <TableCell align="right">{producto_selected.idUnidadMedida}</TableCell>
                                                    </TableRow>

                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Usuario creacion
                                                      </TableCell>
                                                      <TableCell align="right">{producto_selected.sUsuario}</TableCell>
                                                    </TableRow>
                                                    <TableRow>
                                                      <TableCell component="th" scope="row">
                                                        Fecha Creacion
                                                      </TableCell>
                                                      <TableCell align="right">{producto_selected.sFecha}</TableCell>
                                                    </TableRow>
                                                   */}
                                                </TableBody>
                                              </Table>
                                            </TableContainer>
                                            <Grid item xs={12} className={classes.container_table}>
                                                <Paper className={classes.paper}>
                                                {/* <Typography component="h2" variant="h6" " gutterBottom>
                                                  Almacenes
                                                </Typography> */}
                                                <Table size="small">
                                                  <TableHead>
                                                    <TableRow>
                                                    
                                                      <TableCell>Id Alm</TableCell>
                                                      <TableCell>Nombre almacen</TableCell>
                                                      <TableCell>Tipo Almacen</TableCell>
                                                      <TableCell>Grupo</TableCell>
                                                      {/* <TableCell>Descripcion corta</TableCell> */}
                                                      {/* <TableCell>Fabricante</TableCell>
                                                      <TableCell>Marca</TableCell>
                                                      <TableCell>Presentacion</TableCell>
                                                      <TableCell>Segmento</TableCell> */}
                                                      {/* <TableCell>Unidad</TableCell> */}
                                                      
                                                      
                                                      <TableCell>Eliminar</TableCell>
                                                    </TableRow>
                                                  </TableHead>
                                                  <TableBody>
                                                    {/* {productos.map((row) => (
                                                      <TableRow key={row.id}>
                                                        <TableCell>{row.id}</TableCell>
                                                        <TableCell>{row.producCodigo}</TableCell>
                                                        <TableCell>{row.producDescripcion}</TableCell>
                                                        <TableCell>{row.producDesccorta}</TableCell> */}
                                                        {/* <TableCell><Chip label={row.estatus}  style={{ backgroundColor: '#5cb85c', color:'#fff',fontSize: 11 }}/></TableCell> */}
                                                        {/* <TableCell>{row.LuFabricanteVO.profteDescripcion}</TableCell>
                                                        <TableCell>{row.LuMarcaVO.promarDescripcion}</TableCell>
                                                        <TableCell>{row.LuPresentacionVO.propreDescripcion}</TableCell>
                                                        <TableCell>{row.LuSegmentoVO.prosegDescripcion}</TableCell> */}
                                                        {/* <TableCell>{row.LuUnidadVO.proundDescripcion}</TableCell> */}
                                                        {/* <TableCell >
                                                          <Tooltip title="Ver Detalles" arrow>
                                                            <IconButton style={{ color: '#f0ad4e', fontSize: 15 }} onClick={()=> handleOpenVer(2, row)}><VisibilityIcon /></IconButton>
                                                          </Tooltip>
                                                        </TableCell>
                                                        <TableCell >
                                                          <Tooltip title="Editar" arrow>
                                                            <IconButton style={{ color: '#46b8da', fontSize: 15 }} onClick={()=> handleOpenEditar(3, row)}><EditIcon /></IconButton> 
                                                          </Tooltip>
                                                        </TableCell>
                                                        <TableCell >
                                                            <Tooltip title="Eliminar" arrow>
                                                              <IconButton style={{ color: '#d9534f',fontSize: 15 }} onClick={()=> handleOpenDelete(4, row)}><DeleteIcon /></IconButton>
                                                            </Tooltip>
                                                          </TableCell>
                                                    </TableRow>
                                                    ))} */}
                                                    {(rowsPerPage > 0
                                                          ? usuario_almacenes.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                                          : usuario_almacenes
                                                        ).map((row) => (
                                                        <TableRow key={row.id}>
                                                        <TableCell>{row.idAlmacen}</TableCell>
                                                        <TableCell>{row.descriptionAlm}</TableCell>
                                                        <TableCell>{row.typeAlm}</TableCell>
                                                        <TableCell>{row.group}</TableCell>
                                                        {/* <TableCell>{row.producDesccorta}</TableCell> */}
                                                        {/* <TableCell><Chip label={row.estatus}  style={{ backgroundColor: '#5cb85c', color:'#fff',fontSize: 11 }}/></TableCell> */}
                                                        {/* <TableCell>{row.LuFabricanteVO.profteDescripcion}</TableCell>
                                                        <TableCell>{row.LuMarcaVO.promarDescripcion}</TableCell>
                                                        <TableCell>{row.LuPresentacionVO.propreDescripcion}</TableCell>
                                                        <TableCell>{row.LuSegmentoVO.prosegDescripcion}</TableCell> */}
                                                        {/* <TableCell>{row.LuUnidadVO.proundDescripcion}</TableCell> */}
                                                        
                                                        
                                                        {/* <TableCell >
                                                          <Tooltip title="Ver Detalles" arrow>
                                                            <IconButton style={{ color: '#f0ad4e', fontSize: 15 }} 
                                                            onClick={()=> handleOpenVer(2, row)}
                                                            ><VisibilityIcon /></IconButton>
                                                          </Tooltip>
                                                        </TableCell>
                                                        <TableCell >
                                                          <Tooltip title="Asignar Almacen" arrow>
                                                            <IconButton style={{ color: '#5cb85c', fontSize: 15 }} 
                                                            onClick={()=> handleOpenVer(5, row)}
                                                            ><HomeWorkIcon /></IconButton>
                                                          </Tooltip>
                                                        </TableCell>
                                                        <TableCell >
                                                          <Tooltip title="Editar" arrow>
                                                            <IconButton style={{ color: '#46b8da', fontSize: 15 }} 
                                                            //onClick={()=> handleOpenEditar(3, row)}
                                                              ><EditIcon /></IconButton> 
                                                          </Tooltip>
                                                        </TableCell>*/}
                                                        <TableCell >
                                                            <Tooltip title="Eliminar" arrow>
                                                              <IconButton style={{ color: '#d9534f',fontSize: 15 }} 
                                                              onClick={()=> _delete_item_user_alm(row, usuario_selected)}
                                                              ><DeleteIcon /></IconButton>
                                                            </Tooltip>
                                                          </TableCell>
                                                    </TableRow>
                                                          
                                                        ))}

                                                        {emptyRows > 0 && (
                                                          <TableRow style={{ height: 53 * emptyRows }}>
                                                            <TableCell colSpan={6} />
                                                          </TableRow>
                                                        )}
                                                        {/* <TableRow key={row.name}>
                                                            <TableCell component="th" scope="row">
                                                              {row.name}
                                                            </TableCell>
                                                            <TableCell style={{ width: 160 }} align="right">
                                                              {row.calories}
                                                            </TableCell>
                                                            <TableCell style={{ width: 160 }} align="right">
                                                              {row.fat}
                                                            </TableCell>
                                                          </TableRow> */}
                                                  </TableBody>
                                                  <TableFooter>
                                                  <TableRow>
                                                    <TablePagination
                                                      rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
                                                      colSpan={11}
                                                      count={usuario_almacenes.length}
                                                      rowsPerPage={rowsPerPage}
                                                      page={page}
                                                      SelectProps={{
                                                        inputProps: { 'aria-label': 'rows per page' },
                                                        native: true,
                                                      }}
                                                      onChangePage={handleChangePage}
                                                      onChangeRowsPerPage={handleChangeRowsPerPage}
                                                      ActionsComponent={TablePaginationActions}
                                                    />
                                                  </TableRow>
                                                </TableFooter>
                                                </Table>
                                                <div className={classes.seeMore}>
                                                  {/* <Link color="primary" href="#" >
                                                    See more orders
                                                  </Link> */}
                                                </div>
                                                </Paper>
                                              </Grid>
                                            <div className={classes.buttons}>
                                                    
                                                      {/* <Button  variant="outlined" className={classes.button} 
                                                      type="button"
                                                      onClick={handleClose}
                                                      style={{ textTransform: "none", backgroundColor: '#d9534f' ,color: '#fff', width: '100%' }} 
                                                      >
                                                        Cancelar
                                                      </Button> */}
                                                    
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

function TablePaginationActions(props) {
  const classes = useStyles1();
  const theme = useTheme();
  const { count, page, rowsPerPage, onChangePage } = props;

  const handleFirstPageButtonClick = (event) => {
    onChangePage(event, 0);
  };

  const handleBackButtonClick = (event) => {
    onChangePage(event, page - 1);
  };

  const handleNextButtonClick = (event) => {
    onChangePage(event, page + 1);
  };

  const handleLastPageButtonClick = (event) => {
    onChangePage(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };

  return (
    <div className={classes.root}>
      <IconButton
        onClick={handleFirstPageButtonClick}
        disabled={page === 0}
        aria-label="first page"
      >
        {theme.direction === 'rtl' ? <LastPageIcon /> : <FirstPageIcon />}
      </IconButton>
      <IconButton onClick={handleBackButtonClick} disabled={page === 0} aria-label="previous page">
        {theme.direction === 'rtl' ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
      </IconButton>
      <IconButton
        onClick={handleNextButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="next page"
      >
        {theme.direction === 'rtl' ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="last page"
      >
        {theme.direction === 'rtl' ? <FirstPageIcon /> : <LastPageIcon />}
      </IconButton>
    </div>
  );
}

TablePaginationActions.propTypes = {
  count: PropTypes.number.isRequired,
  onChangePage: PropTypes.func.isRequired,
  page: PropTypes.number.isRequired,
  rowsPerPage: PropTypes.number.isRequired,
}