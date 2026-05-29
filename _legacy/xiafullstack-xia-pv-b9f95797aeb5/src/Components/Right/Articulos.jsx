import React from 'react';

import { makeStyles } from '@material-ui/core/styles';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import Articulo from './Articulo';
import Container from '@material-ui/core/Container';
import Card from '@material-ui/core/Card';
import CardActions from '@material-ui/core/CardActions';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import Link from '@material-ui/core/Link';

//import { items } from "../../data";
import { connect } from "react-redux"
import { DUMMY_IMAGES,BASEURL_IMGS } from "../../data";

import {REMOVE_CART, GET_TOTAL_AMOUNT, ADD_ITEMS, MINUS_ITEMS, ADD_CART, GET_ITEMS} from '../../actions/ActionMain';


const useStyles = makeStyles((theme) => ({
    articulos: {
        background: "#fff",
        marginLeft: 4,
      },
      cardGrid: {
        paddingTop: theme.spacing(1),
        paddingBottom: theme.spacing(2),
      },
      productsGrid:{
          paddingTop: theme.spacing(2),
          paddingBottom: theme.spacing(1),
      },
      right: {
        backgroundColor: '#f2edf3',
      },
      cardGrid: {
        paddingTop: theme.spacing(1),
        paddingBottom: theme.spacing(1),
      },
      productsGrid:{
          paddingTop: theme.spacing(1),
          paddingBottom: theme.spacing(4),
      },
      card: {
        height: '70%',
        display: 'flex',
        flexDirection: 'column',
      },
      cardMedia: {
        paddingTop: '5%', 
        width: '50%',
        paddingLeft: '12%',
        marginLeft: theme.spacing(4),
      },
      cardContent: {
        flexGrow: 1,
      },
      btnCard:{
          color: theme.palette.primary.contrastText,
          '&:hover': {
              // color: fade(theme.palette.primary.contrastText, 0.25),#BDA569
              color:theme.palette.primary.main,
            },
      },
      cardContentTitle:{
          color: theme.palette.primary,
      },
      link:{
        color: theme.palette.primary,
        '&:hover': {
            // color: fade(theme.palette.primary.contrastText, 0.25),#BDA569
            color:theme.palette.primary.main,
          },
        //   '&:focus, &:visited, &:link, &:active': {
        //     color:theme.palette.primary.contrastText,
        // }
      },
      cardactions:{
        paddingBottom: theme.spacing(4),
      }
  }));





//export default function Articulos(props) {
const  Articulos = ({ carrito,removeCart,add_cart,articulos  }) => {
  const classes = useStyles();
  

  return (
   
    <Grid item xs={12} md={12} className={classes.articulos}>
       <Container className={classes.cardGrid} maxWidth="lg">
        <Grid container spacing={1} className={classes.productsGrid}>
        {
                      articulos.map( (item, i) => 
                    //   <Articulo key={i} item={item}/>
                            <Grid item  xs={6} sm={4} md={3} className="cardproduct" onClick = {() => add_cart(item)} key={i}> 
                                <Card className={classes.card} >
                                  <CardMedia
                                    component="img"
                                    alt="Image title"
                                    className={classes.cardMedia}
                                    // image={item.url}
                                    image={BASEURL_IMGS+"/product1.jpg"}
                                    align="center"
                                    title="14 Disponibles"
                                    justify="center" 
                                />
                                <CardContent className={classes.cardContent}>
                                    <Typography gutterBottom variant="body" component="body" color="primary" className={classes.cardContentTitle}>
                                    
                                    <Link  href="#" style={{ textDecoration: 'none'}} className={classes.link}>{item.producDescripcion}</Link>
                                    </Typography>
                                    {/* <Typography variant="body2" color="textSecondary" component="p">
                                    {props.item.description}
                                    </Typography> */}
                                </CardContent>
                                <CardActions className={classes.cardactions}>
                                    {/* <Typography gutterBottom variant="subtitle" component="subtitle" color="primary" className={classes.cardContentTitle}>
                                    
                                    <Link  href="#" style={{ textDecoration: 'none'}} className={classes.link}>{item.producDesccorta}</Link>
                                    </Typography> */}
                                    {/* <IconButton aria-label="add to favorites" className={classes.btnCard}>
                                        <FavoriteIcon />
                                    </IconButton>
                                    <IconButton aria-label="cart" className={classes.btnCard}>
                                        <AddShoppingCartIcon />
                                    </IconButton>
                                    <div className={classes.grow} />
                                    <IconButton aria-label="share" className={classes.btnCard}>
                                        <ShareIcon />
                                    </IconButton> */}
                                </CardActions>
                                </Card>
                            </Grid>
                    //   <Item key={i} item={item} /> 
                      )
        }
         
        </Grid>
      </Container>
      
    </Grid>
  );
}

const  mapStateToProps = ({MainReducer}) => {
    //carrito: state.carrito,
    const { carrito,articulos } = MainReducer;
    return { carrito,articulos };
  }
  
  const mapDispatchToProps = dispatch => {
    return { 
      removeCart:(item)=> dispatch({ 
      type: REMOVE_CART,
      item: item
    }),
    add_items_Cart:(item)=> dispatch({ 
      type: ADD_ITEMS,
      item: item.id
    }),
    remove_items_Cart:(item)=> dispatch({ 
      type: MINUS_ITEMS,
      item: item.id
    }),
    add_cart:(item)=> dispatch({ 
        type: ADD_CART,
         item
      }),
      
      get_items:()=> dispatch({ 
        type: GET_ITEMS
      }),
    // get_total_amount:()=> dispatch({ 
    //   type: GET_TOTAL_AMOUNT
    // })
   
    
  }
  };
  // const mapStateToProps = state =>({
  //   carrito: state.carrito,
    
  // })
  
  // const mapDispatchToProps = dispatch => ({
  //       eliminaCart(item){
  //         dispatch({
  //           type: "QUITAR_CART",
  //           item
  //         })
  //       }
  // })
  
  // export default connect(mapStateToProps, mapDispatchToProps)(CartItems)
  export default connect(mapStateToProps,mapDispatchToProps)(Articulos)