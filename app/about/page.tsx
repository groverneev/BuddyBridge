import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";

const socialLinks = [
  { href: "https://x.com/groverneev01", label: "Twitter" },
  { href: "https://github.com/groverneev", label: "GitHub" },
  { href: "https://techunpacked.substack.com", label: "Blog" },
  { href: "https://neevgrover.com", label: "Website" },
];

const volunteers = [
  {
    name: "Meher Batra",
    photo: "/meher.png",
    school: "7th grader at Redwood Middle School",
    bio: "Hi, I’m Meher Batra, a 7th grader at Redwood Middle School. I have a huge passion for the performing arts, specifically singing, dancing, and theater. When I’m not on stage, I love meeting new people and making friends of all ages.",
  },
  {
    name: "Anaika Verma",
    photo: "/anika.png",
    school: "8th grader at The Harker School",
    bio: "Hi, I’m Anaika, an 8th grader at The Harker School who is passionate about basketball and personal growth. Through sports and academics, I’ve developed a strong sense of teamwork, resilience, and responsibility. When I’m not on the court, I like listening to music and hanging out with my friends.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A free way to find a friendly helping hand"
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:px-8 md:py-20 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 className="text-lg font-medium text-ink">About BuddyBridge</h2>
        <div className="max-w-2xl space-y-5 text-xl leading-[1.7] text-ink-2">
          <p>
            BuddyBridge is a free platform that connects seniors in our
            community with trusted teen volunteers who want to help. Whether
            it&apos;s setting up a phone, getting help with household chores, or
            simply having someone to talk to, we make it easy to find a friendly
            helping hand.
          </p>
          <p>
            We believe that building connections across generations strengthens
            our communities. Seniors get the help they need, and young volunteers
            gain valuable experience and the satisfaction of making a real
            difference in someone&apos;s life.
          </p>
          <p>
            All of our services are completely free. Our volunteers do this
            because they care about their community and want to give back.
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-card">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:px-8 md:py-20 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 className="text-lg font-medium text-ink">The creator</h2>
          <div className="grid max-w-2xl gap-8 sm:grid-cols-[160px_1fr]">
            <Image
              src="/neev.png"
              alt="Neev Grover"
              width={320}
              height={400}
              className="aspect-[4/5] w-40 rounded-2xl object-cover"
            />
            <div>
              <h3 className="font-display text-[32px] leading-tight text-ink">
                Neev Grover
              </h3>
              <p className="mt-1 text-lg text-ink-3">
                Sophomore at the Harker School
              </p>
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-2">
                <p>
                  I started BuddyBridge because I saw how much seniors in my
                  community could benefit from a little extra help with everyday
                  tasks, and how many of my peers were looking for meaningful
                  ways to volunteer. This platform brings them together.
                </p>
                <p>
                  When I&apos;m not coding, you can find me writing about
                  technology on my blog, exploring new ideas, and working on
                  side projects.
                </p>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                {socialLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link text-base"
                    >
                      {link.label}
                      <ArrowUpRight className="size-4" strokeWidth={1.75} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:px-8 md:py-20 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 className="text-lg font-medium text-ink">Founding volunteers</h2>
        <div className="grid gap-12 sm:grid-cols-2">
          {volunteers.map((v) => (
            <div key={v.name}>
              <Image
                src={v.photo}
                alt={v.name}
                width={480}
                height={600}
                className="aspect-[4/5] w-full max-w-72 rounded-2xl object-cover"
              />
              <h3 className="mt-5 font-display text-[28px] leading-tight text-ink">
                {v.name}
              </h3>
              <p className="mt-1 text-base text-ink-3">{v.school}</p>
              <p className="mt-4 text-lg leading-relaxed text-ink-2">{v.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 pb-20 md:px-8">
        <Link href="/helpers" className="btn btn-primary">
          Meet all our helpers
          <ArrowRight className="size-5" strokeWidth={1.75} />
        </Link>
      </div>
    </>
  );
}
