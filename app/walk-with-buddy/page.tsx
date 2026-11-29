import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Walk with Buddy — BuddyBridge",
  description:
    "A free BuddyBridge program that pairs seniors with a teen volunteer for regular neighborhood walks and good conversation.",
};

const steps = [
  {
    number: "1",
    title: "Tell us when you walk",
    description:
      "Maybe it's 5pm every evening, or Saturday mornings. Share your usual time and route, or let us know you'd like to start.",
  },
  {
    number: "2",
    title: "Meet your walking buddy",
    description:
      "We pair you with a nearby volunteer who can join you on a regular schedule, so you see a familiar face each time.",
  },
  {
    number: "3",
    title: "Walk and talk",
    description:
      "Walk at your own pace, around your own neighborhood. Talk about anything, or just enjoy the company.",
  },
];

const promises = [
  "Always at your pace, on your usual route",
  "Outdoors in your neighborhood. Volunteers never enter your home",
  "The same buddy each time whenever possible",
  "Completely free, like everything at BuddyBridge",
];

export default function WalkWithBuddyPage() {
  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-emerald-700 to-teal-800 py-16 px-4 text-center text-white">
        <p className="text-emerald-200 font-semibold mb-3">A BuddyBridge program</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Walk with Buddy</h1>
        <p className="text-emerald-100 text-lg md:text-xl max-w-2xl mx-auto">
          A daily walk is better with company. We pair seniors with a teen
          volunteer for regular walks around the neighborhood.
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Why */}
        <section className="text-gray-600 space-y-5 text-lg mb-14">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Why we started it
          </h2>
          <p>
            When we started BuddyBridge, we thought seniors mostly needed help
            with chores. Over time, we learned that one of the biggest
            challenges isn&apos;t a heavy trash can. It&apos;s loneliness.
          </p>
          <p>
            A neighbor of mine goes for a walk at 5pm every day. Most days, I
            join. Some evenings we talk the whole way. Other evenings we just
            walk. Either way, that half hour has become one of the best parts
            of my day, and I think it is for my neighbor too.
          </p>
          <p className="text-xl font-medium text-gray-800">
            Walk with Buddy turns that simple habit into something any senior
            in our community can have.
          </p>
        </section>

        {/* How it works */}
        <section className="mb-14">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            How it works
          </h2>
          <ol className="space-y-6">
            {steps.map((step) => (
              <li key={step.number} className="flex gap-5">
                <span className="flex-shrink-0 w-12 h-12 rounded-full bg-emerald-700 text-white text-xl font-bold flex items-center justify-center">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">
                    {step.title}
                  </h3>
                  <p className="text-lg text-gray-600">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Promises */}
        <section className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 md:p-8 mb-14">
          <h2 className="text-2xl font-bold text-gray-900 mb-5">
            What you can count on
          </h2>
          <ul className="space-y-3">
            {promises.map((item) => (
              <li key={item} className="flex gap-3 text-lg text-gray-700">
                <svg
                  className="w-6 h-6 flex-shrink-0 text-emerald-700 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
          <p className="text-gray-600 mt-5">
            Every volunteer follows our{" "}
            <Link href="/conduct" className="text-primary font-semibold underline">
              Code of Conduct
            </Link>
            .
          </p>
        </section>

        {/* CTAs */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-gray-200 p-6 md:p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Would you like a walking buddy?
            </h3>
            <p className="text-gray-600 mb-5">
              Choose a volunteer and tell us when you usually walk. We&apos;ll
              follow up by phone or email to set it up.
            </p>
            <Link
              href="/helpers"
              className="inline-block bg-primary text-white text-lg px-6 py-3 rounded-xl font-semibold hover:bg-primary-dark transition-colors"
            >
              Find a Walking Buddy
            </Link>
          </div>
          <div className="rounded-2xl border border-gray-200 p-6 md:p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Want to walk with a senior?
            </h3>
            <p className="text-gray-600 mb-5">
              If you&apos;re a teen who can commit to a regular time each week,
              we&apos;d love to have you.
            </p>
            <Link
              href="/volunteer/signup"
              className="inline-block border-2 border-primary text-primary text-lg px-6 py-3 rounded-xl font-semibold hover:bg-primary hover:text-white transition-colors"
            >
              Become a Volunteer
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
