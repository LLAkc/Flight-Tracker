import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Slider,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  Switch,
  FormControlLabel
} from "@mui/material";


import NewFlightPlan from "./NewFlightPlan";

function Sidebar({ liveMode, setLiveMode, onTimeChange, onRangeChange }) {
  const [range, setRange] = useState(10);
  const [sliderValue, setSliderValue] = useState(10);




  useEffect(() => {
    if(!liveMode){
      setSliderValue(range*60);
      onRangeChange(range);
    }
    
  }, [liveMode,range]);

  useEffect(() => {
    if(!liveMode){
      const offset = (range * 60 - sliderValue) ;
      onTimeChange(offset);
    }
    
  }, [liveMode,sliderValue]);

  const now = new Date();
  const selectedTime = new Date(now.getTime() - (range * 60 - sliderValue) * 1000);
  const rangeEndTime = new Date(now.getTime() - range * 60000);

  const format = (d) =>
    `${d.getHours().toString().padStart(2, "0")}:${d
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;

  return (
    
    <Box
      sx={{
        width: 500,
        padding: 2,
        height: "90%",
        backgroundColor: "#2e2e2e",      
        color: "#e0e0e0",                
        borderRight: "1px solid #3a3a3a",
        display: "flex",
        flexDirection: "column",
        

      }}
    >
      <Box sx={{display:"flex", justifyContent:"space-between"}}>
      <Typography variant="h5" gutterBottom sx={{ color: "#ffffff", mb:2}}>
        Uçuş Bilgisi
      </Typography>
      <FormControlLabel sx={{display:"flex", flexDirection:"row-reverse"}}
          label = "Canlı"
          control={
      <Switch 
          checked={liveMode}
          onChange={(e) => setLiveMode(e.target.checked)}
          color="error"
          sx={{ mr:-3,color: "#fff" }}
      >
      </Switch>
      }/>
      </Box>
      {!liveMode && (
        <>
        <FormControl fullWidth sx={{ mb: 3 }}>
          <InputLabel sx={{ color: "#bdbdbd" }}>Zaman Aralığı</InputLabel>

          <Select
            value={range}
            label="Zaman Aralığı"
            onChange={(e) => setRange(e.target.value)}
            sx={{
              color: "#fff",
              ".MuiOutlinedInput-notchedOutline": {
                borderColor: "#555",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#888",
              },
              ".MuiSvgIcon-root": {
                color: "#ccc",
              },
              backgroundColor: "#3a3a3a"
            }}
          >
            <MenuItem value={10}>Son 10 dakika</MenuItem>
            <MenuItem value={30}>Son 30 dakika</MenuItem>
            <MenuItem value={60}>Son 60 dakika</MenuItem>
          </Select>
        </FormControl>

        {/*  SLIDER  */}
        <Typography variant="body1" sx={{ color: "#ccc" }}>
          ({format(rangeEndTime)} → {format(now)})
        </Typography>

        <Box sx={{ px: 1, mt: 1 }}>
          <Slider
            value={sliderValue}
            min={0}
            max={range*60}
            step={1}
            onChange={(e, val) => setSliderValue(val)}
            sx={{
              color: "#90caf9", 
              "& .MuiSlider-thumb": {
                bgcolor: "#fff",
              },
            }}
          />
        </Box>

        {/*Zaman Bilgisi */}
        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" sx={{ color: "#bfbfbf" }}>
            Şu an: <strong style={{ color: "#fff" }}>{format(now)}</strong>
          </Typography>
          <Typography variant="body2" sx={{ color: "#bfbfbf" }}>
            Seçilen zaman:{" "}
            <strong style={{ color: "#fff" }}>{format(selectedTime)}</strong>
          </Typography>
        </Box>
      </>)}
      <NewFlightPlan></NewFlightPlan>
    </Box>
    
  );
}

export default Sidebar;
