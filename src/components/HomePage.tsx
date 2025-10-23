import { Calendar, Video, Stethoscope, Heart, Shield, Users, Bot, ChevronLeft, ChevronRight, Clock, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";
import { GradientButton } from "./reusable/GradientButton";
import { InfoCard } from "./reusable/InfoCard";
import { IconBox } from "./reusable/IconBox";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [currentTip, setCurrentTip] = useState(0);

  const features = [
    {
      icon: Heart,
      title: "Personalized Care",
      description: "Get tailored health advice and recommendations",
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Your health data is secure and confidential",
    },
    {
      icon: Users,
      title: "Expert Doctors",
      description: "Connect with certified gynecologists and specialists",
    },
  ];

  const wellnessTips = [
    {
      id: 1,
      title: "Stay Hydrated During Your Cycle",
      tip: "Drinking 8-10 glasses of water daily helps reduce bloating and improves energy levels during menstruation.",
      category: "Nutrition",
    },
    {
      id: 2,
      title: "Exercise for Better Menstrual Health",
      tip: "Regular moderate exercise can reduce cramps, improve mood, and regulate your menstrual cycle.",
      category: "Fitness",
    },
    {
      id: 3,
      title: "Track Your Symptoms",
      tip: "Keep a daily log of your symptoms to identify patterns and better communicate with your doctor.",
      category: "Wellness",
    },
    {
      id: 4,
      title: "Iron-Rich Foods for Your Period",
      tip: "Include spinach, lentils, and lean meat in your diet to combat iron deficiency during menstruation.",
      category: "Nutrition",
    },
  ];

  const upcomingAppointments = [
    {
      id: 1,
      doctor: "Dr. Sarah Anderson",
      specialization: "Gynecologist",
      date: "Oct 20, 2024",
      time: "10:00 AM",
      type: "In-person",
    },
    {
      id: 2,
      doctor: "Dr. Emily Chen",
      specialization: "Nutritionist",
      date: "Oct 25, 2024",
      time: "2:00 PM",
      type: "Online",
    },
  ];

  const nextTip = () => {
    setCurrentTip((prev) => (prev + 1) % wellnessTips.length);
  };

  const prevTip = () => {
    setCurrentTip((prev) => (prev - 1 + wellnessTips.length) % wellnessTips.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50/50 to-white">
      {/* Hero Section with Illustration */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-block mb-4">
              <Badge className="bg-gradient-to-r from-primary/20 to-secondary/20 text-primary border-0 px-4 py-2">
                Your Trusted Health Companion
              </Badge>
            </div>
            <h1 className="mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Welcome to Gynic Care
            </h1>
            <p className="mb-6 text-foreground/70 max-w-xl">
              Your complete women's health and wellness platform. Track your cycle, consult with
              expert gynecologists, get AI-powered health insights, and take control of your well-being.
            </p>

            {/* Quick Action Buttons */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <GradientButton
                onClick={() => onNavigate("doctors")}
                icon={Stethoscope}
                variant="primary"
                size="md"
              >
                Book Doctor
              </GradientButton>
              <GradientButton
                onClick={() => onNavigate("tracker")}
                icon={Calendar}
                variant="secondary"
                size="md"
              >
                Track Period
              </GradientButton>
              <GradientButton
                onClick={() => onNavigate("ai-chat")}
                icon={Bot}
                variant="peach"
                size="md"
              >
                Consult AI Doctor
              </GradientButton>
              <GradientButton
                onClick={() => onNavigate("health-tips")}
                icon={Heart}
                variant="outline-primary"
                size="md"
              >
                Health Tips
              </GradientButton>
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="relative hover-lift">
            <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-primary/10 via-secondary/10 to-purple-100 p-8 shadow-soft-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1580130544326-80fc93876841?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGhlYWx0aCUyMHdlbGxuZXNzJTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc2MDQ0NzUyNXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Women's Health Wellness"
                className="w-full h-full object-cover rounded-2xl shadow-soft"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-primary to-pink-500 rounded-full blur-3xl opacity-30" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-secondary to-purple-400 rounded-full blur-2xl opacity-30" />
          </div>
        </div>
      </section>

      {/* Daily Wellness Tips Carousel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-primary">Daily Wellness Tips</h2>
          <Badge style={{ background: "linear-gradient(to right, #ffd4ba, #ffb88c)" }} className="border-0 text-foreground">
            AI-Generated
          </Badge>
        </div>

        <div className="relative">
          <Card className="p-6 md:p-8 rounded-3xl shadow-soft-lg hover:shadow-soft-xl transition-shadow duration-300 border-primary/10 bg-white overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-full blur-3xl" />
            
            <div className="relative">
              <Badge className="bg-gradient-to-r from-secondary/20 to-purple-100 text-secondary-foreground border-0 mb-3 shadow-sm">
                {wellnessTips[currentTip].category}
              </Badge>
              <h3 className="mb-3 text-primary">{wellnessTips[currentTip].title}</h3>
              <p className="text-foreground/70 mb-6">{wellnessTips[currentTip].tip}</p>

              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {wellnessTips.map((_, index) => (
                    <div
                      key={index}
                      className={`h-2 rounded-full transition-all ${
                        index === currentTip
                          ? "w-8 bg-gradient-to-r from-primary to-pink-500 shadow-sm"
                          : "w-2 bg-primary/20"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={prevTip}
                    className="rounded-full w-10 h-10 p-0 border-2 border-primary/20 hover:border-primary hover:bg-primary/5 flex items-center justify-center transition-all shadow-soft hover:shadow-soft-lg"
                  >
                    <ChevronLeft className="w-4 h-4 text-primary" />
                  </button>
                  <button
                    onClick={nextTip}
                    className="rounded-full w-10 h-10 p-0 border-2 border-primary/20 hover:border-primary hover:bg-primary/5 flex items-center justify-center transition-all shadow-soft hover:shadow-soft-lg"
                  >
                    <ChevronRight className="w-4 h-4 text-primary" />
                  </button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Upcoming Appointments */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-primary">Upcoming Appointments</h2>
          <Button
            variant="ghost"
            onClick={() => onNavigate("profile")}
            className="text-primary hover:bg-primary/5 rounded-lg"
          >
            View All
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {upcomingAppointments.map((appointment) => (
            <Card
              key={appointment.id}
              className="p-5 rounded-2xl shadow-soft hover:shadow-soft-lg transition-all duration-300 hover-lift border-primary/10 bg-white"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="text-primary mb-1">{appointment.doctor}</h4>
                  <p className="text-foreground/60">{appointment.specialization}</p>
                </div>
                <Badge
                  className={
                    appointment.type === "Online"
                      ? "bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 border border-green-200 shadow-sm"
                      : "bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border border-blue-200 shadow-sm"
                  }
                >
                  {appointment.type}
                </Badge>
              </div>

              <div className="flex items-center gap-4 text-foreground/70">
                <div className="flex items-center gap-2 bg-primary/5 px-3 py-2 rounded-lg">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span>{appointment.date}</span>
                </div>
                <div className="flex items-center gap-2 bg-primary/5 px-3 py-2 rounded-lg">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>{appointment.time}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-12">
        <h2 className="text-center mb-8 text-primary">Why Choose Gynic Care?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="hover-lift">
              <InfoCard
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
                variant="default"
                className="text-center h-full"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
