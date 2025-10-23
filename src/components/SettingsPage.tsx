import { Bell, Moon, Clock, Globe, Shield, HelpCircle, Info } from "lucide-react";
import { Card } from "./ui/card";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Separator } from "./ui/separator";
import { useState } from "react";
import { Badge } from "./ui/badge";

export function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [periodReminders, setPeriodReminders] = useState(true);
  const [appointmentReminders, setAppointmentReminders] = useState(true);
  const [healthTips, setHealthTips] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [reminderTime, setReminderTime] = useState("09:00");
  const [language, setLanguage] = useState("en");

  const languages = [
    { value: "en", label: "English" },
    { value: "es", label: "Español" },
    { value: "fr", label: "Français" },
    { value: "de", label: "Deutsch" },
    { value: "hi", label: "हिन्दी" },
    { value: "zh", label: "中文" },
  ];

  const reminderTimes = [
    { value: "06:00", label: "6:00 AM" },
    { value: "07:00", label: "7:00 AM" },
    { value: "08:00", label: "8:00 AM" },
    { value: "09:00", label: "9:00 AM" },
    { value: "10:00", label: "10:00 AM" },
    { value: "18:00", label: "6:00 PM" },
    { value: "19:00", label: "7:00 PM" },
    { value: "20:00", label: "8:00 PM" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50/30 to-white py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-3 text-primary">Settings</h1>
          <p className="text-foreground/70">Manage your preferences and app settings</p>
        </div>

        <div className="space-y-6">
          {/* Notifications Section */}
          <Card className="p-6 rounded-2xl shadow-lg border-primary/10 bg-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
                <Bell className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-primary">Notifications</h3>
                <p className="text-foreground/60">Manage how you receive notifications</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-pink-50/50 to-purple-50/50 rounded-xl">
                <div className="flex-1">
                  <Label htmlFor="notifications" className="cursor-pointer">
                    Enable Notifications
                  </Label>
                  <p className="text-foreground/60 mt-1">Receive all app notifications</p>
                </div>
                <Switch
                  id="notifications"
                  checked={notifications}
                  onCheckedChange={setNotifications}
                />
              </div>

              {notifications && (
                <>
                  <Separator />

                  <div className="flex items-center justify-between p-4 hover:bg-pink-50/50 rounded-xl transition-colors">
                    <div className="flex-1">
                      <Label htmlFor="period-reminders" className="cursor-pointer">
                        Period Reminders
                      </Label>
                      <p className="text-foreground/60 mt-1">Get notified about your upcoming period</p>
                    </div>
                    <Switch
                      id="period-reminders"
                      checked={periodReminders}
                      onCheckedChange={setPeriodReminders}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 hover:bg-pink-50/50 rounded-xl transition-colors">
                    <div className="flex-1">
                      <Label htmlFor="appointment-reminders" className="cursor-pointer">
                        Appointment Reminders
                      </Label>
                      <p className="text-foreground/60 mt-1">
                        Reminders for scheduled appointments
                      </p>
                    </div>
                    <Switch
                      id="appointment-reminders"
                      checked={appointmentReminders}
                      onCheckedChange={setAppointmentReminders}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 hover:bg-pink-50/50 rounded-xl transition-colors">
                    <div className="flex-1">
                      <Label htmlFor="health-tips" className="cursor-pointer">
                        Daily Health Tips
                      </Label>
                      <p className="text-foreground/60 mt-1">
                        Receive daily wellness tips and advice
                      </p>
                    </div>
                    <Switch
                      id="health-tips"
                      checked={healthTips}
                      onCheckedChange={setHealthTips}
                    />
                  </div>
                </>
              )}
            </div>
          </Card>

          {/* Reminder Time Section */}
          <Card className="p-6 rounded-2xl shadow-lg border-primary/10 bg-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-primary">Reminder Time</h3>
                <p className="text-foreground/60">Set your preferred notification time</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="mb-2 block">Default Reminder Time</Label>
                <Select value={reminderTime} onValueChange={setReminderTime}>
                  <SelectTrigger className="rounded-xl border-primary/20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {reminderTimes.map((time) => (
                      <SelectItem key={time.value} value={time.value}>
                        {time.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-foreground/50 mt-2">
                  Daily reminders will be sent at this time
                </p>
              </div>
            </div>
          </Card>

          {/* Appearance Section */}
          <Card className="p-6 rounded-2xl shadow-lg border-primary/10 bg-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
                <Moon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-primary">Appearance</h3>
                <p className="text-foreground/60">Customize app appearance</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-pink-50/50 to-purple-50/50 rounded-xl">
              <div className="flex-1">
                <Label htmlFor="dark-mode" className="cursor-pointer">
                  Dark Mode
                </Label>
                <p className="text-foreground/60 mt-1">
                  Switch to dark theme for comfortable viewing
                </p>
                <Badge className="mt-2 bg-yellow-100 text-yellow-800 border-0">
                  Coming Soon
                </Badge>
              </div>
              <Switch
                id="dark-mode"
                checked={darkMode}
                onCheckedChange={setDarkMode}
                disabled
              />
            </div>
          </Card>

          {/* Language Section */}
          <Card className="p-6 rounded-2xl shadow-lg border-primary/10 bg-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-primary">Language</h3>
                <p className="text-foreground/60">Choose your preferred language</p>
              </div>
            </div>

            <div>
              <Label className="mb-2 block">App Language</Label>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="rounded-xl border-primary/20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                      {lang.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </Card>

          {/* Privacy & Security Section */}
          <Card className="p-6 rounded-2xl shadow-lg border-primary/10 bg-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-primary">Privacy & Security</h3>
                <p className="text-foreground/60">Manage your privacy settings</p>
              </div>
            </div>

            <div className="space-y-3">
              <button className="w-full text-left p-4 hover:bg-pink-50/50 rounded-xl transition-colors flex items-center justify-between">
                <span className="text-foreground">Privacy Policy</span>
                <Info className="w-5 h-5 text-primary" />
              </button>
              <button className="w-full text-left p-4 hover:bg-pink-50/50 rounded-xl transition-colors flex items-center justify-between">
                <span className="text-foreground">Terms of Service</span>
                <Info className="w-5 h-5 text-primary" />
              </button>
              <button className="w-full text-left p-4 hover:bg-pink-50/50 rounded-xl transition-colors flex items-center justify-between">
                <span className="text-foreground">Data Management</span>
                <Shield className="w-5 h-5 text-primary" />
              </button>
            </div>
          </Card>

          {/* Help & Support Section */}
          <Card className="p-6 rounded-2xl shadow-lg border-primary/10 bg-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-primary">Help & Support</h3>
                <p className="text-foreground/60">Get help with the app</p>
              </div>
            </div>

            <div className="space-y-3">
              <button className="w-full text-left p-4 hover:bg-pink-50/50 rounded-xl transition-colors flex items-center justify-between">
                <span className="text-foreground">FAQ</span>
                <HelpCircle className="w-5 h-5 text-primary" />
              </button>
              <button className="w-full text-left p-4 hover:bg-pink-50/50 rounded-xl transition-colors flex items-center justify-between">
                <span className="text-foreground">Contact Support</span>
                <Info className="w-5 h-5 text-primary" />
              </button>
              <button className="w-full text-left p-4 hover:bg-pink-50/50 rounded-xl transition-colors flex items-center justify-between">
                <span className="text-foreground">About Gynic Care</span>
                <Info className="w-5 h-5 text-primary" />
              </button>
            </div>
          </Card>

          {/* App Version */}
          <div className="text-center py-6">
            <p className="text-foreground/50">Gynic Care v1.0.0</p>
            <p className="text-foreground/40 mt-1">Made with 💗 for women's health</p>
          </div>
        </div>
      </div>
    </div>
  );
}
