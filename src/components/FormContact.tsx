// Enhanced by AI on 2025-08-07T20:34:34.136Z
// Section: contact
// Category: contact

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Mail, 
  Phone, 
  Code,
  Send,
  MessageSquare,
  Users,
  Headphones,
  Database,
  Layout,
  Shield,
  Cloud,
  Smartphone,
  LineChart
} from "lucide-react"
import Link from "next/link"

export default function HomeContent() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const contactMethods = [
    {
      icon: Mail,
      title: "Email Me",
      description: "Get in touch via email",
      contact: "alex@techsolutions.dev",
      action: "Send Email"
    },
    {
      icon: Phone,
      title: "Call Me",
      description: "Direct line for clients",
      contact: "+1 (555) 234-5678",
      action: "Call Now"
    },
    {
      icon: MessageSquare,
      title: "Schedule a Call",
      description: "Book a consultation",
      contact: "Available Mon-Fri",
      action: "Book Time"
    }
  ]

  const services = [
    {
      icon: Code,
      title: "Custom Web Development",
      description: "Tailored websites and web applications built with modern frameworks like React, Next.js, and Vue."
    },
    {
      icon: Database,
      title: "Database Design & Optimization",
      description: "Efficient database architecture, migration, and performance tuning for SQL and NoSQL solutions."
    },
    {
      icon: Layout,
      title: "UI/UX Implementation",
      description: "Pixel-perfect implementation of designs with responsive layouts and smooth interactions."
    },
    {
      icon: Shield,
      title: "Security Audits",
      description: "Comprehensive security reviews to identify and fix vulnerabilities in your applications."
    },
    {
      icon: Cloud,
      title: "Cloud Infrastructure",
      description: "Setup and optimization of AWS, Azure, or GCP environments with CI/CD pipelines."
    },
    {
      icon: Smartphone,
      title: "API Development",
      description: "RESTful and GraphQL API design and implementation for seamless integration."
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-b from-background via-background to-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4 px-4 py-2">
              IT Solutions Expert
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Transforming Ideas Into
              <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Digital Reality
              </span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Independent IT consultant specializing in custom software development, 
              cloud solutions, and technical architecture for businesses of all sizes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-base py-6 px-8 group">
                Discuss Your Project
                <Send className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="text-base py-6 px-8">
                View My Services
              </Button>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16">
            <Card className="border-border/50 bg-background/50 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="font-bold text-3xl text-primary mb-2">10+</div>
                <p className="text-muted-foreground">Years of Experience</p>
              </CardContent>
            </Card>
            <Card className="border-border/50 bg-background/50 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="font-bold text-3xl text-primary mb-2">150+</div>
                <p className="text-muted-foreground">Projects Completed</p>
              </CardContent>
            </Card>
            <Card className="border-border/50 bg-background/50 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="font-bold text-3xl text-primary mb-2">98%</div>
                <p className="text-muted-foreground">Client Satisfaction</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4 px-4 py-2">
              Services
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Expert Solutions for
              <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Modern Businesses
              </span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Specialized IT services tailored to your business needs, from development
              to infrastructure and everything in between.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card key={index} className="border-border/50 hover:border-primary/20 transition-colors group">
                  <CardContent className="p-8">
                    <div className="size-14 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors mb-6">
                      <Icon className="size-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
          
          <div className="text-center mt-12">
            <Button size="lg" variant="outline" className="text-base py-6 px-8">
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-gradient-to-b from-background to-muted/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="outline" className="mb-4 px-4 py-2">
              Contact
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Ready to
              <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Start Your Project?
              </span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Let's discuss how I can help bring your ideas to life. Reach out for a free consultation
              and project estimate.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {/* Contact Form */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Send className="size-6 text-primary" />
                  Send a Message
                </CardTitle>
                <CardDescription>
                  Fill out the form below and I'll get back to you within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                        placeholder="Your Name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium mb-2">
                      Company (Optional)
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="Your Company Name"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Project Details *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                      placeholder="Tell me about your project, timeline, and goals..."
                    />
                  </div>

                  <Button type="submit" className="w-full text-base py-6 group">
                    Send Message
                    <Send className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Quick Contact Methods */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold flex items-center gap-2">
                  <Headphones className="size-5 text-primary" />
                  Get in Touch
                </h3>
                <div className="grid gap-4">
                  {contactMethods.map((method, index) => {
                    const Icon = method.icon
                    return (
                      <Card key={index} className="border-border/50 hover:border-primary/20 transition-colors cursor-pointer group">
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                              <Icon className="size-6 text-primary" />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold mb-1">{method.title}</h4>
                              <p className="text-sm text-muted-foreground mb-2">{method.description}</p>
                              <p className="font-medium text-primary">{method.contact}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </div>

              {/* Testimonial */}
              <Card className="border-border/50">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                    <Users className="size-5 text-primary" />
                    Client Testimonial
                  </h3>
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/10 mb-4">
                    <p className="italic text-muted-foreground">
                      "Alex delivered our project ahead of schedule and exceeded all expectations. 
                      The custom solution he built has significantly improved our workflow efficiency 
                      and reduced operational costs by 30%."
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="font-semibold text-primary">JD</span>
                    </div>
                    <div>
                      <p className="font-medium">Jane Doe</p>
                      <p className="text-sm text-muted-foreground">CTO, TechCorp Inc.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Availability */}
              <Card className="border-border/50">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                    <LineChart className="size-5 text-primary" />
                    Current Availability
                  </h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="size-3 rounded-full bg-green-500"></div>
                      <span>Available for small to medium projects</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="size-3 rounded-full bg-yellow-500"></div>
                      <span>Limited availability for large projects</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="size-3 rounded-full bg-primary"></div>
                      <span>Consulting slots open on Tuesdays and Thursdays</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}