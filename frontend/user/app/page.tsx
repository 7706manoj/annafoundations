
"use client";
import Image from "next/image";
import { useState, useEffect, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
  Send,
  HeartHandshake,
  HandHeart,
  BookOpen,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const services = [
  {
    title: "Food Distribution",
    slug: "food-distribution",
    verse: "Isaiah 58:10",
    description:
      "Sharing food and essential supplies with people facing hardship.",
    icon: "♡",
  },
  {
    title: "Orphans & Children",
    slug: "orphans-children",
    verse: "James 1:27",
    description:
      "Promoting the care, education, dignity, and well-being of children.",
    icon: "♧",
  },
  {
    title: "Widows & Families",
    slug: "widows-families",
    verse: "James 1:27",
    description:
      "Offering compassionate support to widows and vulnerable families.",
    icon: "♡",
  },
  {
    title: "Elderly Care",
    slug: "elderly-care",
    verse: "Matthew 25:36",
    description:
      "Encouraging care, companionship, and respect for older people.",
    icon: "✧",
  },
  {
    title: "Medical Assistance",
    slug: "medical-assistance",
    verse: "Matthew 25:36",
    description:
      "Supporting compassionate care for people facing illness and hardship.",
    icon: "✚",
  },
  {
    title: "Community Support",
    slug: "community-support",
    verse: "Galatians 6:10",
    description:
      "Doing good and supporting people in need without discrimination.",
    icon: "♧",
  },
];


const scriptures = [
  {
    verse:
      "Whoever is kind to the poor lends to the LORD, and he will reward them for what they have done.",
    reference: "Proverbs 19:17",
  },
  {
    verse:
      "Therefore, as we have opportunity, let us do good to all people, especially to those who belong to the family of believers.",
    reference: "Galatians 6:10",
  },
  {
    verse: "Rather, serve one another humbly in love.",
    reference: "Galatians 5:13",
  },
  {
    verse:
      "In the same way, faith by itself, if it is not accompanied by action, is dead.",
    reference: "James 2:17",
  },
];

// Replace the placeholder names with the real names.
// Put each person's photo in public/images using the matching filename.
const leaders = [
  {
    name: "Dr. GARLAPATI NARAYANA",
    role: "Founder/Chairman of Trust",
    image: "/images/founder.png",
  },

  {
    name: "Mr. GUDISA NARASIMHA RAO",
    role: "Trustee/Vice Chairman",
    image: "/images/vice-chairman.png",
  },
  {
    name: "Mrs. GARLAPATI PRAMEELA ",
    role: "Trustee/Treasurer",
    image: "/images/treasurer.png",
  },
   {
    name: "Mrs. Shaik Saidabee ",
    role: "Trustee",
    image: "/images/Trustee.png",
  },
];
type GalleryPhoto = {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  category: string;
  media_type: "image" | "video";
};
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryPhotos, setGalleryPhotos] = useState<GalleryPhoto[]>([]);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
const [galleryLoading, setGalleryLoading] = useState(true);
const [galleryError, setGalleryError] = useState("");
const adminLoginUrl =
  process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:3001/login";
const [contactForm, setContactForm] = useState({
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
});

const [contactStatus, setContactStatus] = useState("");
const [contactSubmitting, setContactSubmitting] = useState(false);

