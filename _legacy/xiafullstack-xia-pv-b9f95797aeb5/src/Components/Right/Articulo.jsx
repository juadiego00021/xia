import React from 'react';

import { makeStyles } from '@material-ui/core/styles';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import Card from '@material-ui/core/Card';
import CardActions from '@material-ui/core/CardActions';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import CardHeader from '@material-ui/core/CardHeader';
import IconButton from '@material-ui/core/IconButton';

import FavoriteIcon from '@material-ui/icons/Favorite';
import ShareIcon from '@material-ui/icons/Share';
import AddShoppingCartIcon from '@material-ui/icons/AddShoppingCart';

import Link from '@material-ui/core/Link';

import { connect } from "react-redux"
//import { DUMMY_IMAGES } from "../../data";

import {REMOVE_CART, GET_TOTAL_AMOUNT, ADD_ITEMS, MINUS_ITEMS} from '../../actions/ActionMain';


const useStyles = makeStyles((theme) => ({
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

const  Articulo = ({ props,carrito,removeCart  }) => {
//export default function Articulo(props) {
  const classes = useStyles();
  

  return (
   
    
      <Grid item  xs={6} sm={4} md={3} className="cardproduct"> 
        <Card className={classes.card} >

         
          <CardMedia
             component="img"
             alt="Image title"
            className={classes.cardMedia}
            image={props.item.url}
            align="center"
            title="14 Disponibles"
            justify="center" 
          />
          <CardContent className={classes.cardContent}>
            <Typography gutterBottom variant="subtitle" component="subtitle" color="primary" className={classes.cardContentTitle}>
              
              <Link  href="#" style={{ textDecoration: 'none'}} className={classes.link}>{props.item.title}</Link>
            </Typography>
            {/* <Typography variant="body2" color="textSecondary" component="p">
            {props.item.description}
              </Typography> */}
          </CardContent>
          <CardActions className={classes.cardactions}>
            <Typography gutterBottom variant="subtitle" component="subtitle" color="primary" className={classes.cardContentTitle}>
              
              <Link  href="#" style={{ textDecoration: 'none'}} className={classes.link}>{props.item.title}</Link>
            </Typography>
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
    
  );
}


const  mapStateToProps = ({MainReducer}) => {
  //carrito: state.carrito,
  const { carrito } = MainReducer;
  return { carrito };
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
export default connect(mapStateToProps,mapDispatchToProps)(Articulo)