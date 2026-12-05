import { TileLayer } from 'react-leaflet'

/**
 * Dunkle Karte mit dezentem Hoehenrelief: Esri Dark Gray Canvas (ohne Labels) +
 * Esri-Hillshade (overlay) + Labels obenauf. Macht die Berge sichtbar, bleibt im
 * Cockpit-Dunkel. Alle drei Ebenen sind schluessellos.
 *
 * Frueher kam die Basiskarte von CARTO; deren Kacheln zeigen ohne API-Key nur noch
 * das Wasserzeichen "API KEY REQUIRED".
 *
 * maxNativeZoom 16: darueber liefert der Canvas-Dienst "Map data not yet available";
 * Leaflet vergroessert dann die Kacheln der Stufe 16.
 * crossOrigin: der Service-Worker kann nur CORS-Antworten sinnvoll cachen (opake
 * Antworten belegen im Cache ein Vielfaches ihres Platzes).
 */
const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services'
const ATTRIBUTION =
  'Esri, HERE, Garmin &copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'

export function DarkReliefTiles() {
  return (
    <>
      <TileLayer
        url={`${ESRI}/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}`}
        className="map-base"
        attribution={ATTRIBUTION}
        maxNativeZoom={16}
        maxZoom={19}
        crossOrigin="anonymous"
      />
      <TileLayer
        url={`${ESRI}/Elevation/World_Hillshade/MapServer/tile/{z}/{y}/{x}`}
        className="hillshade"
        opacity={0.55}
        maxNativeZoom={14}
        maxZoom={19}
        crossOrigin="anonymous"
      />
      <TileLayer
        url={`${ESRI}/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}`}
        maxNativeZoom={16}
        maxZoom={19}
        crossOrigin="anonymous"
      />
    </>
  )
}
