
import { useState, useEffect, useRef } from "react"
import FlightMap from "../components/FlightMap";
import Sidebar from "../components/Sidebar";
import { axiosInstance } from "../config/axios_config"

function FligtTrack() {
  const [flightData, setFlightData] = useState([]);
  const [range, setRange] = useState(10);
  const [secondsAgo, setSecondsAgo] = useState(0);
  const [liveMode, setLiveMode] = useState(true);
  const pollingRef = useRef(null);
  const toggleTimeoutRef = useRef(null);

  useEffect(() => {
    if (!liveMode) return; 
    
    if (toggleTimeoutRef.current) clearTimeout(toggleTimeoutRef.current);

      toggleTimeoutRef.current = setTimeout(() => {
      pollingRef.current = setInterval(async () => {
        try {
          const res = await axiosInstance.get("/flight/live");
          setFlightData(res.data);
        } catch (err) {
          console.error("Live data error:", err);
          setFlightData([])
        }
      }, 1000); 
    }, 300);

    return () => {
    if (pollingRef.current) {
      clearInterval(pollingRef.current);
      pollingRef.current = null;
    }
    if (toggleTimeoutRef.current) {
      clearTimeout(toggleTimeoutRef.current);
      toggleTimeoutRef.current = null;
    }
  };
}, [liveMode]);


  useEffect(() => {
    if (liveMode) return;

    let abort = false;

    const fetchHistory = async () => {
      try {
        const res = await axiosInstance.get(
          `/flight/records?range=${range}`
        );
        if (!abort) setFlightData(res.data);
      } catch (err) {
        console.error("History data error:", err);
        setFlightData([]);
      }
    };

    fetchHistory();

    return () => {
      abort = true;
    };
  }, [range, liveMode]);


  const processedData = flightData.map((flight) => {
    if (liveMode) return flight;

    if (!flight.history || flight.history.length === 0) {
    return flight;
  }

    const targetTimestamp = Date.now() - secondsAgo * 1000;
    const best = flight.history.find(
      (item) => new Date(item.time).getTime() <= targetTimestamp
    ) || flight.history[flight.history.length-1];
    
    return {
    ...flight,
    location: best.location,
    timestamp: best.time
  };
  });



    return (
    <div className="map-page">
      <div className="map-wrapper">
        <FlightMap flightData={processedData}/>
      </div>
      <Sidebar
        liveMode={liveMode}
        setLiveMode={setLiveMode}
        onTimeChange={(value) => setSecondsAgo(value)}
        onRangeChange={(r) => setRange(r)}
      />
    </div>
  );
}

export default FligtTrack