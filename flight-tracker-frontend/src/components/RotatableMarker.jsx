import { Marker, Popup} from "react-leaflet";
import { useEffect, useRef } from "react";
import L from "leaflet";
import planeIconImg from "../assets/plane-icon2.png";

function RotatableMarker({ id,location, rotation, departure, arrival, timestamp}) {
    
    const divicon = L.divIcon({
    html: `<img src="${planeIconImg}" style="transform: rotate(${rotation}deg); width:${32}px; height:${32}px;" />`,
    className: "",
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
    const markerRef = useRef(null);
  
  return (
    <Marker
      position={location}
      icon={divicon}
      ref={(ref) => (markerRef.current = ref)}
    >
      <Popup>
        <div style={{ fontSize: "14px" }}>
          <b>Flight ID:</b> {id} <br />
          <b>Departure:</b> {departure} <br />
          <b>Arrival:</b> {arrival} <br />
          <b>Departure Time:</b> {(() => {
            const d = new Date(timestamp);
            const pad = (n) => String(n).padStart(2,'0');
            return `${pad(d.getHours())}:${pad(d.getMinutes())} - ${pad(d.getDate())}/${pad(d.getMonth()+1)} `;
          })()}
        </div>
      </Popup>
    </Marker>
  );
}

export default RotatableMarker;
