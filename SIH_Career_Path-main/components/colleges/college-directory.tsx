"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/layout/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  MapPin,
  Search,
  Filter,
  Star,
  Users,
  DollarSign,
  GraduationCap,
  Building,
  Phone,
  Globe,
  Heart,
} from "lucide-react"
import { CollegeMap } from "./college-map"

const colleges = [
  {
    id: "du1",
    name: "Delhi University - St. Stephen's College",
    location: "Delhi",
    coordinates: [28.6692, 77.2265],
    courses: ["B.A. Economics", "B.Sc. Physics", "B.A. English", "B.Sc. Mathematics"],
    fees: "₹15,000/year",
    cutoff: "98.5%",
    placement: "95%",
    rating: 4.8,
    type: "Government",
    established: "1881",
    image: "/delhi-university-college-campus.jpg",
    description: "One of India's most prestigious colleges, known for academic excellence and vibrant campus life.",
    facilities: ["Library", "Sports Complex", "Hostels", "Cafeteria", "Labs"],
    contact: {
      phone: "+91-11-2766-7441",
      email: "admissions@ststephens.edu",
      website: "www.ststephens.edu",
    },
  },
  {
    id: "iit1",
    name: "IIT Delhi",
    location: "Delhi",
    coordinates: [28.5449, 77.1928],
    courses: ["B.Tech Computer Science", "B.Tech Mechanical", "B.Tech Electrical", "B.Tech Civil"],
    fees: "₹2,50,000/year",
    cutoff: "JEE Advanced Rank < 500",
    placement: "100%",
    rating: 4.9,
    type: "Government",
    established: "1961",
    image: "/iit-delhi-campus-modern-buildings.jpg",
    description: "Premier engineering institute known for cutting-edge research and excellent placement records.",
    facilities: ["Research Labs", "Innovation Hub", "Sports Complex", "Hostels", "Medical Center"],
    contact: {
      phone: "+91-11-2659-1000",
      email: "admissions@iitd.ac.in",
      website: "www.iitd.ac.in",
    },
  },
  {
    id: "jnu1",
    name: "Jawaharlal Nehru University",
    location: "Delhi",
    coordinates: [28.5383, 77.1641],
    courses: ["B.A. International Relations", "B.Sc. Life Sciences", "B.A. Languages", "B.A. History"],
    fees: "₹5,000/year",
    cutoff: "85%",
    placement: "80%",
    rating: 4.6,
    type: "Government",
    established: "1969",
    image: "/jnu-campus-green-trees-academic-buildings.jpg",
    description: "Renowned for social sciences and liberal arts education with a diverse student community.",
    facilities: ["Central Library", "Cultural Center", "Hostels", "Health Center", "Cafeterias"],
    contact: {
      phone: "+91-11-2670-4000",
      email: "info@jnu.ac.in",
      website: "www.jnu.ac.in",
    },
  },
  {
    id: "bhu1",
    name: "Banaras Hindu University",
    location: "Varanasi",
    coordinates: [25.2677, 82.9913],
    courses: ["B.A. Sanskrit", "B.Sc. Chemistry", "B.Com", "B.Tech Metallurgy"],
    fees: "₹8,000/year",
    cutoff: "80%",
    placement: "75%",
    rating: 4.4,
    type: "Government",
    established: "1916",
    image: "/bhu-varanasi-historic-university-campus.jpg",
    description: "Historic university with strong traditions in arts, sciences, and engineering.",
    facilities: ["Museums", "Temple", "Sports Facilities", "Hostels", "Medical College"],
    contact: {
      phone: "+91-542-230-7000",
      email: "registrar@bhu.ac.in",
      website: "www.bhu.ac.in",
    },
  },
  {
    id: "jadavpur1",
    name: "Jadavpur University",
    location: "Kolkata",
    coordinates: [22.4991, 88.3705],
    courses: ["B.E. Computer Science", "B.Sc. Physics", "B.A. English", "B.E. Electronics"],
    fees: "₹12,000/year",
    cutoff: "90%",
    placement: "85%",
    rating: 4.5,
    type: "Government",
    established: "1955",
    image: "/jadavpur-university-kolkata-campus-buildings.jpg",
    description: "Leading university in Eastern India known for engineering and liberal arts programs.",
    facilities: ["Central Library", "Computer Center", "Hostels", "Auditorium", "Labs"],
    contact: {
      phone: "+91-33-2414-6666",
      email: "registrar@jadavpuruniversity.in",
      website: "www.jadavpuruniversity.in",
    },
  },
  {
    id: "hyderabad1",
    name: "University of Hyderabad",
    location: "Hyderabad",
    coordinates: [17.4569, 78.3259],
    courses: ["B.Sc. Mathematics", "B.A. Economics", "B.Tech Biotechnology", "B.A. Psychology"],
    fees: "₹6,000/year",
    cutoff: "82%",
    placement: "78%",
    rating: 4.3,
    type: "Government",
    established: "1974",
    image: "/university-of-hyderabad-modern-campus.jpg",
    description: "Central university known for research excellence and interdisciplinary programs.",
    facilities: ["Research Centers", "Library", "Sports Complex", "Hostels", "Health Center"],
    contact: {
      phone: "+91-40-2313-4000",
      email: "registrar@uohyd.ac.in",
      website: "www.uohyd.ac.in",
    },
  },
]