async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  setContactStatus("");
  setContactSubmitting(true);

  const submittedContact = {
    name: contactForm.name.trim(),
    email: contactForm.email.trim(),
    phone: contactForm.phone.trim(),
    subject: contactForm.subject.trim(),
    message: contactForm.message.trim(),
  };

  const supabase = createClient();

  const { error } = await supabase
    .from("contact_messages")
    .insert({
      name: submittedContact.name,
      email: submittedContact.email,
      phone: submittedContact.phone || null,
      subject: submittedContact.subject || null,
      message: submittedContact.message,
    });

  if (error) {
    console.error("Contact submission failed:", error);
    setContactStatus("Unable to submit your message. Please try again.");
    setContactSubmitting(false);
    return;
  }

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(submittedContact),
    });

    if (!response.ok) {
      console.error("Email notification could not be sent.");
    }
  } catch (emailError) {
    console.error("Email notification error:", emailError);
  }

  setContactStatus(
    "Thank you! Your message has been submitted successfully."
  );

  setContactForm({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  setContactSubmitting(false);
}

useEffect(() => {
  const supabase = createClient();
  let isMounted = true;

  async function loadGallery() {
    const { data, error } = await supabase
      .from("gallery")
.select("id, title, description, image_url, category, media_type")
      .eq("is_published", true)
      .order("created_at", { ascending: false });

    if (!isMounted) return;

    if (error) {
      console.error("Gallery loading error:", error);
      setGalleryError("Unable to load gallery photos.");
    } else {
      setGalleryPhotos(data ?? []);
    }

    setGalleryLoading(false);
  }

  loadGallery();

  return () => {
    isMounted = false;
  };
}, []);

  return (
    <main id="home">
  
<Navbar />


      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">FAITH · COMPASSION · SERVICE</p>
          <h1>Serving the Needy Is Serving Christ.</h1>

          <p className="hero-verse">
            “Truly I tell you, whatever you did for one of the least of these brothers and sisters of mine, you did for me.”
          </p>

          <p className="verse-reference">MATTHEW 25:40 · NIV</p>

          <p className="hero-description">
            ANNA FOUNDATIONS is dedicated to serving poor and needy
            people, orphans, widows, elderly people, and vulnerable
            communities with compassion, dignity, and Christian love.
          </p>

          <div className="hero-actions">
           <a className="button" href="#about">
  <HeartHandshake size={18} />
  Discover Our Mission
</a>
           <a className="button button-outline" href="#services">
  <HandHeart size={18} />
  Explore Our Work
</a>
          </div>

          <p className="registration">
            A commitment to love, care, and service to humanity.
          </p>
        </div>

        <div className="hero-image">
          <div className="image-message">
            <span>♡</span>
            <div>
              <strong>Love in Action</strong>
              <p>Faith expressed through service.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="principles">
        <article>
          <span className="principle-icon">♡</span>
          <div>
            <h3>Compassion</h3>
            <p>Care for people in need.</p>
          </div>
        </article>

        <article>
          <span className="principle-icon">✝</span>
          <div>
            <h3>Christian Values</h3>
            <p>Faith expressed through love.</p>
          </div>
        </article>

        <article>
          <span className="principle-icon">♧</span>
          <div>
            <h3>Human Dignity</h3>
            <p>Respect for every person.</p>
          </div>
        </article>

        <article>
          <span className="principle-icon">✧</span>
          <div>
            <h3>Hope for All</h3>
            <p>Serving without discrimination.</p>
          </div>
        </article>
      </section>

      <section className="section about" id="about">
        <div
          className="about-image"
          role="img"
          aria-label="Community service and people helping one another"
        >
          <div className="about-note">
            <span>“</span>
            <p>Love should be seen in the way we serve others.</p>
            <small>OUR GUIDING PRINCIPLE</small>
          </div>
        </div>

        <div className="about-content">
          <p className="eyebrow">WHO WE ARE</p>
          <h2>A Heart for People. A Mission of Love.</h2>

          <p>
            ANNA FOUNDATIONS is a charitable foundation inspired by
            Christian compassion and the call to serve people in need.
            We believe every person deserves dignity, kindness, and hope.
          </p>

          <p>
            Our purpose is to support vulnerable communities through
            practical assistance, caring relationships, and opportunities
            to build a better future.
          </p>

          <div className="mission-box">
            <h3>Our Mission</h3>
            <p>
              To serve poor and vulnerable communities with compassion,
              dignity, and practical support inspired by Christian love.
            </p>
          </div>

          <div className="mission-box">
            <h3>Our Vision</h3>
            <p>
              A community where everyone can experience care, hope,
              dignity, and opportunities for a better life.
            </p>
          </div>

          <a className="text-link" href="#scripture">
            Discover our guiding Scripture →
          </a>
        </div>
      </section>

      <section className="section services" id="services">
        <div className="section-heading">
          <p className="eyebrow">COMPASSION IN ACTION</p>
          <h2>How We Hope to Make a Difference</h2>
          <p>
            Guided by faith and love, we aim to support those who need
            care, encouragement, and practical assistance.
          </p>
        </div>

<div className="service-grid">
  {services.map((service) => (
    <a
      href={`/our-work/${service.slug}`}
      className="service-card service-card-link"
      key={service.title}
    >
      <span className="service-icon" aria-hidden="true">
        {service.icon}
      </span>

      <p className="service-verse">{service.verse}</p>
      <h3>{service.title}</h3>
      <p className="service-description">
        {service.description}
      </p>

      <span className="text-link">
        Explore this work →
      </span>
    </a>
  ))}
</div>


        <p className="program-note">
          These are the foundation proposed service areas. Specific
          activities and programmes will be published as they are confirmed.
        </p>
      </section>
     
<section className="section gallery-section" id="gallery">
  <div className="section-heading">
    <p className="eyebrow">OUR WORK IN ACTION</p>
    <h2>Moments of Compassion</h2>
    <p>
      A glimpse of our activities, community support, and efforts
      to bring hope to people in need.
    </p>
  </div>

  {galleryLoading ? (
    <p className="gallery-message">Loading gallery photos...</p>
  ) : galleryError ? (
    <p className="gallery-message">{galleryError}</p>
  ) : galleryPhotos.length === 0 ? (
    <p className="gallery-message">
      Our activity photos will be shared here soon.
    </p>
  ) : (
    <div className="gallery-carousel">
      {(() => {
        const activePhoto = galleryPhotos[activePhotoIndex];

        return (
          <>
            <div className="gallery-slide" key={activePhoto.id}>
             {activePhoto.media_type === "video" ? (
<video
  key={activePhoto.id}
  src={activePhoto.image_url}
  controls
  playsInline
  webkit-playsinline="true"
  preload="metadata"
  className="gallery-slide-image"
  style={{
    width: "100%",
    height: "100%",
    objectFit: "contain",
    backgroundColor: "#000",
  }}
>
  Your browser does not support video playback.
</video>
) : (
  <img
    src={activePhoto.image_url}
    alt={activePhoto.title}
className="gallery-slide-image gallery-slide-video"
  />
)}

              <div className="gallery-slide-overlay">
                <div className="gallery-slide-content">
                  <span className="gallery-slide-category">
                    {activePhoto.category}
                  </span>

                  <h3>{activePhoto.title}</h3>

                  {activePhoto.description && (
                    <p>{activePhoto.description}</p>
                  )}
                </div>
              </div>
            </div>

            {galleryPhotos.length > 1 && (
              <>
                <button
                  type="button"
                  className="gallery-arrow gallery-arrow-left"
                  onClick={() =>
                    setActivePhotoIndex(
                      (current) =>
                        (current - 1 + galleryPhotos.length) %
                        galleryPhotos.length
                    )
                  }
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={28} />
                </button>

                <button
                  type="button"
                  className="gallery-arrow gallery-arrow-right"
                  onClick={() =>
                    setActivePhotoIndex(
                      (current) =>
                        (current + 1) % galleryPhotos.length
                    )
                  }
                  aria-label="Next photo"
                >
                  <ChevronRight size={28} />
                </button>

                <div className="gallery-indicators">
                  {galleryPhotos.map((photo, index) => (
                    <button
                      key={photo.id}
                      type="button"
                      className={`gallery-indicator ${
                        index === activePhotoIndex ? "active" : ""
                      }`}
                      onClick={() => setActivePhotoIndex(index)}
                      aria-label={`Show photo ${index + 1}`}
                      aria-current={
                        index === activePhotoIndex ? "true" : undefined
                      }
                    />
                  ))}
                </div>

                <p className="gallery-counter">
                  {activePhotoIndex + 1} / {galleryPhotos.length}
                </p>
              </>
            )}
          </>
        );
      })()}
    </div>
  )}
</section>

      <section className="featured-scripture" id="scripture">
        <div className="scripture-inner">
          <p className="eyebrow">OUR FOUNDATION IN THE WORD OF GOD</p>
          <span className="open-quote" aria-hidden="true">
            “
          </span>

          <h2>
            “Religion that God our Father accepts as pure and faultless is this: to look after orphans and widows in their distress and to keep oneself from being polluted by the world.”
          </h2>

          <p className="verse-reference">JAMES 1:27 · NIV</p>

          <p>
            Caring for orphans, widows, and vulnerable people is an
            important expression of genuine Christian faith.
          </p>

         <a className="button button-light" href="#verses">
  <BookOpen size={18} />
  More Bible Verses
</a>
        </div>
      </section>

      <section className="section verses-section" id="verses">
        <div className="section-heading">
          <p className="eyebrow">SCRIPTURE THAT INSPIRES US</p>
          <h2>Faith That Becomes Action</h2>
          <p>
            Biblical principles that guide our commitment to helping others.
          </p>
        </div>

        <div className="verse-grid">
          {scriptures.map((item) => (
            <article className="verse-card" key={item.reference}>
              <span className="verse-card-icon">✦</span>
              <blockquote>“{item.verse}”</blockquote>
              <p>{item.reference} · NIV</p>
            </article>
          ))}
        </div>
      </section>

      {/* Leadership section: each person gets their own photo */}
      <section className="section leadership" id="leadership">
        <div className="section-heading">
          <p className="eyebrow">THE PEOPLE BEHIND OUR MISSION</p>
          <h2>Meet Our Leadership</h2>
          <p>
            Introducing the people entrusted with guiding and managing
            ANNA FOUNDATIONS.
          </p>
        </div>

        <div className="leader-grid">
          {leaders.map((leader) => (
            <article className="leader-card" key={leader.role}>
              <img
                src={leader.image}
                alt={`Photo of ${leader.name}`}
                className="leader-photo"
              />

              <h3>{leader.name}</h3>
              <p>{leader.role}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="callout" id="contact">
        <div>
          <p className="eyebrow">LOVE YOUR NEIGHBOUR</p>
          <h2>Be a Part of Our Mission.</h2>
          <p>
            Together, we can offer kindness, encouragement, and hope
            to people who need support.
          </p>
        </div>

        {/* Replace this with the foundation's official email */}
       <a className="button button-gold" href="#contact-details">
  <Mail size={18} />
  Contact the Foundation
</a>
      </section>

<section className="section contact-form-section" id="contact-form">
  <div className="section-heading">
    <p className="eyebrow">GET IN TOUCH</p>
    <h2>Send Us a Message</h2>
    <p>
      Have a question or want to support our mission?
      We'd love to hear from you.
    </p>
  </div>


<form className="contact-form" onSubmit={handleContactSubmit}>
  <div className="contact-form-heading">
    <span>CONTACT US</span>
    <h3>We'd Love to Hear From You</h3>
    <p>Share your questions, thoughts, or ways you'd like to support our mission.</p>
  </div>

  <div className="contact-form-fields">
    <div className="contact-field">
<label htmlFor="contact-name">
  Full Name <span className="required-star">*</span>
</label>
      <input
        id="contact-name"
        type="text"
        placeholder="Enter your full name"
        value={contactForm.name}
        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
        minLength={2}
        maxLength={100}
        required
      />
    </div>

    <div className="contact-field">
   <label htmlFor="contact-email">
  Email Address 
</label>
      <input
        id="contact-email"
        type="email"
        placeholder="Enter your email address"
        value={contactForm.email}
        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
        maxLength={255}
      />
    </div>

    <div className="contact-field">
<label htmlFor="contact-phone">
  Phone Number <span className="required-star">*</span>
</label>      <input
        id="contact-phone"
        type="tel"
        required
        placeholder="Enter your phone number"
        value={contactForm.phone}
        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
        maxLength={20}
      />
    </div>

    <div className="contact-field">
<label htmlFor="contact-message">
  Subject <span className="required-star"></span>
</label>      <input
        id="contact-subject"
        type="text"
        placeholder="What is your enquiry about?"
        value={contactForm.subject}
        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
        maxLength={150}
      />
    </div>

    <div className="contact-field contact-message-field">
      <label htmlFor="contact-message">Your Message <span className="required-star">*</span></label>
      <textarea
        id="contact-message"
        placeholder="Write your message here..."
        value={contactForm.message}
        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
        minLength={10}
        maxLength={3000}
        rows={6}
        required
      />
    </div>
  </div>

  <div className="contact-form-footer">
    <button type="submit" className="button" disabled={contactSubmitting}>
  {contactSubmitting ? (
    "Sending Message..."
  ) : (
    <>
      <Send size={18} />
      Send Message
    </>
  )}
</button>

    {contactStatus && (
      <p className="contact-status" role="status" aria-live="polite">
        {contactStatus}
      </p>
    )}
  </div>
</form>

</section>

<footer className="footer" id="contact-details">
  <div className="footer-main">

    {/* Column 1: Foundation details */}
    <div className="footer-about">
      <a className="footer-brand" href="#home">
        <span className="brand-anna">ANNA</span>{" "}
        <span className="brand-foundations">FOUNDATIONS</span>
      </a>

      <p>Regd. No. 170/2026</p>

      <address className="footer-address">
        DOOR NO: 5-6-170/e/2/2
        <br />
        PARSIBANDHAM
        <br />
        KHAMMAM URBAN
        <br />
        KHAMMAM
        <br />
        TELANGANA - INDIA
        <br />
        PIN: 507001
      </address>

      <p>Serving the Needy Is Serving Christ.</p>
      <p className="footer-verse">Matthew 25:40</p>
    </div>

    {/* Column 2: Explore */}
    <div className="footer-links">
      <h3>Explore</h3>
      <a href="#about">About Us</a>
      <a href="#services">Our Work</a>
      <a href="#scripture">Our Scripture</a>
      <a href="#leadership">Our Leadership</a>
    </div>

    {/* Column 3: Values */}
    <div className="footer-values">
      <h3>Our Values</h3>
      <p>Faith</p>
      <p>Compassion</p>
      <p>Service</p>
      <p>Human Dignity</p>
    </div>

    {/* Column 4: Contact and Social Media */}
    <div className="footer-contact-column">
      <h3>Contact</h3>
      <p>DR. GARLAPATI NARAYANA</p>

      <p className="footer-contact">
        <Phone size={16} />
        <a href="tel:+919505743404">+91 9505743404</a>
      </p>

      <p className="footer-contact">
        <Phone size={16} />
        <a href="tel:+917997678368">+91 7997678368</a>
      </p>

      <p className="footer-contact">
        <Mail size={16} />
        <a href="mailto:info@annafoundations.org">
          info@annafoundations.org
        </a>
      </p>

      <div className="footer-social">
        <h3>Follow Us</h3>

        <div className="social-links">
          <a
            href="https://www.instagram.com/anna.foundations/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
          <svg viewBox="0 0 24 24" width="24" height="24">
  <defs>
    <linearGradient id="instagramGradient" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#FFDC80" />
      <stop offset="25%" stopColor="#FCAF45" />
      <stop offset="50%" stopColor="#F77737" />
      <stop offset="75%" stopColor="#C13584" />
      <stop offset="100%" stopColor="#833AB4" />
    </linearGradient>
  </defs>
  <path
    fill="url(#instagramGradient)"
    d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2A3 3 0 0 0 4 7v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-3a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z"
  />
</svg>
          </a>

          <a
            href="https://www.youtube.com/@annafoundations"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
          >
           <svg viewBox="0 0 24 24" width="24" height="24" fill="#FF0000">
  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"/>
</svg>
          </a>
  <a
  href="https://www.facebook.com/share/1CDBWE7uP1/"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Facebook"
  className="facebook-social"
>
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="#1877F2"
    aria-hidden="true"
  >
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.093 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.973h-1.514c-1.491 0-1.955.93-1.955 1.887v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.093 24 18.1 24 12.073z"/>
  </svg>
</a>

        </div>
      </div>
    </div>

  </div>

  <div className="footer-bottom">
    <p>© 2026 ANNA FOUNDATIONS</p>
    <p>By love serve one another. — Galatians 5:13</p>
  </div>
</footer>
    </main>
  );
}
