import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Star, Globe, TrendingUp, Users, MessageCircle, Package, Check } from "lucide-react";

export function Home() {
  const [activeTab, setActiveTab] = useState("website");

  const brands = [
    "Amazon", "Flipkart", "Myntra", "Shopify", "Meesho", "Swiggy", "Zomato", "PayTM",
    "Amazon", "Flipkart", "Myntra", "Shopify", "Meesho", "Swiggy", "Zomato", "PayTM"
  ];

  const features = [
    {
      icon: <Users className="w-12 h-12 text-[#5b4ef9]" />,
      title: "Win-Win Partnerships",
      description: "We only succeed when you succeed. Our profit-sharing model aligns our interests with yours."
    },
    {
      icon: <Package className="w-12 h-12 text-[#5b4ef9]" />,
      title: "All-In-One Platform",
      description: "Everything you need from website to shipping in one integrated solution."
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-[#5b4ef9]" />,
      title: "Profit-Focused Approach",
      description: "Every feature and service is designed to maximize your bottom line profitability."
    }
  ];

  const offerings = {
    website: {
      title: "Professional Website",
      description: "Beautiful, fast, and mobile-responsive websites that convert visitors into customers.",
      features: ["Custom Design", "SEO Optimized", "Mobile Responsive", "Fast Loading"]
    },
    marketing: {
      title: "Digital Marketing",
      description: "Data-driven marketing campaigns across all channels to reach your target audience.",
      features: ["Social Media", "Google Ads", "Content Marketing", "Email Campaigns"]
    },
    conversion: {
      title: "Conversion Optimization",
      description: "Maximize your ROI with advanced analytics and conversion rate optimization.",
      features: ["A/B Testing", "Analytics", "Heat Mapping", "User Tracking"]
    },
    whatsapp: {
      title: "WhatsApp Business",
      description: "Automate customer support and sales through WhatsApp integration.",
      features: ["Auto Replies", "Catalog", "Payments", "Broadcasting"]
    },
    shipping: {
      title: "Shipping Solutions",
      description: "Integrated logistics and shipping management for seamless order fulfillment.",
      features: ["Multi-Courier", "Live Tracking", "Rate Comparison", "Easy Returns"]
    }
  };

  const timeline = [
    {
      phase: "Phase 1: Discovery",
      title: "Understanding Your Business",
      description: "We deep-dive into your business model, goals, and challenges.",
      gradient: false
    },
    {
      phase: "Phase 2: Strategy",
      title: "Custom Solution Design",
      description: "Creating a tailored roadmap for your digital transformation.",
      gradient: false
    },
    {
      phase: "Phase 3: Implementation",
      title: "Launch & Scale",
      description: "Rapid deployment with continuous optimization and scaling.",
      gradient: true
    },
    {
      phase: "Phase 4: Growth",
      title: "Ongoing Partnership",
      description: "Long-term support and growth initiatives to maximize profits.",
      gradient: false
    }
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "₹0",
      highlight: true,
      features: ["Website Setup", "Basic SEO", "WhatsApp Integration", "Email Support", "Revenue Share: 5%"]
    },
    {
      name: "Growth",
      price: "₹9,999",
      highlight: false,
      features: ["Everything in Starter", "Marketing Campaigns", "Conversion Optimization", "Priority Support", "Revenue Share: 3%"]
    },
    {
      name: "Scale",
      price: "₹24,999",
      highlight: false,
      features: ["Everything in Growth", "Dedicated Manager", "Custom Integrations", "24/7 Support", "Revenue Share: 2%"]
    },
    {
      name: "Enterprise",
      price: "Custom",
      highlight: false,
      features: ["Everything in Scale", "White Label Solutions", "API Access", "Custom Development", "Revenue Share: Negotiable"]
    }
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      company: "Kumar Electronics",
      rating: 5,
      text: "KarobarOne helped us 3x our online revenue in just 6 months. Their profit-sharing model means they're always working to help us succeed."
    },
    {
      name: "Priya Sharma",
      company: "Sharma Textiles",
      rating: 5,
      text: "The all-in-one platform saved us from juggling multiple vendors. Everything from website to shipping works seamlessly together."
    },
    {
      name: "Amit Patel",
      company: "Patel Foods",
      rating: 5,
      text: "Starting with zero subscription fee was a game-changer for our small business. Now we're scaling rapidly with their support."
    }
  ];

  const jobs = [
    {
      title: "Senior Full Stack Developer",
      location: "Mumbai / Remote",
      type: "Full-time",
      department: "Engineering"
    },
    {
      title: "Digital Marketing Manager",
      location: "Bangalore / Remote",
      type: "Full-time",
      department: "Marketing"
    },
    {
      title: "Product Designer",
      location: "Delhi / Remote",
      type: "Full-time",
      department: "Design"
    },
    {
      title: "Customer Success Manager",
      location: "Remote",
      type: "Full-time",
      department: "Customer Success"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section id="home" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Grow Your Business Profitably
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              End-to-end digital solutions with zero upfront cost. We grow when you grow.
            </p>
            <Button size="lg" style={{ backgroundColor: '#5b4ef9' }} className="hover:opacity-90">
              Get Started Today
            </Button>
          </div>
          
          <Card className="p-8 max-w-4xl mx-auto shadow-2xl">
            <div className="aspect-video bg-gradient-to-br from-[#5b4ef9] to-[#7c6fff] rounded-lg flex items-center justify-center">
              <div className="text-white text-center">
                <div className="text-6xl mb-4">📊</div>
                <h3 className="text-2xl font-bold">Your Dashboard</h3>
                <p className="text-white/80 mt-2">Real-time analytics & insights</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Social Proof - Infinite Marquee */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <h2 className="text-center text-gray-600">Trusted by businesses selling on</h2>
        </div>
        <div className="overflow-hidden">
          <div className="flex animate-marquee">
            {brands.map((brand, index) => (
              <div key={index} className="flex-shrink-0 mx-8 text-2xl font-bold text-gray-400">
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="about" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Why Choose KarobarOne?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Offerings Section */}
      <section id="offerings" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Our Offerings</h2>
          
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-5 mb-8">
              <TabsTrigger value="website">Website</TabsTrigger>
              <TabsTrigger value="marketing">Marketing</TabsTrigger>
              <TabsTrigger value="conversion">Conversion</TabsTrigger>
              <TabsTrigger value="whatsapp">WhatsApp</TabsTrigger>
              <TabsTrigger value="shipping">Shipping</TabsTrigger>
            </TabsList>
            
            {Object.entries(offerings).map(([key, offering]) => (
              <TabsContent key={key} value={key}>
                <Card className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{offering.title}</h3>
                  <p className="text-gray-600 mb-6">{offering.description}</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    {offering.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-[#5b4ef9]" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Our Process</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {timeline.map((phase, index) => (
              <Card 
                key={index} 
                className={`p-8 ${phase.gradient ? 'bg-gradient-to-br from-[#5b4ef9] to-[#7c6fff] text-white' : ''}`}
              >
                <div className={`text-sm font-semibold mb-2 ${phase.gradient ? 'text-white/80' : 'text-[#5b4ef9]'}`}>
                  {phase.phase}
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${phase.gradient ? 'text-white' : 'text-gray-900'}`}>
                  {phase.title}
                </h3>
                <p className={phase.gradient ? 'text-white/90' : 'text-gray-600'}>
                  {phase.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">Simple, Transparent Pricing</h2>
          <p className="text-center text-xl text-gray-600 mb-12">Start with ₹0 subscription fee</p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card 
                key={index} 
                className={`p-8 ${plan.highlight ? 'border-2 border-[#5b4ef9] shadow-xl' : ''}`}
              >
                {plan.highlight && (
                  <div className="inline-block px-3 py-1 bg-[#5b4ef9] text-white text-sm rounded-full mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  {plan.price !== "Custom" && <span className="text-gray-600">/month</span>}
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-[#5b4ef9] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className="w-full" 
                  style={{ backgroundColor: plan.highlight ? '#5b4ef9' : 'white' }}
                  variant={plan.highlight ? "default" : "outline"}
                >
                  Get Started
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">What Our Clients Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#5b4ef9] text-[#5b4ef9]" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.company}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Latest from Our Blog</h2>
          
          {/* Featured Article */}
          <Card className="p-8 mb-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="aspect-video bg-gradient-to-br from-[#5b4ef9] to-[#7c6fff] rounded-lg"></div>
              <div className="flex flex-col justify-center">
                <div className="text-sm text-[#5b4ef9] font-semibold mb-2">FEATURED</div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  10 Proven Strategies to Double Your E-commerce Revenue
                </h3>
                <p className="text-gray-600 mb-4">
                  Learn the exact tactics our successful clients used to dramatically increase their online sales and profitability.
                </p>
                <Button variant="outline">Read More</Button>
              </div>
            </div>
          </Card>

          {/* Latest Articles */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "WhatsApp Business: The Ultimate Guide",
                excerpt: "Everything you need to know about using WhatsApp for customer engagement.",
                date: "May 20, 2026"
              },
              {
                title: "SEO Tips for Small Businesses",
                excerpt: "Rank higher on Google without breaking the bank.",
                date: "May 18, 2026"
              },
              {
                title: "Shipping & Logistics Made Simple",
                excerpt: "How to choose the right shipping partner for your business.",
                date: "May 15, 2026"
              }
            ].map((article, index) => (
              <Card key={index} className="p-8">
                <div className="aspect-video bg-gray-200 rounded-lg mb-4"></div>
                <div className="text-sm text-gray-500 mb-2">{article.date}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{article.title}</h3>
                <p className="text-gray-600 mb-4">{article.excerpt}</p>
                <Button variant="link" className="p-0 text-[#5b4ef9]">Read More →</Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section id="careers" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Career Banner */}
          <Card className="p-8 mb-8 bg-gradient-to-r from-[#5b4ef9] to-[#7c6fff] text-white">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold mb-4">Join Our Team</h2>
              <p className="text-xl text-white/90">
                We're looking for talented individuals who are passionate about helping businesses grow.
              </p>
            </div>
          </Card>

          {/* Job Listings */}
          <div className="grid md:grid-cols-2 gap-8">
            {jobs.map((job, index) => (
              <Card key={index} className="p-8 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h3>
                    <div className="text-gray-600 mb-1">{job.location}</div>
                  </div>
                  <span className="px-3 py-1 bg-[#5b4ef9]/10 text-[#5b4ef9] text-sm rounded-full">
                    {job.type}
                  </span>
                </div>
                <div className="text-sm text-gray-500 mb-4">{job.department}</div>
                <Button style={{ backgroundColor: '#5b4ef9' }} className="hover:opacity-90">
                  Apply Now
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
