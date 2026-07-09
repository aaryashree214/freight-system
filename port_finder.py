from geopy.geocoders import Nominatim
from geopy.distance import geodesic

# list of major US ports with coordinates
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

def get_coordinates(city):
    geolocator = Nominatim(user_agent="freight-system")
    location = geolocator.geocode(city)
    if location:
        return (location.latitude, location.longitude)
    else:
        return None

def find_nearest_port(city):
    coords = get_coordinates(city)
    if not coords:
        print("Could not find that city. Please try again.")
        return

    print(f"\nCoordinates for {city}: {coords}")

    nearest = None
    shortest_distance = float("inf")

    for port in PORTS:
        port_coords = (port["lat"], port["lon"])
        distance = geodesic(coords, port_coords).miles
        if distance < shortest_distance:
            shortest_distance = distance
            nearest = port

    print(f"Nearest port: {nearest['name']}")
    print(f"Type: {nearest['type']}")
    print(f"Distance: {shortest_distance:.1f} miles")

# test it
find_nearest_port("Chicago, IL")
find_nearest_port("Los Angeles, CA")
find_nearest_port("New York, NY")
find_nearest_port("Jersey City, NJ")