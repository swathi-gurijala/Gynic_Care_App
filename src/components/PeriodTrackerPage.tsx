import { useState } from "react";
import { Calendar as CalendarIcon, TrendingUp, AlertCircle, Download, Share2, Save } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { toast } from "sonner@2.0.3";

export function PeriodTrackerPage() {
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [saved, setSaved] = useState(false);

  // Mock data for demonstration
  const cycleLength = 28;
  const periodLength = 5;
  const nextPeriodDate = new Date();
  nextPeriodDate.setDate(nextPeriodDate.getDate() + 14);
  
  const ovulationDate = new Date();
  ovulationDate.setDate(ovulationDate.getDate() + 7);

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      const dateExists = selectedDates.some(
        (d) => d.toDateString() === date.toDateString()
      );

      if (dateExists) {
        setSelectedDates(selectedDates.filter((d) => d.toDateString() !== date.toDateString()));
      } else {
        setSelectedDates([...selectedDates, date]);
      }
    }
  };

  const handleSave = () => {
    setSaved(true);
    toast.success("Period data saved successfully!");
    setTimeout(() => setSaved(false), 2000);
  };

  const handleDownload = () => {
    toast.success("Downloading your period report...");
  };

  const handleShare = () => {
    toast.success("Share link copied to clipboard!");
  };

  const healthInsights = [
    {
      title: "Cramp Relief",
      tip: "Try a heating pad or warm bath. Chamomile tea can also help reduce discomfort.",
      icon: "🌿",
    },
    {
      title: "Mood Management",
      tip: "Exercise releases endorphins. A 20-minute walk can improve your mood significantly.",
      icon: "😊",
    },
    {
      title: "Diet Tips",
      tip: "Increase iron intake through spinach and lean meat. Avoid excessive salt and caffeine.",
      icon: "🥗",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50/30 to-white py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 text-center">
          <h1 className="mb-3 text-primary">Period Tracker</h1>
          <p className="text-foreground/70">Track your menstrual cycle and get AI-based predictions</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar Section */}
          <Card className="lg:col-span-2 p-6 rounded-2xl shadow-lg border-primary/10 bg-white">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-primary" />
                <h2 className="text-primary">Log Your Period Days</h2>
              </div>
              <Badge style={{ background: "linear-gradient(to right, #ffd4ba, #ffb88c)" }} className="border-0 text-foreground">
                AI-Powered
              </Badge>
            </div>

            <p className="text-foreground/60 mb-6">
              Click on dates to mark your period days. Our AI will help predict your next cycle and ovulation window.
            </p>

            <div className="flex justify-center mb-6">
              <Calendar
                mode="single"
                selected={undefined}
                onSelect={handleDateSelect}
                className="rounded-xl border-primary/10"
                modifiers={{
                  selected: selectedDates,
                }}
                modifiersStyles={{
                  selected: {
                    backgroundColor: "rgb(233, 30, 140)",
                    color: "white",
                  },
                }}
              />
            </div>

            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-gradient-to-r from-primary to-pink-500" />
                <span className="text-foreground/70">Period Days</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-gradient-to-r from-secondary to-purple-400" />
                <span className="text-foreground/70">Fertile Window</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-purple-300" />
                <span className="text-foreground/70">Ovulation</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleSave}
                className="flex-1 bg-gradient-to-r from-primary to-pink-500 hover:from-primary/90 hover:to-pink-500/90 text-white shadow-md hover:shadow-lg transition-all rounded-xl"
              >
                <Save className="w-4 h-4 mr-2" />
                {saved ? "Saved!" : "Save Progress"}
              </Button>
              <Button
                onClick={handleDownload}
                variant="outline"
                className="border-primary/20 hover:border-primary text-primary rounded-xl"
              >
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button
                onClick={handleShare}
                variant="outline"
                className="border-primary/20 hover:border-primary text-primary rounded-xl"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </Card>

          {/* Insights Section */}
          <div className="space-y-6">
            {/* Cycle Info Card */}
            <Card className="p-6 rounded-2xl shadow-lg border-primary/10 bg-gradient-to-br from-primary/5 to-secondary/5">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-primary" />
                <h3 className="text-primary">Cycle Information</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-foreground/70">Cycle Length</span>
                    <span>{cycleLength} days</span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-foreground/70">Period Length</span>
                    <span>{periodLength} days</span>
                  </div>
                  <Progress value={60} className="h-2" />
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-primary/10">
                  <span className="text-foreground/70">Days Logged</span>
                  <Badge className="bg-primary/20 text-primary border-0">
                    {selectedDates.length} days
                  </Badge>
                </div>
              </div>
            </Card>

            {/* Next Period Prediction */}
            <Card className="p-6 rounded-2xl shadow-lg border-primary/10 bg-white">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="w-5 h-5 text-primary" />
                <h3 className="text-primary">AI Predictions</h3>
              </div>

              <div className="space-y-4">
                <div className="text-center py-4 bg-gradient-to-r from-pink-50 to-purple-50/50 rounded-xl">
                  <p className="text-foreground/60 mb-2">Next Period</p>
                  <p className="text-primary mb-1">{nextPeriodDate.toLocaleDateString()}</p>
                  <p className="text-foreground/50">In approximately 14 days</p>
                </div>

                <div className="text-center py-4 bg-gradient-to-r from-purple-50 to-pink-50/50 rounded-xl">
                  <p className="text-foreground/60 mb-2">Expected Ovulation</p>
                  <p className="text-secondary-foreground mb-1">{ovulationDate.toLocaleDateString()}</p>
                  <p className="text-foreground/50">In approximately 7 days</p>
                </div>
              </div>
            </Card>

            {/* Health Insights */}
            <Card className="p-6 rounded-2xl shadow-lg border-primary/10 bg-white">
              <h3 className="mb-4 text-primary">Health Insights</h3>
              <div className="space-y-3">
                {healthInsights.map((insight, index) => (
                  <div
                    key={index}
                    className="p-4 bg-gradient-to-br from-pink-50 to-purple-50/50 rounded-xl border border-primary/10"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{insight.icon}</span>
                      <div>
                        <h4 className="text-primary mb-1">{insight.title}</h4>
                        <p className="text-foreground/70">{insight.tip}</p>
                      </div>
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
