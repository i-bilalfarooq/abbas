import Image from "next/image";
import { BedDouble, Bath, MapPin } from "lucide-react";
import type { Property } from "@/app/data/properties";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type PropertyCardProps = {
  property: Property;
};

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Card className="overflow-hidden shadow-md transition-shadow hover:shadow-xl">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={property.imageUrl}
            alt={`Image of ${property.title}`}
            data-ai-hint={property.imageHint}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <CardTitle className="font-headline text-xl mb-1 truncate">{property.title}</CardTitle>
        <CardDescription className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
          <MapPin className="h-4 w-4" /> {property.address}
        </CardDescription>
        <p className="text-2xl font-bold text-foreground mb-3">
          ${property.price.toLocaleString()}
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {property.description}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center bg-secondary/50">
        <div className="flex gap-4 text-sm text-foreground">
          <Badge variant="secondary" className="flex items-center gap-2">
            <BedDouble className="h-4 w-4 text-muted-foreground" /> {property.bedrooms} Beds
          </Badge>
          <Badge variant="secondary" className="flex items-center gap-2">
            <Bath className="h-4 w-4 text-muted-foreground" /> {property.bathrooms} Baths
          </Badge>
        </div>
      </CardFooter>
    </Card>
  );
}
