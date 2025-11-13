"use client";

import { APIProvider, Map, AdvancedMarker, Pin } from "@vis.gl/react-google-maps";
import type { Property } from "@/app/data/properties";

type PropertyMapProps = {
  properties: Property[];
  apiKey: string;
};

export function PropertyMap({ properties, apiKey }: PropertyMapProps) {
  const center = { lat: 40.730610, lng: -73.935242 }; // Centered around NYC

  return (
    <div className="h-96 w-full rounded-md overflow-hidden">
      <APIProvider apiKey={apiKey}>
        <Map
          defaultCenter={center}
          defaultZoom={11}
          mapId="abbas-real-estate-map"
          gestureHandling={'greedy'}
          disableDefaultUI={true}
        >
          {properties.map((property) => (
            <AdvancedMarker
              key={property.id}
              position={{ lat: property.lat, lng: property.lng }}
              title={property.title}
            >
              <Pin 
                background={'hsl(var(--accent))'}
                borderColor={'hsl(var(--accent-foreground))'}
                glyphColor={'hsl(var(--accent-foreground))'}
              />
            </AdvancedMarker>
          ))}
        </Map>
      </APIProvider>
    </div>
  );
}
