"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterSocial from '@/components/sections/footer/FooterSocial';
import { ChefHat, UtensilsCrossed, Star, Trophy, Facebook, Instagram, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="large"
      sizing="medium"
      background="animatedAurora"
      cardStyle="layered-gradient"
      primaryButtonStyle="layered-depth"
      secondaryButtonStyle="layered"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple 
          brandName="Bella Italia"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Menu", id: "menu" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "testimonials" },
            { name: "Reserve", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit 
          title="Authentic Italian Dining Experience"
          description="Discover traditional Italian cuisine crafted with passion. From fresh pasta made daily to authentic recipes passed down through generations, we bring the flavors of Italy to your table."
          tag="Est. 2015"
          tagIcon={ChefHat}
          buttons={[
            { text: "Reserve Table", href: "contact" },
            { text: "View Menu", href: "menu" }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764061370793-no61bhav.jpg"
          imageAlt="Elegant Italian restaurant dining room"
          imagePosition="right"
        />
      </div>

      <div id="menu" data-section="menu">
        <FeatureCardThree 
          title="Our Signature Menu"
          description="Experience the finest Italian dishes prepared with authentic recipes and the freshest ingredients imported directly from Italy"
          tag="Specialties"
          tagIcon={UtensilsCrossed}
          features={[
            {
              id: "01",
              title: "Fresh Pasta",
              description: "Handmade fresh pasta prepared daily using traditional methods. Served with classic sauces like bolognese, carbonara, and pesto.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764061371489-v4bjuhfi.jpg",
              imageAlt: "Fresh handmade pasta dish"
            },
            {
              id: "02",
              title: "Risotto Milanese",
              description: "Creamy saffron-infused risotto, a Milanese tradition. Rich, buttery, and perfectly balanced with aged Parmigiano-Reggiano.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764061372375-sxtzk5cb.jpg",
              imageAlt: "Creamy risotto Milanese"
            },
            {
              id: "03",
              title: "Bruschetta al Pomodoro",
              description: "Toasted bread topped with fresh tomatoes, basil, garlic, and extra virgin olive oil. A timeless Italian appetizer.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764061374205-cwy44zqz.jpg",
              imageAlt: "Traditional bruschetta appetizer"
            },
            {
              id: "04",
              title: "Tiramisu",
              description: "Our signature dessert made with mascarpone, espresso, and cocoa. A perfect end to your Italian dining experience.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764061373483-q8amplu0.jpg",
              imageAlt: "Traditional tiramisu dessert"
            }
          ]}
          gridVariant="four-items-2x2-equal-grid"
          textboxLayout="default"
          animationType="slide-up"
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout 
          title="For over a decade, Bella Italia has been serving authentic Italian cuisine to our beloved community. Our commitment to quality, tradition, and warm hospitality makes every dining experience memorable. We believe that great food brings people together."
          buttons={[
            { text: "Our Story", href: "#" },
            { text: "Visit Us", href: "contact" }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne 
          title="What Our Guests Say"
          description="Hear from diners who have experienced authentic Italian hospitality at Bella Italia"
          tag="Reviews"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",
              name: "Maria Rossi",
              role: "Food Critic",
              company: "Italian Culinary Review",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764061375717-siaiau47.jpg",
              imageAlt: "Maria Rossi"
            },
            {
              id: "2",
              name: "Giovanni Marco",
              role: "Restaurant Owner",
              company: "Marco's Fine Dining",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764061376447-fezqqouc.jpg",
              imageAlt: "Giovanni Marco"
            },
            {
              id: "3",
              name: "Lucia Bianchi",
              role: "Chef",
              company: "Culinary Institute",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764061378766-8q7z5keu.jpg",
              imageAlt: "Lucia Bianchi"
            },
            {
              id: "4",
              name: "Antonio Russo",
              role: "Restaurant Manager",
              company: "Fine Dining Group",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764061379303-8ep7yrt5.jpg",
              imageAlt: "Antonio Russo"
            },
            {
              id: "5",
              name: "Francesca Moretti",
              role: "Food Blogger",
              company: "Taste of Italy",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764061380102-fywklo97.jpg",
              imageAlt: "Francesca Moretti"
            },
            {
              id: "6",
              name: "Roberto Colombo",
              role: "Sommelier",
              company: "Wine & Dine Club",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764061380781-f7x8zyr7.jpg",
              imageAlt: "Roberto Colombo"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          textboxLayout="default"
          animationType="slide-up"
        />
      </div>

      <div id="awards" data-section="awards">
        <SocialProofOne 
          title="Award-Winning Excellence"
          description="Recognized and celebrated by leading culinary organizations and dining guides"
          tag="Recognition"
          tagIcon={Trophy}
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764061381420-w372kzfd.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764061382164-aqd8c2df.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764061382826-wwz9e4l2.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764061383469-z89qg6jl.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764061384234-c4ykpdlo.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764061384761-ck14qaj1.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764061385547-tuon6fcn.jpg"
          ]}
          textboxLayout="default"
          speed={40}
          showCard={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm 
          title="Reserve Your Table"
          description="Join us for an unforgettable Italian dining experience. Book your reservation today."
          inputs={[
            { name: "name", type: "text", placeholder: "Full Name", required: true },
            { name: "email", type: "email", placeholder: "Email Address", required: true },
            { name: "phone", type: "tel", placeholder: "Phone Number", required: true },
            { name: "guests", type: "number", placeholder: "Number of Guests", required: true }
          ]}
          textarea={{
            name: "message",
            placeholder: "Special requests or dietary preferences",
            rows: 4,
            required: false
          }}
          buttonText="Reserve Now"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSocial 
          logoText="Bella Italia"
          columns={[
            {
              title: "Restaurant",
              items: [
                { label: "About Us", href: "about" },
                { label: "Our Menu", href: "menu" },
                { label: "Reservations", href: "contact" }
              ]
            },
            {
              title: "Contact",
              items: [
                { label: "Phone: (555) 123-4567", href: "#" },
                { label: "Email: info@bellaitalia.com", href: "#" },
                { label: "Address: 123 Italian Way, City, State", href: "#" }
              ]
            },
            {
              title: "Hours",
              items: [
                { label: "Mon-Thu: 5PM - 10PM", href: "#" },
                { label: "Fri-Sat: 5PM - 11PM", href: "#" },
                { label: "Sunday: 5PM - 9PM", href: "#" }
              ]
            }
          ]}
          socialLinks={[
            { icon: Facebook, href: "https://facebook.com", ariaLabel: "Visit our Facebook page" },
            { icon: Instagram, href: "https://instagram.com", ariaLabel: "Follow us on Instagram" },
            { icon: Twitter, href: "https://twitter.com", ariaLabel: "Follow us on Twitter" }
          ]}
          copyrightText="© Bella Italia, 2025. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}