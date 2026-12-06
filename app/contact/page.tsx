import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — BuddyBridge",
  description: "Questions about BuddyBridge? Send us a message and we'll get back to you.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        lede="Questions, ideas, or want to bring BuddyBridge to your neighborhood? Send us a message and we'll get back to you."
      />
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-20">
        <ContactForm />
        <p className="mx-auto mt-8 max-w-xl text-center text-base text-ink-2">
          Prefer email? Write to us at{" "}
          <span className="font-medium text-ink">groverneev at gmail dot com</span>.
        </p>
      </div>
    </>
  );
}
