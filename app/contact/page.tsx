import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { SectionHeader } from "@/components/section-header"
import { ContactForm } from "@/components/contact-form"
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react"

export const metadata = {
  title: "Contact Us | MMGurukkals Ayurvedic Clinic",
  description:
    "Get in touch with our clinic. Contact us for appointments, inquiries, or to learn more about our services.",
}

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <HeroSection
        title="Get In Touch"
        subtitle="Contact Us"
        description="We'd love to hear from you. Reach out to us with any questions or to book an appointment."
      />

      {/* Contact Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Contact Info Cards */}
            {[
              {
                icon: Phone,
                title: "Phone",
                content: "+1 (234) 567-890",
                description: "Call us during business hours",
              },
              {
                icon: Mail,
                title: "Email",
                content: "info@mmgurukkals.com",
                description: "We reply within 24 hours",
              },
              {
                icon: MapPin,
                title: "Location",
                content: "123 Wellness Street",
                description: "Healing City, HC 12345",
              },
            ].map((item, idx) => {
              const IconComponent = item.icon
              return (
                <div key={idx} className="bg-muted p-8 rounded-lg border border-border/50 text-center">
                  <div className="flex justify-center mb-4">
                    <IconComponent className="text-primary" size={32} />
                  </div>
                  <h3 className="font-serif font-bold text-lg mb-2">{item.title}</h3>
                  <p className="font-semibold text-primary mb-2">{item.content}</p>
                  <p className="text-sm text-foreground/70">{item.description}</p>
                </div>
              )
            })}
          </div>

          {/* Contact Form & Map */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <SectionHeader subtitle="Send us a Message" title="Contact Form" centered={false} />
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>

            {/* Map & Hours */}
            <div>
              <div className="bg-muted rounded-lg overflow-hidden border border-border/50 h-96 mb-8">
                <iframe
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1234567890123!2d-74.0060!3d40.7128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzAuMjczNjks0wrCrjI5MDMuNDI5Ng!5e0!3m2!1sen!2sus!4v1234567890"
                  allowFullScreen
                  loading="lazy"
                />
              </div>

              <div className="bg-primary text-primary-foreground p-8 rounded-lg">
                <h3 className="font-serif text-2xl font-bold mb-6">Business Hours</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Saturday</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MessageCircle size={48} className="mx-auto mb-4 text-accent" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">Quick Chat on WhatsApp</h2>
          <p className="text-foreground/70 text-lg mb-8">
            Send us a message on WhatsApp for faster response times and quick inquiries.
          </p>
          <a
            href="https://wa.me/1234567890"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition"
          >
            <MessageCircle size={20} />
            Chat on WhatsApp
          </a>
        </div>
      </section>

      <Footer />
    </>
  )
}
