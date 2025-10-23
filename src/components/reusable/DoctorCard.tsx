import { Star, MapPin, Award, Video, Users } from "lucide-react";
import { Badge } from "../ui/badge";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { GradientButton } from "./GradientButton";

interface DoctorCardProps {
  doctor: {
    id: string;
    name: string;
    specialization: string;
    rating: number;
    reviews: number;
    experience: string;
    location: string;
    consultationType: string[];
    image: string;
  };
  onViewDetails: () => void;
  onBookNow: () => void;
}

export function DoctorCard({ doctor, onViewDetails, onBookNow }: DoctorCardProps) {
  return (
    <div className="group overflow-hidden hover-lift rounded-3xl border border-primary/10 bg-white shadow-soft hover:shadow-soft-xl transition-all duration-300">
      {/* Doctor Image */}
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/5">
        <ImageWithFallback
          src={doctor.image}
          alt={doctor.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Card Content */}
      <div className="p-6">
        {/* Doctor Name & Specialization */}
        <div className="mb-4">
          <h3 className="mb-2 text-primary group-hover:text-primary/80 transition-colors">{doctor.name}</h3>
          <Badge className="bg-gradient-to-r from-secondary/20 to-purple-100 text-secondary-foreground hover:from-secondary/30 hover:to-purple-200 border-0 shadow-sm">
            {doctor.specialization}
          </Badge>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-yellow-700">{doctor.rating}</span>
          </div>
          <span className="text-foreground/50">({doctor.reviews} reviews)</span>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 mb-2 text-foreground/60">
          <div className="w-8 h-8 bg-primary/5 rounded-lg flex items-center justify-center">
            <MapPin className="w-4 h-4 text-primary" />
          </div>
          <span>{doctor.location}</span>
        </div>

        {/* Experience */}
        <div className="flex items-center gap-2 mb-4 text-foreground/60">
          <div className="w-8 h-8 bg-primary/5 rounded-lg flex items-center justify-center">
            <Award className="w-4 h-4 text-primary" />
          </div>
          <span>{doctor.experience} experience</span>
        </div>

        {/* Consultation Types */}
        <div className="flex flex-wrap gap-2 mb-5">
          {doctor.consultationType.map((type) => (
            <Badge
              key={type}
              className={
                type === "Online"
                  ? "bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 border border-green-200 shadow-sm"
                  : "bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border border-blue-200 shadow-sm"
              }
            >
              {type === "Online" ? <Video className="w-3 h-3 mr-1" /> : <Users className="w-3 h-3 mr-1" />}
              {type}
            </Badge>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={onViewDetails}
            className="flex-1 px-4 py-3 rounded-xl border-2 border-primary/20 text-primary hover:border-primary hover:bg-primary/5 transition-all duration-300 shadow-soft hover:shadow-soft-lg"
          >
            View Details
          </button>
          <GradientButton
            onClick={onBookNow}
            variant="primary"
            size="md"
            className="flex-1"
          >
            Book Now
          </GradientButton>
        </div>
      </div>
    </div>
  );
}
