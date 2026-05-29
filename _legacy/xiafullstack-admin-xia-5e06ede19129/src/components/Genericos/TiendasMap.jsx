import React, {useEffect, useState}  from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { connect} from "react-redux"
import { mapDispatchToProps, mapStateToProps } from "./../../actions/TiendasMapAction";
import 'leaflet/dist/leaflet.css';
import {IconLocation} from "./IconLocation";

const TiendasMap = ({set_backdrop, geolocalizacion, set_geolocalizacion, tiendas_cercanas, set_tiendaSeleccionada}) => {

  const [state, setState] = useState({
    longitude: 0,
    latitude: 0 
  })  
  
  //const position = [14.9047018, -92.2670749]
  // const tiendas = [
  //      {
  //         "nombre":"titulo",
  //         "coordenadas":[
  //             14.877835,
  //             -92.287481
  //         ]
  //      },
  //      {
  //         "nombre":"titulo",
  //         "coordenadas":[
  //           14.9773395,
  //           -92.2717585
  //         ]
  //      },
  //      {
  //         "nombre":"titulo",
  //         "coordenadas":[
  //           14.8197688,
  //           -92.3677695
  //         ]
  //      }
  //   ];


    useEffect(() =>{
      navigator.geolocation.getCurrentPosition(
        function (position){
          console.log(position)
          set_backdrop(true);
          setState({
            longitude: position.coords.longitude,
            latitude: position.coords.latitude
          })
          set_geolocalizacion(position);
         }, function (error){
        console.log(error)
      },
      {
        enableHighAccuracy: true
      });
    }, []);

   
    return (
      <div>
          
          {
            state.latitude && state.longitude ?
            <MapContainer center={[state.latitude, state.longitude]} zoom={13} >
            <TileLayer
                attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {tiendas_cercanas.map((tienda,i)=> (
                <Marker position={[tienda.latitud, tienda.longitud]} icon={IconLocation} eventHandlers={{
                  click: (e) => {
                    //console.log('marker clicked', tienda)
                    set_tiendaSeleccionada(tienda);
                  },
                }} >
                <Popup>
                  Tienda: {tienda.tiendadesc}<br /> Seleccionada.
                </Popup> 
              </Marker> 

              ))}
              
          </MapContainer> : <div></div>
          }
          

       
      </div>
    );
}

export default connect(mapStateToProps, mapDispatchToProps)(TiendasMap);