import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PropertyListings } from "@/components/property-listings";
import { MortgageCalculator } from "@/components/mortgage-calculator";
import { PropertyMap } from "@/components/property-map";
import { properties } from "@/app/data/properties";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow container mx-auto py-8 px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-headline font-bold mb-2 tracking-tight">Find Your Dream Home</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse our exclusive listings, visualize them on the map, and use our tools to plan your purchase.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <PropertyListings initialProperties={properties} />
          </div>
          <aside className="lg:col-span-1 space-y-8">
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                  Property Map
                </CardTitle>
              </CardHeader>
              <CardContent>
                {apiKey ? (
                  <PropertyMap properties={properties} apiKey={apiKey} />
                ) : (
                  <div className="h-96 bg-muted rounded-md flex items-center justify-center text-center p-4">
                    <p className="text-muted-foreground">
                      Google Maps API key is not configured. Please add <code className="font-code bg-secondary px-1 py-0.5 rounded">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> to your environment variables to display the map.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
            <MortgageCalculator />
          </aside>
        </div>

        <div className="lg:col-span-3 mt-16">
            <Card className="shadow-md">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">About This Project</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm md:text-base">
                    <p><strong className="font-semibold">Student Number:</strong> 35407704</p>
                    <h3 className="font-bold font-headline text-lg pt-2">Project Description</h3>
                    <p className="text-muted-foreground">This project involves creating a Real Estate Listing Portal hosted on a Windows Server virtual machine. It demonstrates core cloud computing concepts including IaaS setup, web server configuration (IIS), DNS management, and security with SSL/TLS. The application itself is a modern, interactive single-page application built with Next.js, featuring property listings, an interactive map, and a mortgage calculator. It also showcases the integration of GenAI for generating property descriptions.</p>
                    <h3 className="font-bold font-headline text-lg pt-2">License Rationale (MIT License)</h3>
                    <p className="text-muted-foreground">I have selected the MIT License for this project because it is a simple, permissive license that allows for wide use and modification. It is suitable for educational projects and portfolios as it places very few restrictions on reuse, aligning with the spirit of open-source learning and sharing.</p>
                </CardContent>
            </Card>
        </div>

      </main>
      <Footer />
    </div>
  );
}