export function CollegeDirectory() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedLocation, setSelectedLocation] = useState("all")
  const [selectedCourse, setSelectedCourse] = useState("all")
  const [selectedCollege, setSelectedCollege] = useState<any>(null)
  const [favorites, setFavorites] = useState<string[]>([])
  const [compareList, setCompareList] = useState<string[]>([])

  const filteredColleges = colleges.filter((college) => {
    const matchesSearch =
      college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      college.courses.some((course) => course.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesLocation = selectedLocation === "all" || college.location === selectedLocation
    const matchesCourse =
      selectedCourse === "all" ||
      college.courses.some((course) => course.toLowerCase().includes(selectedCourse.toLowerCase()))

    return matchesSearch && matchesLocation && matchesCourse
  })

  const locations = [...new Set(colleges.map((c) => c.location))]
  const allCourses = [...new Set(colleges.flatMap((c) => c.courses))]

  const toggleFavorite = (collegeId: string) => {
    setFavorites((prev) => (prev.includes(collegeId) ? prev.filter((id) => id !== collegeId) : [...prev, collegeId]))
  }

  const toggleCompare = (collegeId: string) => {
    setCompareList((prev) => {
      if (prev.includes(collegeId)) {
        return prev.filter((id) => id !== collegeId)
      } else if (prev.length < 3) {
        return [...prev, collegeId]
      }
      return prev
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <div className="container mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Government College Directory</h1>
          <p className="text-muted-foreground">
            Explore top government colleges with detailed information and interactive maps
          </p>
        </div>

        <Tabs defaultValue="directory" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="directory">College Directory</TabsTrigger>
            <TabsTrigger value="map">Interactive Map</TabsTrigger>
            <TabsTrigger value="compare">Compare Colleges</TabsTrigger>
          </TabsList>

          <TabsContent value="directory" className="space-y-6">
            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Search & Filter
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search colleges or courses..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      {locations.map((location) => (
                        <SelectItem key={location} value={location}>
                          {location}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Course" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Courses</SelectItem>
                      {allCourses.slice(0, 10).map((course) => (
                        <SelectItem key={course} value={course.toLowerCase()}>
                          {course}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchTerm("")
                      setSelectedLocation("all")
                      setSelectedCourse("all")
                    }}
                  >
                    Clear Filters
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Results */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredColleges.map((college) => (
                <Card key={college.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <img
                      src={college.image || "/placeholder.svg"}
                      alt={college.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-2 right-2 flex gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => toggleFavorite(college.id)}
                        className="h-8 w-8 p-0"
                      >
                        <Heart
                          className={`h-4 w-4 ${favorites.includes(college.id) ? "fill-red-500 text-red-500" : ""}`}
                        />
                      </Button>
                    </div>
                    <Badge className="absolute top-2 left-2" variant="secondary">
                      {college.type}
                    </Badge>
                  </div>

                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg line-clamp-2">{college.name}</CardTitle>
                        <CardDescription className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {college.location}
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{college.rating}</span>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-green-600" />
                        <span>{college.fees}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-blue-600" />
                        <span>{college.placement} placement</span>
                      </div>
                    </div>

                    <div>
                      <div className="text-sm font-medium mb-2">Popular Courses:</div>
                      <div className="flex flex-wrap gap-1">
                        {college.courses.slice(0, 2).map((course, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {course}
                          </Badge>
                        ))}
                        {college.courses.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{college.courses.length - 2} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1" onClick={() => setSelectedCollege(college)}>
                        View Details
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => toggleCompare(college.id)}
                        disabled={compareList.length >= 3 && !compareList.includes(college.id)}
                      >
                        {compareList.includes(college.id) ? "Remove" : "Compare"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredColleges.length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <Building className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-medium mb-2">No colleges found</h3>
                  <p className="text-muted-foreground">Try adjusting your search criteria</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="map">
            <CollegeMap colleges={colleges} onCollegeSelect={setSelectedCollege} />
          </TabsContent>

          <TabsContent value="compare">
            <Card>
              <CardHeader>
                <CardTitle>College Comparison</CardTitle>
                <CardDescription>
                  Compare up to 3 colleges side by side. {compareList.length}/3 selected.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {compareList.length === 0 ? (
                  <div className="text-center py-12">
                    <GraduationCap className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-medium mb-2">No colleges selected</h3>
                    <p className="text-muted-foreground">Select colleges from the directory to compare them</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {compareList.map((collegeId) => {
                      const college = colleges.find((c) => c.id === collegeId)
                      if (!college) return null

                      return (
                        <Card key={college.id}>
                          <CardHeader>
                            <CardTitle className="text-lg">{college.name}</CardTitle>
                            <CardDescription>{college.location}</CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span>Fees:</span>
                                <span className="font-medium">{college.fees}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Cutoff:</span>
                                <span className="font-medium">{college.cutoff}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Placement:</span>
                                <span className="font-medium">{college.placement}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Rating:</span>
                                <span className="font-medium flex items-center gap-1">
                                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                  {college.rating}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span>Established:</span>
                                <span className="font-medium">{college.established}</span>
                              </div>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              className="w-full bg-transparent"
                              onClick={() => toggleCompare(college.id)}
                            >
                              Remove from Comparison
                            </Button>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* College Detail Modal */}
        {selectedCollege && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl">{selectedCollege.name}</CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-2">
                      <MapPin className="h-4 w-4" />
                      {selectedCollege.location} • Established {selectedCollege.established}
                    </CardDescription>
                  </div>
                  <Button variant="outline" onClick={() => setSelectedCollege(null)}>
                    ✕
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <img
                  src={selectedCollege.image || "/placeholder.svg"}
                  alt={selectedCollege.name}
                  className="w-full h-64 object-cover rounded-lg"
                />

                <p className="text-muted-foreground">{selectedCollege.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Key Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Annual Fees:</span>
                        <span className="font-medium">{selectedCollege.fees}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Cutoff:</span>
                        <span className="font-medium">{selectedCollege.cutoff}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Placement Rate:</span>
                        <span className="font-medium">{selectedCollege.placement}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Rating:</span>
                        <span className="font-medium flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          {selectedCollege.rating}/5
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Contact Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        <span>{selectedCollege.contact.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4" />
                        <span>{selectedCollege.contact.website}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Available Courses</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCollege.courses.map((course: string, index: number) => (
                      <Badge key={index} variant="outline">
                        {course}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Campus Facilities</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCollege.facilities.map((facility: string, index: number) => (
                      <Badge key={index} variant="secondary">
                        {facility}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}