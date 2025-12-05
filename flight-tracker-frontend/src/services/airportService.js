
import { AIRPORTS as LOCAL_AIRPORTS } from "../constants/airports";

const API_URL = "https://airportsapi.com/api/countries/TR/airports"; 


export async function getAirports() {
  
  const cached = localStorage.getItem("airports_normalized");
  if (cached) {
    return JSON.parse(cached);
  }

  try {
    const response = await fetch(API_URL);
    const raw = await response.json();

    
    if (!raw?.data || raw.data.length === 0) {
      console.warn("API boş döndü → LOCAL_AIRPORTS kullanılıyor.");
      return LOCAL_AIRPORTS;
    }
    
    const normalized = raw.data
      .filter((item) => item?.attributes)
      .map((item) => ({
        name: item.attributes.name,
        code: item.attributes.iata_code || item.attributes.icao_code,
        latitude: parseFloat(item.attributes.latitude),
        longitude: parseFloat(item.attributes.longitude),
      }))
      .filter((a) => a.code && a.latitude && a.longitude); 

      normalized.sort((a, b) => a.name.localeCompare(b.name));


    localStorage.setItem("airports_normalized", JSON.stringify(normalized));

    return normalized;

  } catch (err) {
    console.error("Airport API Error:", err);
    console.warn("Hata → LOCAL_AIRPORTS kullanılıyor.");
    return LOCAL_AIRPORTS;
  }
}
