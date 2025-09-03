import { useState, useRef, useEffect } from "react";
import {
  Box,
  Container,
  TextField,
  Typography,
  IconButton,
  Alert,
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { Search, Settings } from "lucide-react";

const API_WEATHER = `https://api.weatherapi.com/v1/current.json?key=${import.meta.env.VITE_API_KEY
  }&q=`;

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [error, setError] = useState(null);
  const titleRef = useRef(null);

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_WEATHER + city);
      if (!res.ok) throw new Error("Ciudad no encontrada");
      const data = await res.json();
      setWeather(data);
    } catch (error) {
      setWeather(null);
      setError("Ciudad no encontrada");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: darkMode ? "#0f0f1a" : "#f3f4f6",
        color: darkMode ? "white" : "black",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 3,
        transition: "all 0.5s ease",
      }}
    >
      <Container
        maxWidth="sm"
        sx={{
          textAlign: "center",
          position: "relative",
        }}
      >
        <IconButton
          onClick={() => setDarkMode(!darkMode)}
          sx={{
            position: "absolute",
            top: -40,
            right: -10,
            bgcolor: darkMode ? "orange" : "blue",
            color: "white",
            "&:hover": { opacity: 0.9 },
            boxShadow: 3,
          }}
        >
          <Settings />
        </IconButton>

        <Typography
          ref={titleRef}
          variant="h2"
          component="h1"
          sx={{
            fontSize: { xs: "3rem", md: "4rem" },
            fontWeight: 800,
            mb: 2,
            background: darkMode
              ? "linear-gradient(135deg, #BB86FC, #03DAC6)"
              : "linear-gradient(135deg, #4F46E5, #7C3AED)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: darkMode
              ? "0 0 15px rgba(187,134,252,0.7)"
              : "0 0 12px rgba(79,70,229,0.6)",
          }}
        >
          ⛅ WeatherMS
        </Typography>

        <Typography variant="h6" sx={{ mb: 4 }}>
          Descubre el clima en tiempo real😉
        </Typography>

        <Box
          component={motion.div}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          sx={{
            display: "flex",
            gap: 1,
            bgcolor: darkMode ? "#1f1f1f" : "white",
            p: 2,
            borderRadius: 3,
            boxShadow: 3,
          }}
        >
          <TextField
            fullWidth
            placeholder="Buscar ciudad"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
            InputProps={{
              startAdornment: (
                <img
                  src="https://img.icons8.com/ios-filled/24/4f46e5/city.png"
                  alt="city"
                  style={{ marginRight: 8 }}
                />
              ),
              style: {
                color: darkMode ? "white" : "black",
              },
            }}
          />
          <LoadingButton
            onClick={fetchWeather}
            loading={loading}
            variant="contained"
            sx={{
              bgcolor: darkMode ? "#a855f7" : "#4f46e5",
              "&:hover": { opacity: 0.9 },
              px: 3,
              borderRadius: 2,
              boxShadow: 2,
            }}
            startIcon={<Search />}
          >
            Buscar
          </LoadingButton>
        </Box>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ marginTop: "1.5rem", display: "flex", justifyContent: "center" }}
          >
            <Alert
              severity="error"
              icon={<Search style={{ animation: "pulse 1.5s infinite" }} />}
              sx={{
                fontWeight: 600,
                borderRadius: 3,
                boxShadow: 3,
                px: 2,
                py: 1,
                width: "fit-content",
                maxWidth: "90%",
                bgcolor: darkMode ? "rgba(255, 82, 82, 0.15)" : "rgba(255, 82, 82, 0.1)",
                color: darkMode ? "#ff8a80" : "#d32f2f",
                border: "1px solid rgba(211,47,47,0.3)",
                backdropFilter: "blur(6px)",
              }}
            >
              {error}
            </Alert>
          </motion.div>
        )}


        {weather && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            style={{ marginTop: "2rem" }}
          >
            <Box
              sx={{
                p: 3,
                borderRadius: 3,
                boxShadow: 4,
                bgcolor: darkMode ? "#1c1c28" : "#ffffff",
              }}
            >
              <Typography variant="h5" fontWeight={600}>
                {weather.location.name}, {weather.location.region},{" "}
                {weather.location.country}
              </Typography>
              <Typography variant="h3" fontWeight={700} mt={1}>
                {weather.current.temp_c}°C
              </Typography>
              <Typography variant="h6" mt={1}>
                {weather.current.condition.text}
              </Typography>
              <img
                src={weather.current.condition.icon}
                alt="icon"
                style={{ width: 80, margin: "1rem auto" }}
              />
            </Box>
          </motion.div>
        )}

        <Typography variant="body2" sx={{ mt: 4, opacity: 0.7 }}>
          Powered by{" "}
          <a
            href="https://www.weatherapi.com/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: darkMode ? "#BB86FC" : "#4F46E5" }}
          >
            Weather API
          </a>
        </Typography>
      </Container>
    </Box>
  );
}
