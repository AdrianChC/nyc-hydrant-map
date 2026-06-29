// Register the PMTiles protocol
const protocol = new pmtiles.Protocol();
maplibregl.addProtocol("pmtiles", protocol.tile);

// Create the map
const map = new maplibregl.Map({
    container: "map",
    style: {
        version: 8,
        glyphs: "https://cdn.protomaps.com/fonts/pbf/{fontstack}/{range}.pbf",
        sources: {
            basemap: {
                type: "raster",
                tiles: [
                    "https://a.basemaps.cartocdn.com/rastertiles/voyager_labels_under/{z}/{x}/{y}.png"
                ],
                tileSize: 256,
                attribution:
                    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            }
        },
        layers: [
            {
                id: "basemap-tiles",
                type: "raster",
                source: "basemap",
                minzoom: 0,
                maxzoom: 19
            }
        ]
    },
    center: [-73.95, 40.72],
    zoom: 10.5,
    minZoom: 8,
    maxZoom: 14
});

map.addControl(new maplibregl.NavigationControl(), "top-right");

// Load PMTiles
map.on("load", () => {

    map.addSource("density", {
        type: "vector",
        url: "pmtiles://neighborhood_density.pmtiles"
    });

    map.addLayer({
        id: "density-fill",
        type: "fill",
        source: "density",
        "source-layer": "neighborhood_density",
        paint: {
            "fill-color": [
                "step",
                ["get", "hydrants_per_km2"],
                "#ffffcc",
                100, "#fed976",
                150, "#fd8d3c",
                200, "#e31a1c",
                300, "#800026"
            ],
            "fill-opacity": 0.7
        }
    });

    map.addLayer({
        id: "density-outline",
        type: "line",
        source: "density",
        "source-layer": "neighborhood_density",
        paint: {
            "line-color": "#333",
            "line-width": 0.5,
            "line-opacity": 0.6
        }
    });

    map.addLayer({
        id: "density-highlight",
        type: "line",
        source: "density",
        "source-layer": "neighborhood_density",
        paint: {
            "line-color": "#000",
            "line-width": 2.5
        },
        filter: ["==", "ntaname", ""]
    });
});

// Popup
map.on("click", "density-fill", (e) => {

    if (!e.features?.length) return;

    const f = e.features[0].properties;

    const html = `
        <strong>${f.ntaname}</strong><br>
        ${f.boroname}<br>
        <hr style="margin:4px 0;border:none;border-top:1px solid #ddd">
        Hydrants: <strong>${f.hydrant_count}</strong><br>
        Area: ${f.area_km2} km²<br>
        Density: <strong>${f.hydrants_per_km2} / km²</strong>
    `;

    new maplibregl.Popup({ maxWidth: "240px" })
        .setLngLat(e.lngLat)
        .setHTML(html)
        .addTo(map);
});

// Hover highlight
map.on("mousemove", "density-fill", (e) => {

    map.getCanvas().style.cursor = "pointer";

    if (e.features?.length) {
        map.setFilter("density-highlight", [
            "==",
            "ntaname",
            e.features[0].properties.ntaname
        ]);
    }
});

map.on("mouseleave", "density-fill", () => {

    map.getCanvas().style.cursor = "";

    map.setFilter("density-highlight", [
        "==",
        "ntaname",
        ""
    ]);
});