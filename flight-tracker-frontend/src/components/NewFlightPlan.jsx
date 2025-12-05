import { useState, useEffect } from "react";
import {
    Box,
    Typography,
    FormControl,
    Select,
    MenuItem,
    InputLabel,
    TextField,
    Button,
    Accordion,
    AccordionSummary,
    AccordionDetails
} from "@mui/material"

import { axiosInstance } from "../config/axios_config";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { getAirports } from "../services/airportService";



function NewFlightPlan(){
    const [startAirport,setStartAirport] = useState("")
    const[endAirport, setEndAirport] = useState("")
    const[flightTime,setFlightTime] = useState("")
    const [airports, setAirports] = useState([])

    useEffect(() => {
      async function load() {
        const data = await getAirports();
        setAirports(data);
      }
      load();
    }, []);


    const handleAddFlight = async () => {

    if (!startAirport || !endAirport || !flightTime){
        alert("Lütfen tüm alanları doldurun!")
        return
    }

    const start = airports.find(a => a.code === startAirport);
    const end = airports.find(a => a.code === endAirport);

     const flightInfo = {
      departureAirport: start.code,
      arrivalAirport: end.code,
      departureTime: flightTime,
      departureLocation: [start.latitude, start.longitude],
      arrivalLocation: [end.latitude, end.longitude],
  };

    console.log("Gönderilen uçuş planı:", flightInfo);

    await axiosInstance.post("/flight/addFlight", flightInfo);
    setStartAirport("");
    setEndAirport("");
    setFlightTime("");

    alert("Uçuş planı başarıyla eklendi");
  };
return (
    <Accordion
      defaultExpanded={false}
      sx={{
        mt: 3,
        backgroundColor: "#2e2e2e",
        color: "#fff",
        border: "1px solid #444",
        borderRadius: "8px !important",
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon sx={{ color: "#ccc" }} />}
        sx={{
          borderBottom: "1px solid #444",
          backgroundColor: "#3a3a3a",
        }}
      >
        <Typography variant="h6">Yeni Uçuş Planı</Typography>
      </AccordionSummary>

      <AccordionDetails sx={{ backgroundColor: "#2e2e2e" }}>
        {/* Başlangıç */}
        <FormControl fullWidth sx={{ mb: 2, mt:2}}>
          <InputLabel sx={{ color: "#bdbdbd" }}>Başlangıç Havalimanı</InputLabel>
          <Select
            value={startAirport}
            label="Başlangıç Havalimanı"
            onChange={(e) => setStartAirport(e.target.value)}
            sx={{
              color: "#fff",
              backgroundColor: "#3a3a3a",
            }}
            MenuProps={{
              PaperProps: {
              style: {
                maxHeight: 48 * 5 + 8, // 48px item height × 5 + padding
                  },
                },
              }}
          >
            {airports.map((a) => (
              <MenuItem key={a.code} value={a.code}>
                {a.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Bitiş */}
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel sx={{ color: "#bdbdbd" }}>Bitiş Havalimanı</InputLabel>
          <Select
            value={endAirport}
            label="Bitiş Havalimanı"
            onChange={(e) => setEndAirport(e.target.value)}
            sx={{
              color: "#fff",
              backgroundColor: "#3a3a3a",
            }}
            MenuProps={{
              PaperProps: {
              style: {
                maxHeight: 48 * 5 + 8, // 48px item height × 5 + padding
                width: 250,             // isteğe göre genişlik
                  },
                },
              }}
          >
            {airports
            .filter((a) => a.code !== startAirport)
            .map((a) => (
              <MenuItem key={a.code} value={a.code}>
                {a.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Zaman */}
        <TextField
          label="Uçuş Başlama Zamanı"
          type="datetime-local"
          value={flightTime}
          onChange={(e) => setFlightTime(e.target.value)}
          InputLabelProps={{ shrink: true }}
          fullWidth
          sx={{
            mb: 2,
            input: { color: "#fff" },
            label: { color: "#bdbdbd" },
          }}
        />

        <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
          <Button
            variant="contained"
            fullWidth
            color="success"
            onClick={handleAddFlight}
          >
            Ekle
          </Button>

          <Button
            variant="contained"
            fullWidth
            
            onClick={() => {
              setStartAirport("");
              setEndAirport("");
              setFlightTime("");
            }}
          >
            Temizle
          </Button>
        </Box>
      </AccordionDetails>
    </Accordion>
  );
}

export default NewFlightPlan