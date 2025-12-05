import { MapContainer, TileLayer, Marker, Popup,Polyline } from 'react-leaflet'
import mapProviders from './map-providers'
import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import airportimg from "../assets/airport.png";
import RotatableMarker from "./RotatableMarker";

import 'leaflet/dist/leaflet.css'
import '../css/map.css'

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const airportIcon = L.icon({
  iconUrl: airportimg,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

function getBearing(start, end) {

  const [lat1, lon1] = start.map((x) => (x * Math.PI) / 180);
  const [lat2, lon2] = end.map((x) => (x * Math.PI) / 180);
  const y = Math.sin(lon2 - lon1) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(lon2 - lon1);

  const angle = Math.atan2(y, x);
  
  return (((angle * 180) / Math.PI + 360) % 360);
}

function FlightMap({flightData = []}){
    
    return (
        <>
        <MapContainer center={[41.009633, 28.975834]} zoom={9} scrollWheelZoom={true} className="leaflet-container" > 
            <TileLayer
                attribution={mapProviders.attribution}
                url={mapProviders.url}
            />
            {flightData.map((flight) => {
              
        const { id, location, departureLocation, arrivalLocation, departureTime,arrivalAirport,departureAirport } = flight;
        if (!location || !departureLocation || !arrivalLocation) return null;
        const heading = getBearing(location, arrivalLocation);
        
        return (
          
          <div key={id}>
            {/* START → CURRENT */}
            <Polyline
              positions={[departureLocation, location]}
              color="blue"
              weight={3}>
                
                  <Popup>
                <div style={{ fontSize: "14px" }}>
                  <b>Flight ID:</b> {id} <br />
                  <b>Departure:</b> {departureAirport} <br />
                  <b>Arrival:</b> {arrivalAirport} <br />
                  <b>Departure Time:</b> {(() => {
                    const d = new Date(departureTime);
                    const pad = (n) => String(n).padStart(2,'0');
                    return `${pad(d.getHours())}:${pad(d.getMinutes())} - ${pad(d.getDate())}/${pad(d.getMonth()+1)} `;
                  })()}
                </div>
              </Popup>
                
                
                </Polyline>   
            

            {/* CURRENT → END */}
            <Polyline
              positions={[location, arrivalLocation]}
              color="blue"
              weight={3}
              dashArray="8 8"
            >
              <Popup>
                <div style={{ fontSize: "14px" }}>
                  <b>Flight ID:</b> {id} <br />
                  <b>Departure:</b> {departureAirport} <br />
                  <b>Arrival:</b> {arrivalAirport} <br />
                  <b>Departure Time:</b> {(() => {
                    const d = new Date(departureTime);
                    const pad = (n) => String(n).padStart(2,'0');
                    return `${pad(d.getHours())}:${pad(d.getMinutes())} - ${pad(d.getDate())}/${pad(d.getMonth()+1)} `;
                  })()}
                </div>
              </Popup>

            </Polyline>

            {/* MARKERS */}
            <Marker position={departureLocation} icon={airportIcon} >
              <Popup>
                {flight.departureAirport}
              </Popup>
            </Marker>

             <RotatableMarker
              id={id}
              location={location}
              rotation={heading}
              arrival={arrivalAirport}
              departure={departureAirport}
              timestamp={departureTime}
            />

            <Marker position={arrivalLocation} icon={airportIcon} >
              <Popup>
              {flight.arrivalAirport}
              </Popup>
            </Marker>
          </div>
        );
      })}
        </MapContainer>
        </>
    )
}





export default FlightMap