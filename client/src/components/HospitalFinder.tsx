import { useState } from "react";
import { Search, MapPin, Phone, Clock, Star, Filter, Navigation, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Hospital {
  id: string;
  name: string;
  address: string;
  phone: string;
  distance: string;
  rating: number;
  specialties: string[];
  emergency: boolean;
  hours: string;
  type: "hospital" | "clinic" | "urgent-care";
}

// Mock hospital data
const mockHospitals: Hospital[] = [
  {
    id: "1",
    name: "City General Hospital",
    address: "123 Main Street, Downtown",
    phone: "+1 (555) 123-4567",
    distance: "0.5 mi",
    rating: 4.8,
    specialties: ["Emergency", "Cardiology", "Neurology"],
    emergency: true,
    hours: "24/7",
    type: "hospital"
  },
  {
    id: "2",
    name: "HealthCare Plus Clinic",
    address: "456 Oak Avenue, Midtown",
    phone: "+1 (555) 234-5678",
    distance: "1.2 mi",
    rating: 4.5,
    specialties: ["Family Medicine", "Pediatrics", "Dermatology"],
    emergency: false,
    hours: "8 AM - 8 PM",
    type: "clinic"
  },
  {
    id: "3",
    name: "Metro Emergency Center",
    address: "789 Pine Street, Uptown",
    phone: "+1 (555) 345-6789",
    distance: "1.8 mi",
    rating: 4.6,
    specialties: ["Emergency", "Trauma", "Orthopedics"],
    emergency: true,
    hours: "24/7",
    type: "urgent-care"
  },
  {
    id: "4",
    name: "Sunrise Medical Center",
    address: "321 Elm Drive, Eastside",
    phone: "+1 (555) 456-7890",
    distance: "2.3 mi",
    rating: 4.7,
    specialties: ["Internal Medicine", "Oncology", "Surgery"],
    emergency: false,
    hours: "6 AM - 10 PM",
    type: "hospital"
  },
  {
    id: "5",
    name: "QuickCare Urgent Center",
    address: "654 Maple Lane, Westside",
    phone: "+1 (555) 567-8901",
    distance: "2.7 mi",
    rating: 4.3,
    specialties: ["Urgent Care", "X-Ray", "Lab Services"],
    emergency: false,
    hours: "7 AM - 11 PM",
    type: "urgent-care"
  }
];

export function HospitalFinder() {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [emergencyOnly, setEmergencyOnly] = useState(false);
  const [filteredHospitals, setFilteredHospitals] = useState(mockHospitals);

  const handleSearch = () => {
    let filtered = mockHospitals;

    if (searchTerm) {
      filtered = filtered.filter(hospital =>
        hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hospital.specialties.some(specialty => 
          specialty.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    if (typeFilter !== "all") {
      filtered = filtered.filter(hospital => hospital.type === typeFilter);
    }

    if (emergencyOnly) {
      filtered = filtered.filter(hospital => hospital.emergency);
    }

    setFilteredHospitals(filtered);
    console.log('Hospitals filtered', { searchTerm, typeFilter, emergencyOnly, count: filtered.length });
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "hospital": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "clinic": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "urgent-care": return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "hospital": return "Hospital";
      case "clinic": return "Clinic";
      case "urgent-care": return "Urgent Care";
      default: return "Medical Facility";
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Hospital & Clinic Finder
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Find nearby hospitals, clinics, and medical facilities with ratings, specialties, and contact information
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search */}
              <div>
                <label className="text-sm font-medium mb-2 block">Search</label>
                <Input
                  placeholder="Hospital name or specialty"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  data-testid="input-search"
                />
              </div>

              {/* Type Filter */}
              <div>
                <label className="text-sm font-medium mb-2 block">Type</label>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger data-testid="select-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="hospital">Hospitals</SelectItem>
                    <SelectItem value="clinic">Clinics</SelectItem>
                    <SelectItem value="urgent-care">Urgent Care</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Emergency Only */}
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="emergency"
                  checked={emergencyOnly}
                  onChange={(e) => setEmergencyOnly(e.target.checked)}
                  className="rounded border-muted-foreground"
                  data-testid="checkbox-emergency"
                />
                <label htmlFor="emergency" className="text-sm font-medium">
                  24/7 Emergency Only
                </label>
              </div>

              <Button onClick={handleSearch} className="w-full" data-testid="button-search">
                <Search className="mr-2 h-4 w-4" />
                Search
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Results */}
        <div className="lg:col-span-3">
          {/* Map Placeholder */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="bg-muted rounded-lg h-64 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-green-500/20" />
                <div className="text-center z-10">
                  <MapPin className="h-12 w-12 text-primary mx-auto mb-2" />
                  <p className="text-lg font-medium">Interactive Map</p>
                  <p className="text-sm text-muted-foreground">
                    {filteredHospitals.length} medical facilities nearby
                  </p>
                </div>
                {/* Mock map pins */}
                <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
                <div className="absolute bottom-1/3 left-1/2 w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              </div>
            </CardContent>
          </Card>

          {/* Results List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">
                Found {filteredHospitals.length} locations
              </h2>
              <Button variant="outline" size="sm">
                <Navigation className="mr-2 h-4 w-4" />
                Get Directions
              </Button>
            </div>

            {filteredHospitals.map((hospital) => (
              <Card key={hospital.id} className="hover-elevate cursor-pointer transition-all">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-bold text-foreground" data-testid={`hospital-name-${hospital.id}`}>
                            {hospital.name}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="secondary" className={getTypeColor(hospital.type)}>
                              {getTypeLabel(hospital.type)}
                            </Badge>
                            {hospital.emergency && (
                              <Badge variant="destructive" className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                                24/7 Emergency
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-sm">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-medium">{hospital.rating}</span>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {hospital.distance}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span data-testid={`hospital-address-${hospital.id}`}>{hospital.address}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>{hospital.hours}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {hospital.specialties.map((specialty, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 md:min-w-[120px]">
                      <Button variant="outline" size="sm" data-testid={`button-call-${hospital.id}`}>
                        <Phone className="mr-2 h-4 w-4" />
                        Call
                      </Button>
                      <Button variant="outline" size="sm" data-testid={`button-directions-${hospital.id}`}>
                        <Navigation className="mr-2 h-4 w-4" />
                        Directions
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}