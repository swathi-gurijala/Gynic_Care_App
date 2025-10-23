import { Star, MapPin, Filter, Video, Users, Award, GraduationCap, X } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Separator } from "./ui/separator";
import { useState } from "react";
import { DoctorCard } from "./reusable/DoctorCard";
import { GradientButton } from "./reusable/GradientButton";
import { IconBox } from "./reusable/IconBox";

interface DoctorsPageProps {
  onNavigate: (page: string, doctorId?: string) => void;
}

export function DoctorsPage({ onNavigate }: DoctorsPageProps) {
  const [selectedSpecialization, setSelectedSpecialization] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedDoctor, setSelectedDoctor] = useState<typeof doctors[0] | null>(null);

  const doctors = [
    {
      id: "1",
      name: "Dr. Sarah Anderson",
      specialization: "Gynecologist",
      rating: 4.9,
      reviews: 245,
      experience: "15 years",
      location: "New York, NY",
      consultationType: ["Online", "In-person"],
      education: "MD, Johns Hopkins University",
      hospital: "Mount Sinai Hospital",
      about: "Dr. Anderson specializes in reproductive health and has helped thousands of women achieve their wellness goals. She is known for her compassionate care and evidence-based approach.",
      timings: ["Mon-Fri: 9:00 AM - 5:00 PM", "Sat: 10:00 AM - 2:00 PM"],
      fee: "$150",
      image: "https://images.unsplash.com/photo-1758691462477-976f771224d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBkb2N0b3IlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzYwMzk4OTY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "2",
      name: "Dr. Emily Chen",
      specialization: "Nutritionist",
      rating: 4.8,
      reviews: 189,
      experience: "10 years",
      location: "Los Angeles, CA",
      consultationType: ["Online"],
      education: "PhD in Nutrition, UCLA",
      hospital: "Wellness Center LA",
      about: "Specializing in women's nutritional needs, Dr. Chen helps patients manage PCOS, hormonal imbalances, and pregnancy nutrition through personalized diet plans.",
      timings: ["Mon-Sat: 10:00 AM - 6:00 PM"],
      fee: "$100",
      image: "https://images.unsplash.com/photo-1601341348280-550b5e87281b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxudXRyaXRpb25pc3QlMjBwcm9mZXNzaW9uYWwlMjB3b21hbnxlbnwxfHx8fDE3NjAzNTM4MTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "3",
      name: "Dr. Maya Patel",
      specialization: "Fertility Specialist",
      rating: 5.0,
      reviews: 312,
      experience: "18 years",
      location: "Chicago, IL",
      consultationType: ["In-person"],
      education: "MD, Harvard Medical School",
      hospital: "Chicago Fertility Institute",
      about: "Dr. Patel is a leading fertility specialist with expertise in IVF, egg freezing, and reproductive endocrinology. She has one of the highest success rates in the country.",
      timings: ["Mon-Thu: 8:00 AM - 4:00 PM"],
      fee: "$200",
      image: "https://images.unsplash.com/photo-1620924721217-93fd71e354ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGVyYXBpc3QlMjB3b21hbiUyMGhlYWx0aGNhcmV8ZW58MXx8fHwxNzYwNDQ3MDM5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "4",
      name: "Dr. Jessica Miller",
      specialization: "Gynecologist",
      rating: 4.7,
      reviews: 156,
      experience: "12 years",
      location: "Boston, MA",
      consultationType: ["Online", "In-person"],
      education: "MD, Boston University",
      hospital: "Massachusetts General Hospital",
      about: "Dr. Miller focuses on preventive care and women's wellness, with special interest in adolescent gynecology and menopause management.",
      timings: ["Tue-Sat: 9:00 AM - 5:00 PM"],
      fee: "$130",
      image: "https://images.unsplash.com/photo-1638202993928-7267aad84c31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwcHJvZmVzc2lvbmFsJTIwd29tYW58ZW58MXx8fHwxNzYwNDI4MjAzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "5",
      name: "Dr. Rachel Green",
      specialization: "Obstetrician",
      rating: 4.9,
      reviews: 278,
      experience: "20 years",
      location: "Seattle, WA",
      consultationType: ["In-person"],
      education: "MD, University of Washington",
      hospital: "Seattle Women's Hospital",
      about: "With two decades of experience, Dr. Green specializes in high-risk pregnancies and prenatal care, ensuring the best outcomes for mothers and babies.",
      timings: ["Mon-Fri: 8:00 AM - 6:00 PM"],
      fee: "$180",
      image: "https://images.unsplash.com/photo-1758691462477-976f771224d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBkb2N0b3IlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzYwMzk4OTY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "6",
      name: "Dr. Sophia Wilson",
      specialization: "Endocrinologist",
      rating: 4.8,
      reviews: 203,
      experience: "14 years",
      location: "Miami, FL",
      consultationType: ["Online", "In-person"],
      education: "MD, Duke University",
      hospital: "Miami Endocrine Center",
      about: "Dr. Wilson specializes in hormonal disorders affecting women, including PCOS, thyroid issues, and adrenal disorders, using the latest treatment protocols.",
      timings: ["Mon-Fri: 9:00 AM - 4:00 PM"],
      fee: "$140",
      image: "https://images.unsplash.com/photo-1638202993928-7267aad84c31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwcHJvZmVzc2lvbmFsJTIwd29tYW58ZW58MXx8fHwxNzYwNDI4MjAzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSpecialization = selectedSpecialization === "all" || doctor.specialization === selectedSpecialization;
    const matchesLocation = selectedLocation === "all" || doctor.location.includes(selectedLocation);
    const matchesType = selectedType === "all" || doctor.consultationType.includes(selectedType);
    return matchesSpecialization && matchesLocation && matchesType;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="mb-6 text-center">
          <h1 className="mb-3 text-primary">Our Expert Doctors</h1>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Connect with certified healthcare professionals specialized in women's health
          </p>
        </div>

        {/* Filter Section */}
        <Card className="p-4 md:p-6 rounded-3xl shadow-soft hover:shadow-soft-lg transition-shadow duration-300 border-primary/10 bg-white mb-6">
          <div className="flex items-center gap-3 mb-4">
            <IconBox icon={Filter} size="md" />
            <h3 className="text-primary">Filter Doctors</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="mb-2 block text-foreground/70">Specialization</label>
              <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
                <SelectTrigger className="rounded-xl border-primary/20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Specializations</SelectItem>
                  <SelectItem value="Gynecologist">Gynecologist</SelectItem>
                  <SelectItem value="Nutritionist">Nutritionist</SelectItem>
                  <SelectItem value="Fertility Specialist">Fertility Specialist</SelectItem>
                  <SelectItem value="Obstetrician">Obstetrician</SelectItem>
                  <SelectItem value="Endocrinologist">Endocrinologist</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="mb-2 block text-foreground/70">Location</label>
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger className="rounded-xl border-primary/20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="New York">New York, NY</SelectItem>
                  <SelectItem value="Los Angeles">Los Angeles, CA</SelectItem>
                  <SelectItem value="Chicago">Chicago, IL</SelectItem>
                  <SelectItem value="Boston">Boston, MA</SelectItem>
                  <SelectItem value="Seattle">Seattle, WA</SelectItem>
                  <SelectItem value="Miami">Miami, FL</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="mb-2 block text-foreground/70">Consultation Type</label>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="rounded-xl border-primary/20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Online">Online</SelectItem>
                  <SelectItem value="In-person">In-person</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-foreground/60">
            Showing {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doctor) => (
            <DoctorCard
              key={doctor.id}
              doctor={doctor}
              onViewDetails={() => setSelectedDoctor(doctor)}
              onBookNow={() => onNavigate("booking", doctor.id)}
            />
          ))}
        </div>
      </div>

      {/* Doctor Detail Dialog */}
      <Dialog open={!!selectedDoctor} onOpenChange={() => setSelectedDoctor(null)}>
        <DialogContent 
          className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-soft-2xl border-primary/10"
          aria-describedby="doctor-dialog-description"
        >
          {selectedDoctor && (
            <>
              <DialogHeader>
                <DialogTitle className="text-primary">Doctor Details</DialogTitle>
              </DialogHeader>
              <p className="sr-only" id="doctor-dialog-description">
                View detailed information about {selectedDoctor.name}
              </p>

              <div className="space-y-6">
                {/* Doctor Header */}
                <div className="flex gap-4 items-start p-5 bg-gradient-to-br from-pink-50 to-purple-50/50 rounded-2xl border border-primary/10">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10 flex-shrink-0 shadow-soft">
                    <ImageWithFallback
                      src={selectedDoctor.image}
                      alt={selectedDoctor.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-1 text-primary">{selectedDoctor.name}</h3>
                    <Badge className="bg-gradient-to-r from-secondary/20 to-purple-100 text-secondary-foreground border-0 mb-2 shadow-sm">
                      {selectedDoctor.specialization}
                    </Badge>
                    <div className="flex items-center gap-2 mb-2 bg-yellow-50 px-3 py-1 rounded-lg w-fit shadow-sm">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-yellow-700">{selectedDoctor.rating}</span>
                      <span className="text-yellow-600">({selectedDoctor.reviews} reviews)</span>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Education & Experience */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex gap-3 p-4 bg-gradient-to-br from-pink-50 to-purple-50/30 rounded-xl border border-primary/10">
                    <IconBox icon={GraduationCap} size="md" />
                    <div>
                      <p className="text-foreground/60 mb-1">Education</p>
                      <p>{selectedDoctor.education}</p>
                    </div>
                  </div>

                  <div className="flex gap-3 p-4 bg-gradient-to-br from-pink-50 to-purple-50/30 rounded-xl border border-primary/10">
                    <IconBox icon={Award} size="md" />
                    <div>
                      <p className="text-foreground/60 mb-1">Experience</p>
                      <p>{selectedDoctor.experience}</p>
                    </div>
                  </div>

                  <div className="flex gap-3 p-4 bg-gradient-to-br from-pink-50 to-purple-50/30 rounded-xl border border-primary/10">
                    <IconBox icon={MapPin} size="md" />
                    <div>
                      <p className="text-foreground/60 mb-1">Hospital</p>
                      <p>{selectedDoctor.hospital}</p>
                    </div>
                  </div>

                  <div className="flex gap-3 p-4 bg-gradient-to-br from-pink-50 to-purple-50/30 rounded-xl border border-primary/10">
                    <IconBox icon={MapPin} size="md" />
                    <div>
                      <p className="text-foreground/60 mb-1">Location</p>
                      <p>{selectedDoctor.location}</p>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* About */}
                <div>
                  <h4 className="mb-2 text-primary">About</h4>
                  <p className="text-foreground/70">{selectedDoctor.about}</p>
                </div>

                <Separator />

                {/* Available Timings */}
                <div>
                  <h4 className="mb-3 text-primary">Available Timings</h4>
                  <div className="space-y-2">
                    {selectedDoctor.timings.map((timing, index) => (
                      <div key={index} className="flex items-center gap-2 text-foreground/70">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        <span>{timing}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Consultation Types & Fee */}
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-foreground/60 mb-2">Consultation Types</p>
                    <div className="flex gap-2">
                      {selectedDoctor.consultationType.map((type) => (
                        <Badge
                          key={type}
                          className={
                            type === "Online"
                              ? "bg-green-100 text-green-700 border-0"
                              : "bg-blue-100 text-blue-700 border-0"
                          }
                        >
                          {type}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-foreground/60 mb-1">Consultation Fee</p>
                    <p className="text-primary">{selectedDoctor.fee}</p>
                  </div>
                </div>

                {/* Book Button */}
                <GradientButton
                  onClick={() => {
                    setSelectedDoctor(null);
                    onNavigate("booking", selectedDoctor.id);
                  }}
                  variant="primary"
                  size="lg"
                  fullWidth
                >
                  Book Appointment with {selectedDoctor.name}
                </GradientButton>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
