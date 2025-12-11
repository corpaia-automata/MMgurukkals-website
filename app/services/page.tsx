import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { SectionHeader } from "@/components/section-header"
import { ServiceCard } from "@/components/service-card"
import { Button } from "@/components/ui/button"
import { services } from "@/data/services"

export const metadata = {
  title: "Services | MMGurukkals Ayurvedic Clinic",
  description: "Explore our comprehensive range of Ayurvedic treatments and wellness services.",
}

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <HeroSection
        title="Our Services"
        subtitle="Comprehensive Wellness"
        description="Explore our full range of authentic Ayurvedic treatments designed for your well-being"
      />

      {/* All Services */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Treatment Options"
            title="Find Your Perfect Therapy"
            description="Each service is customized based on your unique constitution and health needs"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {services.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Service Features */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader subtitle="What to Expect" title="Quality Assurance in Every Treatment" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                title: "Professional Assessment",
                description:
                  "Every client receives a thorough consultation to determine their dosha and health needs before treatment begins.",
              },
              {
                title: "Authentic Therapies",
                description:
                  "We use only traditional Ayurvedic methods and genuine, certified organic materials in all treatments.",
              },
              {
                title: "Holistic Support",
                description:
                  "Beyond treatment, we provide dietary guidance, lifestyle recommendations, and follow-up care for lasting results.",
              },
            ].map((feature, idx) => (
              <div key={idx} className="bg-background p-8 rounded-lg border border-border/50">
                <div className="text-4xl mb-4">{["🎯", "🌿", "💚"][idx]}</div>
                <h3 className="font-serif text-xl font-bold text-primary mb-3">{feature.title}</h3>
                <p className="text-foreground/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Wellness Journey?</h2>
          <p className="text-lg mb-8 opacity-90">Book a consultation with one of our expert practitioners today.</p>
          <Button className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
            Schedule a Consultation
          </Button>
        </div>
      </section>

      <Footer />
    </>
  )
}
