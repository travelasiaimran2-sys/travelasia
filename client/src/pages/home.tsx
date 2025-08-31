import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { insertContactSubmissionSchema } from "@shared/schema";
import type { InsertContactSubmission } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Plane, MapPin, Hotel, IdCard, Bus, Headphones, Globe, Star, Check, Mail, Clock, Menu, X } from "lucide-react";

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<InsertContactSubmission>({
    resolver: zodResolver(insertContactSubmissionSchema),
    defaultValues: {
      name: "",
      email: "",
      destination: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContactSubmission) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "Thank you for contacting us. We'll get back to you soon.",
      });
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        title: "Error sending message",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContactSubmission) => {
    contactMutation.mutate(data);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="bg-background text-foreground font-sans">
      {/* Navigation */}
      <nav className="bg-card shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary" data-testid="logo">Travel the World</h1>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <button
                  onClick={() => scrollToSection("home")}
                  className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
                  data-testid="nav-home"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
                  data-testid="nav-services"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
                  data-testid="nav-about"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
                  data-testid="nav-contact"
                >
                  Contact
                </button>
              </div>
            </div>
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-foreground hover:text-primary"
                data-testid="mobile-menu-toggle"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
          
          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-card border-t">
                <button
                  onClick={() => scrollToSection("home")}
                  className="block text-foreground hover:text-primary px-3 py-2 text-base font-medium w-full text-left"
                  data-testid="mobile-nav-home"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("services")}
                  className="block text-foreground hover:text-primary px-3 py-2 text-base font-medium w-full text-left"
                  data-testid="mobile-nav-services"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="block text-foreground hover:text-primary px-3 py-2 text-base font-medium w-full text-left"
                  data-testid="mobile-nav-about"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="block text-foreground hover:text-primary px-3 py-2 text-base font-medium w-full text-left"
                  data-testid="mobile-nav-contact"
                >
                  Contact
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-gradient text-primary-foreground relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="hero-title">
              Travel All Over the World
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto" data-testid="hero-description">
              Discover amazing destinations and create unforgettable memories with our expertly crafted travel experiences across Asia and beyond.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => scrollToSection("services")}
                className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 text-lg font-semibold"
                data-testid="button-explore-destinations"
              >
                Explore Destinations
              </Button>
              <Button
                onClick={() => scrollToSection("contact")}
                variant="outline"
                className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-3 text-lg font-semibold"
                data-testid="button-plan-trip"
              >
                Plan Your Trip
              </Button>
            </div>
          </div>
        </div>
        {/* Background decorative elements */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-20 left-10 text-6xl opacity-30">
            <Plane className="h-16 w-16" />
          </div>
          <div className="absolute bottom-20 right-10 text-6xl opacity-30">
            <MapPin className="h-16 w-16" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="services-title">
              Our Travel Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="services-description">
              We offer comprehensive travel solutions to make your journey seamless and memorable
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="service-card bg-card rounded-xl p-8 text-center shadow-lg" data-testid="service-destination-planning">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Destination Planning</h3>
              <p className="text-muted-foreground">Expert guidance for choosing the perfect destinations across Asia with detailed itineraries and local insights.</p>
            </Card>

            <Card className="service-card bg-card rounded-xl p-8 text-center shadow-lg" data-testid="service-accommodation">
              <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Hotel className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Accommodation Booking</h3>
              <p className="text-muted-foreground">Premium hotels, resorts, and unique stays carefully selected to match your preferences and budget.</p>
            </Card>

            <Card className="service-card bg-card rounded-xl p-8 text-center shadow-lg" data-testid="service-flights">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Plane className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Flight Arrangements</h3>
              <p className="text-muted-foreground">Convenient flight booking with competitive rates and flexible options for domestic and international travel.</p>
            </Card>

            <Card className="service-card bg-card rounded-xl p-8 text-center shadow-lg" data-testid="service-visa">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <IdCard className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Visa Assistance</h3>
              <p className="text-muted-foreground">Complete visa processing support and documentation guidance for hassle-free international travel.</p>
            </Card>

            <Card className="service-card bg-card rounded-xl p-8 text-center shadow-lg" data-testid="service-transportation">
              <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Bus className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Transportation</h3>
              <p className="text-muted-foreground">Reliable ground transportation including airport transfers, city tours, and inter-city travel arrangements.</p>
            </Card>

            <Card className="service-card bg-card rounded-xl p-8 text-center shadow-lg" data-testid="service-support">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Headphones className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Travel Support</h3>
              <p className="text-muted-foreground">Dedicated customer support throughout your journey with emergency assistance and travel guidance.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="about-title">
                Why Choose Travel the World?
              </h2>
              <p className="text-lg text-muted-foreground mb-6" data-testid="about-description">
                With years of experience in the travel industry, we specialize in creating exceptional travel experiences across Asia. Our team of travel experts ensures every detail of your journey is perfectly planned and executed.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start" data-testid="feature-expertise">
                  <div className="bg-primary/10 w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Expert Local Knowledge</h4>
                    <p className="text-muted-foreground">Deep understanding of Asian destinations and cultures</p>
                  </div>
                </div>
                
                <div className="flex items-start" data-testid="feature-personalized">
                  <div className="bg-primary/10 w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Personalized Service</h4>
                    <p className="text-muted-foreground">Tailored travel solutions for every budget and preference</p>
                  </div>
                </div>
                
                <div className="flex items-start" data-testid="feature-partners">
                  <div className="bg-primary/10 w-8 h-8 rounded-full flex items-center justify-center mr-4 mt-1">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Trusted Partners</h4>
                    <p className="text-muted-foreground">Strong relationships with hotels, airlines, and local operators</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Mountain landscape representing travel destinations" 
                className="rounded-xl shadow-2xl w-full h-auto"
                data-testid="about-image"
              />
              <Card className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-lg" data-testid="stats-card">
                <div className="flex items-center space-x-4">
                  <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center">
                    <Star className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">1000+ Happy Travelers</p>
                    <p className="text-sm text-muted-foreground">Excellent Reviews</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="contact-title">
              Get In Touch
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="contact-description">
              Ready to start your next adventure? Contact us today and let's plan your perfect trip
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold mb-6" data-testid="contact-info-title">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start" data-testid="contact-email">
                  <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Email</h4>
                    <p className="text-muted-foreground">travelasiaimran2@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-start" data-testid="contact-address">
                  <div className="bg-secondary/10 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                    <MapPin className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Address</h4>
                    <p className="text-muted-foreground">13-Cantt Fakhare Alam Road<br />Peshawar Sadder KPK</p>
                  </div>
                </div>
                
                <div className="flex items-start" data-testid="contact-hours">
                  <div className="bg-accent/10 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                    <Clock className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Business Hours</h4>
                    <p className="text-muted-foreground">Monday - Saturday: 9:00 AM - 6:00 PM<br />Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold mb-6" data-testid="contact-form-title">Send Us a Message</h3>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="contact-form">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Your full name"
                            {...field}
                            data-testid="input-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="your.email@example.com"
                            {...field}
                            data-testid="input-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="destination"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Interested Destination</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-destination">
                              <SelectValue placeholder="Select a destination" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="thailand">Thailand</SelectItem>
                            <SelectItem value="japan">Japan</SelectItem>
                            <SelectItem value="south-korea">South Korea</SelectItem>
                            <SelectItem value="malaysia">Malaysia</SelectItem>
                            <SelectItem value="singapore">Singapore</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea
                            rows={4}
                            placeholder="Tell us about your travel plans..."
                            {...field}
                            data-testid="textarea-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                    disabled={contactMutation.isPending}
                    data-testid="button-submit"
                  >
                    {contactMutation.isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-2xl font-bold mb-4" data-testid="footer-brand">Travel the World</h3>
              <p className="text-primary-foreground/80 mb-4 max-w-md" data-testid="footer-description">
                Your trusted partner for exploring the beautiful destinations worldwide. We create unforgettable travel experiences with professional service and local expertise.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4" data-testid="footer-links-title">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => scrollToSection("home")}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                    data-testid="footer-link-home"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("services")}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                    data-testid="footer-link-services"
                  >
                    Services
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("about")}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                    data-testid="footer-link-about"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("contact")}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                    data-testid="footer-link-contact"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4" data-testid="footer-contact-title">Contact Info</h4>
              <div className="space-y-2 text-primary-foreground/80">
                <p className="flex items-center" data-testid="footer-email">
                  <Mail className="h-4 w-4 mr-2" />
                  travelasiaimran2@gmail.com
                </p>
                <p className="flex items-start" data-testid="footer-address">
                  <MapPin className="h-4 w-4 mr-2 mt-1" />
                  <span>13-Cantt Fakhare Alam Road<br />Peshawar Sadder KPK</span>
                </p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
            <p className="text-primary-foreground/80" data-testid="footer-copyright">
              © 2024 Travel the World. All rights reserved. | Professional Travel Services Worldwide
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
