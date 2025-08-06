import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Users, Zap, Shield, Clock, Headphones, DollarSign, Code, MessageCircle } from 'lucide-react'
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">W</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              The World SMM
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <Link href="#services" className="text-gray-600 hover:text-blue-600 transition-colors">
              Services
            </Link>
            <Link href="#why-us" className="text-gray-600 hover:text-blue-600 transition-colors">
              Why Us
            </Link>
            <Link href="#testimonials" className="text-gray-600 hover:text-blue-600 transition-colors">
              Reviews
            </Link>
            <Button asChild>
              <Link href="https://theworldsmm.com/" target="_blank" rel="noopener noreferrer">
                Visit Website
              </Link>
            </Button>
          </div>
          <div className="flex md:hidden">
            <Button asChild size="sm">
              <Link href="https://theworldsmm.com/" target="_blank" rel="noopener noreferrer">
                Visit Website
              </Link>
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <Badge className="mb-6 bg-blue-100 text-blue-800 hover:bg-blue-100">
            #1 SMM Panel Worldwide
          </Badge>
          <Badge className="mb-2 bg-green-100 text-green-800 hover:bg-green-100">
            ✅ No Registration Required
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            The World SMM
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Grow Your Social Presence Instantly
          </p>
          <p className="text-lg text-gray-500 mb-10 max-w-3xl mx-auto">
            Boost your social media presence with our reliable, fast, and affordable SMM services. 
            Get real followers, views, likes, and engagement across all major platforms.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-6" asChild>
              <Link href="https://theworldsmm.com/" target="_blank" rel="noopener noreferrer">
                Visit Website
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6" asChild>
              <Link href="https://theworldsmm.com/services" target="_blank" rel="noopener noreferrer">
                View Services
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Key Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive social media marketing solutions for all major platforms
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: "📸", title: "Instagram", services: ["Followers", "Likes", "Views", "Comments"] },
            { icon: "🎥", title: "YouTube", services: ["Views", "Subscribers", "Likes", "Watch Time"] },
            { icon: "📘", title: "Facebook", services: ["Page Likes", "Post Likes", "Followers", "Shares"] },
            { icon: "✈️", title: "Telegram", services: ["Members", "Views", "Reactions", "Subscribers"] },
          ].map((platform, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow border-0 bg-white/70 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">{platform.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{platform.title}</h3>
                <ul className="space-y-2">
                  {platform.services.map((service, idx) => (
                    <li key={idx} className="text-gray-600">{service}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-us" className="bg-gradient-to-r from-blue-600 to-purple-600 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Why Choose The World SMM?</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              We provide the best SMM services with unmatched quality and support
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Zap, title: "Fast Delivery", desc: "Lightning-fast service delivery within minutes" },
              { icon: Headphones, title: "24/7 Support", desc: "Round-the-clock customer support team" },
              { icon: DollarSign, title: "Cheapest Rates", desc: "Most competitive prices in the market" },
              { icon: Code, title: "API Support", desc: "Full API integration for developers" },
            ].map((feature, index) => (
              <div key={index} className="text-center text-white">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-blue-100">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">What Our Customers Say</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust The World SMM
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Sarah Johnson",
              role: "Content Creator",
              content: "Amazing service! My Instagram followers grew by 10K in just one week. Highly recommended!",
              rating: 5
            },
            {
              name: "Mike Chen",
              role: "Business Owner",
              content: "The World SMM helped boost my business page engagement significantly. Great customer support too!",
              rating: 5
            },
            {
              name: "Emma Davis",
              role: "Influencer",
              content: "Fast, reliable, and affordable. I've been using their services for months with excellent results.",
              rating: 5
            }
          ].map((testimonial, index) => (
            <Card key={index} className="border-0 bg-white/70 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Start Your Growth Journey Today
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers and boost your social media presence with The World SMM
          </p>
          <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 text-lg px-8 py-6" asChild>
            <Link href="https://theworldsmm.com/" target="_blank" rel="noopener noreferrer">
              Get Started Now
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">W</span>
                </div>
                <span className="text-xl font-bold">The World SMM</span>
              </div>
              <p className="text-gray-400">
                Your trusted partner for social media growth and engagement.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Instagram Services</li>
                <li>YouTube Services</li>
                <li>Facebook Services</li>
                <li>Telegram Services</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>24/7 Customer Support</li>
                <li>API Documentation</li>
                <li>FAQ</li>
                <li>Contact Us</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li>About Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Refund Policy</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 The World SMM. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Link
          href="https://wa.me/919619342872?text=Hi,%20I'm%20interested%20in%20your%20SMM%20services."
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center"
        >
          <MessageCircle className="w-6 h-6" />
        </Link>
      </div>
    </div>
  )
}
