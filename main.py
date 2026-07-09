from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from geopy.geocoders import Nominatim
from geopy.distance import geodesic

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"]
)

PORTS = [
    {"name": "Port of Los Angeles", "type": "ocean", "lat": 33.7361, "lon": -118.2922},
    {"name": "Port of New York", "type": "ocean", "lat": 40.6840, "lon": -74.0440},
    {"name": "Port of Savannah", "type": "ocean", "lat": 32.0835, "lon": -81.0998},
    {"name": "Port of Houston", "type": "ocean", "lat": 29.7280, "lon": -95.2710},
    {"name": "Port of Seattle", "type": "ocean", "lat": 47.5990, "lon": -122.3380},
    {"name": "Chicago Inland Port", "type": "inland", "lat": 41.8781, "lon": -87.6298},
    {"name": "Dallas Inland Port", "type": "inland", "lat": 32.7767, "lon": -96.7970},
    {"name": "Memphis Inland Port", "type": "inland", "lat": 35.1495, "lon": -90.0490},
]

@app.get("/find-port")
def fin_port(city:str):
    geolocator = Nominatim(user_agent="freight_system")
    location = geolocator.geocode(city)

    if not location:
        return {"error": "City not found. Please try again."}
    
    coords = (location.latitude, location.longitude)

    nearest = None
    shortest_distance = float("inf")
    
    for port in PORTS:
        port_coords = (port["lat"], port["lon"])
        distance = geodesic(coords, port_coords).miles
        if distance < shortest_distance:
            shortest_distance = distance
            nearest = port

    return {
        "port": nearest["name"],
        "type": nearest["type"],
        "distance": f"{shortest_distance:.1f} miles",
        "city": city
    }