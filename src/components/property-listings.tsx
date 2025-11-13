"use client";

import { useState, useMemo } from "react";
import type { Property } from "@/app/data/properties";
import { PropertyCard } from "./property-card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Search } from "lucide-react";
import { PropertyMap } from "./property-map";

type PropertyListingsProps = {
  initialProperties: Property[];
};

export function PropertyListings({ initialProperties }: PropertyListingsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [bedrooms, setBedrooms] = useState("any");
  const [bathrooms, setBathrooms] = useState("any");
  const [priceRange, setPriceRange] = useState([0, 2000000]);

  const filteredProperties = useMemo(() => {
    return initialProperties.filter((property) => {
      const searchTermMatch =
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.address.toLowerCase().includes(searchTerm.toLowerCase());
      
      const bedroomMatch =
        bedrooms === "any" || property.bedrooms >= parseInt(bedrooms);

      const bathroomMatch =
        bathrooms === "any" || property.bathrooms >= parseInt(bathrooms);

      const priceMatch =
        property.price >= priceRange[0] && property.price <= priceRange[1];
      
      return searchTermMatch && bedroomMatch && bathroomMatch && priceMatch;
    });
  }, [initialProperties, searchTerm, bedrooms, bathrooms, priceRange]);
  
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";

  return (
    <div>
      <div className="bg-card p-4 rounded-lg shadow-md mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
        <div className="md:col-span-2 lg:col-span-4">
          <label htmlFor="search" className="block text-sm font-medium text-muted-foreground mb-1">
            Search by location or keyword
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              id="search"
              placeholder="e.g. Downtown, Waterfront"
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div>
          <label htmlFor="beds" className="block text-sm font-medium text-muted-foreground mb-1">
            Beds
          </label>
          <Select value={bedrooms} onValueChange={setBedrooms}>
            <SelectTrigger id="beds">
              <SelectValue placeholder="Any" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any</SelectItem>
              <SelectItem value="1">1+</SelectItem>
              <SelectItem value="2">2+</SelectItem>
              <SelectItem value="3">3+</SelectItem>
              <SelectItem value="4">4+</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <label htmlFor="baths" className="block text-sm font-medium text-muted-foreground mb-1">
            Baths
          </label>
          <Select value={bathrooms} onValueChange={setBathrooms}>
            <SelectTrigger id="baths">
              <SelectValue placeholder="Any" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any</SelectItem>
              <SelectItem value="1">1+</SelectItem>
              <SelectItem value="2">2+</SelectItem>
              <SelectItem value="3">3+</SelectItem>
              <SelectItem value="4">4+</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="md:col-span-2">
          <label htmlFor="price" className="block text-sm font-medium text-muted-foreground mb-1">
            Price Range
          </label>
          <Slider
            id="price"
            min={0}
            max={2000000}
            step={50000}
            value={priceRange}
            onValueChange={(value) => setPriceRange(value)}
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>${priceRange[0].toLocaleString()}</span>
            <span>${priceRange[1].toLocaleString()}</span>
          </div>
        </div>
      </div>
      
      {filteredProperties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          <div className="hidden lg:block lg:col-span-1 h-full">
            <div className="sticky top-24">
              <PropertyMap properties={filteredProperties} apiKey={apiKey} />
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 bg-card rounded-lg shadow-md">
          <p className="text-lg font-semibold">No properties found</p>
          <p className="text-muted-foreground mt-2">Try adjusting your search filters.</p>
        </div>
      )}
    </div>
  );
}
