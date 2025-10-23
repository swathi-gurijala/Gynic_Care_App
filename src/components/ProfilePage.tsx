import { User, Calendar, Phone, Mail, MapPin, Edit, FileText, LogOut, Activity, Heart, Ruler, Weight, Droplet } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Progress } from "./ui/progress";

interface ProfilePageProps {
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function ProfilePage({ onNavigate, onLogout }: ProfilePageProps) {
  const userProfile = {
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 123-4567",
    age: 28,
    bloodGroup: "A+",
    location: "New York, NY",
    memberSince: "January 2024",
    height: 165, // cm
    weight: 62, // kg
    bmi: 22.8,
    lastPeriod: "Sept 28, 2024",
    cycleLength: 28,
  };

  const healthInfo = [
    { label: "Blood Group", value: userProfile.bloodGroup, icon: Droplet },
    { label: "Age", value: `${userProfile.age} years`, icon: Calendar },
    { label: "BMI", value: userProfile.bmi.toFixed(1), icon: Activity },
    { label: "Last Period", value: userProfile.lastPeriod, icon: Calendar },
  ];

  const medicalHistory = [
    {
      id: 1,
      condition: "Regular Menstrual Cycle",
      status: "Normal",
      date: "Ongoing",
    },
    {
      id: 2,
      condition: "Iron Supplement",
      status: "Active",
      date: "Started Aug 2024",
    },
    {
      id: 3,
      condition: "Annual Check-up",
      status: "Completed",
      date: "March 2024",
    },
  ];

  const appointmentHistory = [
    {
      id: 1,
      doctor: "Dr. Sarah Anderson",
      date: "Sept 15, 2024",
      type: "Routine Check-up",
      status: "Completed",
    },
    {
      id: 2,
      doctor: "Dr. Emily Chen",
      date: "Aug 10, 2024",
      type: "Nutrition Consultation",
      status: "Completed",
    },
    {
      id: 3,
      doctor: "Dr. Maya Patel",
      date: "July 5, 2024",
      type: "Fertility Consultation",
      status: "Completed",
    },
  ];

  const myReports = [
    {
      id: 1,
      name: "Blood Test Results",
      date: "Sept 15, 2024",
      type: "Lab Report",
    },
    {
      id: 2,
      name: "Ultrasound Report",
      date: "Aug 10, 2024",
      type: "Imaging",
    },
    {
      id: 3,
      name: "Annual Health Summary",
      date: "March 2024",
      type: "Summary",
    },
  ];

  const getBMIStatus = (bmi: number) => {
    if (bmi < 18.5) return { status: "Underweight", color: "text-yellow-600", bg: "bg-yellow-100" };
    if (bmi < 25) return { status: "Normal", color: "text-green-600", bg: "bg-green-100" };
    if (bmi < 30) return { status: "Overweight", color: "text-orange-600", bg: "bg-orange-100" };
    return { status: "Obese", color: "text-red-600", bg: "bg-red-100" };
  };

  const bmiStatus = getBMIStatus(userProfile.bmi);

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50/30 to-white py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-3 text-primary">My Profile</h1>
          <p className="text-foreground/70">Manage your account and view your health information</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <Card className="lg:col-span-1 p-6 rounded-2xl shadow-lg border-primary/10 bg-white h-fit">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <User className="w-12 h-12 text-white" />
              </div>
              <h2 className="mb-1">{userProfile.name}</h2>
              <Badge className="bg-secondary/20 text-secondary-foreground hover:bg-secondary/30 border-0 mb-4">
                Member since {userProfile.memberSince}
              </Badge>

              <Separator className="my-4" />

              <div className="space-y-3 text-left">
                <div className="flex items-center gap-3 text-foreground/70">
                  <Mail className="w-4 h-4 text-primary" />
                  <span className="text-sm">{userProfile.email}</span>
                </div>
                <div className="flex items-center gap-3 text-foreground/70">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>{userProfile.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-foreground/70">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>{userProfile.location}</span>
                </div>
              </div>

              <Separator className="my-4" />

              {/* Body Metrics */}
              <div className="space-y-3 text-left mb-4">
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-pink-50 to-purple-50/50 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Ruler className="w-4 h-4 text-primary" />
                    <span className="text-foreground/70">Height</span>
                  </div>
                  <span>{userProfile.height} cm</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-pink-50 to-purple-50/50 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Weight className="w-4 h-4 text-primary" />
                    <span className="text-foreground/70">Weight</span>
                  </div>
                  <span>{userProfile.weight} kg</span>
                </div>
              </div>

              <div className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-start border-primary/20 hover:border-primary hover:bg-primary/5 rounded-xl"
                >
                  <Edit className="w-4 h-4 mr-2 text-primary" />
                  Edit Profile
                </Button>
                <Button
                  variant="outline"
                  onClick={onLogout}
                  className="w-full justify-start border-destructive/20 hover:border-destructive hover:bg-destructive/5 text-destructive rounded-xl"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          </Card>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Health Information */}
            <Card className="p-6 rounded-2xl shadow-lg border-primary/10 bg-white">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-primary">Health Information</h2>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-primary/20 hover:border-primary text-primary rounded-lg"
                >
                  <Edit className="w-4 h-4" />
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {healthInfo.map((info, index) => (
                  <div
                    key={index}
                    className="p-4 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl border border-primary/10"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                        <info.icon className="w-4 h-4 text-primary" />
                      </div>
                      <p className="text-foreground/60">{info.label}</p>
                    </div>
                    <p className="text-primary">{info.value}</p>
                  </div>
                ))}
              </div>

              {/* BMI Indicator */}
              <div className="p-5 bg-gradient-to-r from-pink-50 to-purple-50/50 rounded-xl border border-primary/10">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="text-primary mb-1">Body Mass Index (BMI)</h4>
                    <p className="text-foreground/60">Based on your height and weight</p>
                  </div>
                  <Badge className={`${bmiStatus.bg} ${bmiStatus.color} border-0`}>
                    {bmiStatus.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl text-primary">{userProfile.bmi.toFixed(1)}</span>
                  <div className="flex-1">
                    <Progress value={(userProfile.bmi / 40) * 100} className="h-2" />
                    <div className="flex justify-between text-xs text-foreground/50 mt-1">
                      <span>18.5</span>
                      <span>25</span>
                      <span>30</span>
                      <span>40</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Medical History */}
            <Card className="p-6 rounded-2xl shadow-lg border-primary/10 bg-white">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-primary">Medical History</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-primary hover:bg-primary/5 rounded-lg"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  View All
                </Button>
              </div>

              <div className="space-y-3">
                {medicalHistory.map((record) => (
                  <div
                    key={record.id}
                    className="p-4 bg-gradient-to-br from-pink-50 to-purple-50/50 rounded-xl border border-primary/10 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="text-primary mb-1">{record.condition}</h4>
                        <p className="text-foreground/60">{record.date}</p>
                      </div>
                      <Badge
                        className={
                          record.status === "Normal" || record.status === "Completed"
                            ? "bg-green-100 text-green-700 border-0"
                            : "bg-blue-100 text-blue-700 border-0"
                        }
                      >
                        {record.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6 rounded-2xl shadow-lg border-primary/10 bg-white">
              <h2 className="mb-4 text-primary">Quick Actions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Button
                  onClick={() => onNavigate("doctors")}
                  className="bg-gradient-to-r from-primary to-pink-500 hover:from-primary/90 hover:to-pink-500/90 text-white shadow-md hover:shadow-lg transition-all py-6 rounded-xl"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Appointment
                </Button>
                <Button
                  onClick={() => onNavigate("tracker")}
                  variant="outline"
                  className="border-2 border-primary/30 text-primary hover:bg-primary/5 py-6 rounded-xl"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Track Period
                </Button>
              </div>
            </Card>

            {/* My Reports */}
            <Card className="p-6 rounded-2xl shadow-lg border-primary/10 bg-white">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-primary">My Reports</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-primary hover:bg-primary/5 rounded-lg"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  View All
                </Button>
              </div>

              <div className="space-y-3">
                {myReports.map((report) => (
                  <div
                    key={report.id}
                    className="flex items-center justify-between p-4 bg-gradient-to-br from-pink-50 to-purple-50/50 rounded-xl border border-primary/10 hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="text-primary">{report.name}</h4>
                        <p className="text-foreground/60">{report.date}</p>
                      </div>
                    </div>
                    <Badge className="bg-secondary/20 text-secondary-foreground border-0">
                      {report.type}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>

            {/* Appointment History */}
            <Card className="p-6 rounded-2xl shadow-lg border-primary/10 bg-white">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-primary">Appointment History</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-primary hover:bg-primary/5 rounded-lg"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  View All
                </Button>
              </div>

              <div className="space-y-4">
                {appointmentHistory.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="p-4 bg-gradient-to-br from-pink-50 to-purple-50/50 rounded-xl border border-primary/10 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="text-primary">{appointment.doctor}</h4>
                        <p className="text-foreground/70">{appointment.type}</p>
                      </div>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-0">
                        {appointment.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-foreground/60">
                      <Calendar className="w-4 h-4" />
                      <span>{appointment.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
