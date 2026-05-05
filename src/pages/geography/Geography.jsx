import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Box } from "@mui/material";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import PageHeader from "../../components/ui/pageHeader";

// ✅ fix marker
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function Geography() {
  return (
      <Box height="70vh" width="100%">
      <PageHeader title="Geography" caption="Visualize your data on a world map" />
      <MapContainer
        center={[26.8, 30.8]}
        zoom={5}
        style={{ height: "100%", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        <Marker position={[26.8, 30.8]}>
          <Popup>Egypt</Popup>
        </Marker>
      </MapContainer>
    </Box>
  );
}

export default Geography;
