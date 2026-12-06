import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/content/nav";

export const metadata: Metadata = {
  title: "Contact | Box 2 Fit",
  description:
    "Get in touch with Box 2 Fit - questions about classes, memberships, personal training or Punch Out Parkinson's.",
};

export default function ContactPage() {
  return (
    <>
      <Hero
        title="Get In Touch"
        subtitle="Questions about classes, memberships or training? Send us a message and we'll get right back to you."
        art="/photos/heroes/wire-contact.webp"
        minH="40vh"
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight">Reach Us</h2>
            <dl className="mt-6 space-y-4 text-black/80">
              <div>
                <dt className="text-xs font-bold uppercase tracking-widest text-black/50">Phone</dt>
                <dd>
                  <a href={SITE.phoneHref} className="hover:underline">{SITE.phone}</a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-widest text-black/50">Email</dt>
                <dd>
                  <a href={SITE.emailHref} className="hover:underline">{SITE.email}</a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-widest text-black/50">Follow</dt>
                <dd className="flex gap-4">
                  <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:underline">Facebook</a>
                  <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</a>
                  <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="hover:underline">YouTube</a>
                </dd>
              </div>
            </dl>
          </div>
          <div>
            <h2 className="mb-6 text-2xl font-black uppercase tracking-tight">Send a Message</h2>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
