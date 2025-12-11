import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { SectionHeader } from "@/components/section-header"
import { ServiceCard } from "@/components/service-card"
import { DoctorCard } from "@/components/doctor-card"
import { TestimonialCard } from "@/components/testimonial-card"
import { GalleryGrid } from "@/components/gallery-grid"
import { ProcessSteps } from "@/components/process-steps"
import { services, processSteps } from "@/data/services"
import { doctors } from "@/data/doctors"
import { testimonials } from "@/data/testimonials"
import { galleryImages } from "@/data/gallery"

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <HeroSection
        title="Instant Relief From Pain"
        subtitle="Welcome to MMGurukkals"
        description="Authentic Ayurvedic treatments for holistic wellness and natural pain relief"
        image="/ayurvedic-clinic-serene-wellness.jpg"
        cta={{ text: "Book a Consultation", href: "/contact" }}
      />

      {/* About Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96">
              <Image src="/ayurvedic-clinic-interior-wellness.jpg" alt="Clinic Interior" fill className="object-cover rounded-lg" />
            </div>
            <div>
              <SectionHeader subtitle="About Our Clinic" title="Your Wellness Journey Starts Here" centered={false} />
              <p className="text-foreground/70 mt-6 leading-relaxed mb-4">
                MMGurukkals is dedicated to bringing the ancient wisdom of Ayurveda to modern healthcare. With over 50
                years of combined expertise, our team of certified practitioners provides personalized treatments that
                address the root cause of pain and disease.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-6">
                We believe in the power of natural healing through traditional Ayurvedic therapies, herbal remedies, and
                lifestyle guidance. Our clinic environment is designed to promote relaxation and rejuvenation.
              </p>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Learn More About Us</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Why Choose Us"
            title="Excellence in Ayurvedic Care"
            description="We combine traditional knowledge with modern wellness practices"
          />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
            {[
              {
                icon: "✓",
                title: "Certified Practitioners",
                desc: "Expert Ayurvedic physicians with international credentials",
              },
              { icon: "🌿", title: "Pure Ingredients", desc: "Authentic organic herbs and oils from trusted sources" },
              { icon: "🎯", title: "Personalized Approach", desc: "Treatments customized to your unique constitution" },
              { icon: "⏱️", title: "Quick Results", desc: "Effective pain relief often felt after first session" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-background p-6 rounded-lg border border-border/50 hover:border-primary/50 transition-colors"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-serif font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-foreground/70 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Our Services"
            title="Comprehensive Ayurvedic Treatments"
            description="We offer a full range of traditional and modern Ayurvedic therapies"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {services.slice(0, 3).map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Our Process"
            title="Your Path to Wellness"
            description="From consultation to recovery, we guide you every step"
          />
          <div className="mt-12">
            <ProcessSteps steps={processSteps} />
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Our Experts"
            title="Meet Our Practitioners"
            description="Highly qualified Ayurvedic physicians dedicated to your health"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.id} {...doctor} />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Gallery"
            title="Experience Our Clinic"
            description="See our state-of-the-art facilities and healing environment"
          />
          <div className="mt-12">
            <GalleryGrid images={galleryImages} />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Testimonials"
            title="What Our Clients Say"
            description="Real stories from people who found relief and wellness"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Ready for Your Wellness Journey?</h2>
          <p className="text-lg mb-8 opacity-90">
            Book your consultation today and start your path to pain relief and holistic wellness.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              Book Appointment
            </Button>
            <Button
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
            >
              Call Us Now
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
