import { Link } from "react-router-dom";
import { GraduationCap, Users, BarChart3, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import heroImage from "@/assets/hero-attendance.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-90" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="relative container mx-auto max-w-6xl px-4 py-20">
          <div className="text-center space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl">
                <GraduationCap className="w-16 h-16 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground tracking-tight">
              Smart Attendance
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-2xl mx-auto">
              Transforming paper-based attendance into intelligent insights with AI-powered analysis
            </p>
            <div className="flex gap-4 justify-center pt-6">
              <Link to="/faculty">
                <Button size="lg" variant="secondary" className="text-lg">
                  <Users className="mr-2 h-5 w-5" />
                  Faculty Portal
                </Button>
              </Link>
              <Link to="/student">
                <Button size="lg" variant="outline" className="text-lg border-primary-foreground/20 text-primary-foreground hover:bg-white/10">
                  <GraduationCap className="mr-2 h-5 w-5" />
                  Student Portal
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Powerful Features
            </h2>
            <p className="text-muted-foreground text-lg">
              Everything you need for modern attendance management
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6 hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20">
              <div className="p-3 bg-gradient-primary rounded-xl w-fit mb-4">
                <Sparkles className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-card-foreground">AI-Powered Processing</h3>
              <p className="text-muted-foreground">
                Automatically extract and digitize attendance from scanned sheets with advanced OCR
              </p>
            </Card>

            <Card className="p-6 hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20">
              <div className="p-3 bg-gradient-primary rounded-xl w-fit mb-4">
                <BarChart3 className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-card-foreground">Smart Analytics</h3>
              <p className="text-muted-foreground">
                Get comprehensive reports, identify defaulters, and detect anomalies instantly
              </p>
            </Card>

            <Card className="p-6 hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20">
              <div className="p-3 bg-gradient-tier-elite rounded-xl w-fit mb-4">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-card-foreground">Gamified Experience</h3>
              <p className="text-muted-foreground">
                Students earn ranks from Ninja to Elite based on attendance and event participation
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
