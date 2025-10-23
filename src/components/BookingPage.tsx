import { useState } from "react";
import { Calendar as CalendarIcon, Clock, User, CheckCircle, CreditCard, Bell, Copy, Check } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Switch } from "./ui/switch";
import { Separator } from "./ui/separator";

interface BookingPageProps {
  onNavigate: (page: string) => void;
  selectedDoctorId?: string;
}

export function BookingPage({ onNavigate, selectedDoctorId }: BookingPageProps) {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [selectedDoctor, setSelectedDoctor] = useState(selectedDoctorId || "");
  const [selectedTime, setSelectedTime] = useState("");
  const [consultationMode, setConsultationMode] = useState("in-person");
  const [enableReminder, setEnableReminder] = useState(true);
  const [isBooked, setIsBooked] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [copiedBookingId, setCopiedBookingId] = useState(false);

  const doctors = [
    { id: "1", name: "Dr. Sarah Anderson - Gynecologist", fee: 150 },
    { id: "2", name: "Dr. Emily Chen - Nutritionist", fee: 100 },
    { id: "3", name: "Dr. Maya Patel - Fertility Specialist", fee: 200 },
    { id: "4", name: "Dr. Jessica Miller - Gynecologist", fee: 130 },
    { id: "5", name: "Dr. Rachel Green - Obstetrician", fee: 180 },
    { id: "6", name: "Dr. Sophia Wilson - Endocrinologist", fee: 140 },
  ];

  const timeSlots = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
  ];

  const selectedDoctorData = doctors.find((d) => d.id === selectedDoctor);
  const consultationFee = selectedDoctorData?.fee || 0;
  const platformFee = 10;
  const totalAmount = consultationFee + platformFee;

  const handleConfirmBooking = () => {
    if (selectedDoctor && date && selectedTime) {
      const generatedBookingId = `GC${Date.now().toString().slice(-8)}`;
      setBookingId(generatedBookingId);
      setIsBooked(true);
    }
  };

  const copyBookingId = () => {
    navigator.clipboard.writeText(bookingId);
    setCopiedBookingId(true);
    setTimeout(() => setCopiedBookingId(false), 2000);
  };

  if (isBooked) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-pink-50/30 to-white flex items-center justify-center px-4 py-8">
        <Card className="max-w-lg w-full p-8 rounded-2xl shadow-xl border-primary/10">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h2 className="mb-3 text-primary">Appointment Confirmed!</h2>
            <p className="text-foreground/70 mb-2">
              Your appointment has been successfully booked
            </p>
          </div>

          <Separator className="my-6" />

          {/* Booking ID */}
          <div className="mb-6">
            <Label className="mb-2 block text-foreground/60">Booking ID</Label>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-4 border border-primary/20">
                <p className="text-primary text-center">{bookingId}</p>
              </div>
              <Button
                onClick={copyBookingId}
                variant="outline"
                size="sm"
                className="rounded-xl border-primary/20 hover:border-primary"
              >
                {copiedBookingId ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
            <p className="text-foreground/50 mt-2">Save this ID for future reference</p>
          </div>

          {/* Appointment Details */}
          <div className="bg-gradient-to-br from-pink-50 to-purple-50/50 rounded-xl p-5 mb-6">
            <h4 className="mb-3 text-primary">Appointment Details</h4>
            <div className="space-y-2 text-foreground/70">
              <div className="flex justify-between">
                <span>Doctor:</span>
                <span className="text-foreground">{selectedDoctorData?.name.split(" - ")[0]}</span>
              </div>
              <div className="flex justify-between">
                <span>Date:</span>
                <span className="text-foreground">{date?.toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Time:</span>
                <span className="text-foreground">{selectedTime}</span>
              </div>
              <div className="flex justify-between">
                <span>Mode:</span>
                <span className="text-foreground capitalize">{consultationMode}</span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between">
                <span>Total Paid:</span>
                <span className="text-primary">${totalAmount}</span>
              </div>
            </div>
          </div>

          {/* Reminder Status */}
          {enableReminder && (
            <div className="flex items-center gap-3 p-4 bg-green-50 rounded-xl border border-green-200 mb-6">
              <Bell className="w-5 h-5 text-green-600" />
              <p className="text-green-700">Reminder set! You'll be notified before your appointment.</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              onClick={() => onNavigate("home")}
              variant="outline"
              className="flex-1 border-primary/20 hover:border-primary text-primary rounded-xl py-6"
            >
              Go to Home
            </Button>
            <Button
              onClick={() => onNavigate("profile")}
              className="flex-1 bg-gradient-to-r from-primary to-pink-500 hover:from-primary/90 hover:to-pink-500/90 text-white shadow-md hover:shadow-lg transition-all rounded-xl py-6"
            >
              View Profile
            </Button>
          </div>

          <p className="text-center text-foreground/60 mt-6">
            A confirmation email has been sent to your registered email address.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50/30 to-white py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="mb-3 text-primary">Book an Appointment</h1>
          <p className="text-foreground/70">Schedule your consultation with our expert doctors</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <Card className="p-6 md:p-8 rounded-2xl shadow-lg border-primary/10 bg-white">
              <div className="space-y-6">
                {/* Doctor Selection */}
                <div>
                  <Label className="flex items-center gap-2 mb-2">
                    <User className="w-4 h-4 text-primary" />
                    Select Doctor
                  </Label>
                  <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
                    <SelectTrigger className="w-full rounded-xl border-primary/20 focus:border-primary">
                      <SelectValue placeholder="Choose a doctor" />
                    </SelectTrigger>
                    <SelectContent>
                      {doctors.map((doctor) => (
                        <SelectItem key={doctor.id} value={doctor.id}>
                          {doctor.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Consultation Mode */}
                <div>
                  <Label className="mb-3 block">Consultation Mode</Label>
                  <RadioGroup value={consultationMode} onValueChange={setConsultationMode}>
                    <div className="grid grid-cols-2 gap-3">
                      <label
                        className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          consultationMode === "in-person"
                            ? "border-primary bg-primary/5"
                            : "border-primary/20 hover:border-primary/40"
                        }`}
                      >
                        <RadioGroupItem value="in-person" id="in-person" />
                        <div>
                          <p className="text-primary">In-Person</p>
                          <p className="text-foreground/60">Visit clinic</p>
                        </div>
                      </label>

                      <label
                        className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          consultationMode === "online"
                            ? "border-primary bg-primary/5"
                            : "border-primary/20 hover:border-primary/40"
                        }`}
                      >
                        <RadioGroupItem value="online" id="online" />
                        <div>
                          <p className="text-primary">Online</p>
                          <p className="text-foreground/60">Video call</p>
                        </div>
                      </label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Date Selection */}
                <div>
                  <Label className="flex items-center gap-2 mb-2">
                    <CalendarIcon className="w-4 h-4 text-primary" />
                    Select Date
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button
                        className="w-full flex items-center justify-start px-4 py-2 rounded-xl border-2 border-primary/20 hover:border-primary bg-white transition-all shadow-soft hover:shadow-soft-lg"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? date.toLocaleDateString() : "Pick a date"}
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 rounded-xl" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={(date) => date < new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Time Selection */}
                <div>
                  <Label className="flex items-center gap-2 mb-3">
                    <Clock className="w-4 h-4 text-primary" />
                    Select Time Slot
                  </Label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-3 px-4 rounded-xl border-2 transition-all ${
                          selectedTime === time
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-primary/20 hover:border-primary/40 text-foreground/70"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Reminder Toggle */}
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl border border-primary/10">
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-primary">Enable Reminder</p>
                      <p className="text-foreground/60">Get notified before appointment</p>
                    </div>
                  </div>
                  <Switch checked={enableReminder} onCheckedChange={setEnableReminder} />
                </div>
              </div>
            </Card>
          </div>

          {/* Payment Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 rounded-2xl shadow-lg border-primary/10 bg-white sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <CreditCard className="w-5 h-5 text-primary" />
                <h3 className="text-primary">Payment Summary</h3>
              </div>

              <Separator className="mb-4" />

              {selectedDoctorData ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-foreground/60 mb-2">Selected Doctor</p>
                    <p className="text-primary">{selectedDoctorData.name.split(" - ")[0]}</p>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <div className="flex justify-between text-foreground/70">
                      <span>Consultation Fee</span>
                      <span>${consultationFee}</span>
                    </div>
                    <div className="flex justify-between text-foreground/70">
                      <span>Platform Fee</span>
                      <span>${platformFee}</span>
                    </div>

                    <Separator />

                    <div className="flex justify-between">
                      <span>Total Amount</span>
                      <span className="text-primary">${totalAmount}</span>
                    </div>
                  </div>

                  <Separator />

                  {/* Booking Summary */}
                  {selectedDoctor && date && selectedTime && (
                    <div className="p-4 bg-gradient-to-br from-pink-50 to-purple-50/50 rounded-xl">
                      <p className="text-foreground/60 mb-2">Booking Details</p>
                      <div className="space-y-1 text-foreground/70">
                        <p>📅 {date.toLocaleDateString()}</p>
                        <p>🕐 {selectedTime}</p>
                        <p>📍 {consultationMode === "online" ? "Online Video Call" : "In-Person Visit"}</p>
                      </div>
                    </div>
                  )}

                  {/* Confirm Button */}
                  <Button
                    onClick={handleConfirmBooking}
                    disabled={!selectedDoctor || !date || !selectedTime}
                    className="w-full bg-gradient-to-r from-primary to-pink-500 hover:from-primary/90 hover:to-pink-500/90 text-white shadow-md hover:shadow-lg transition-all py-6 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Confirm & Pay ${totalAmount}
                  </Button>

                  <p className="text-center text-foreground/50 mt-2">
                    Secure payment powered by Stripe
                  </p>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-foreground/60">Select a doctor to see pricing</p>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
