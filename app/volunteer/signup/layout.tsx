import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Volunteer with BuddyBridge",
  description:
    "Teens: sign up to help seniors in your neighborhood with outdoor tasks like moving trash bins and watering plants, and earn service hours.",
  alternates: { canonical: "/volunteer/signup" },
};

export default function VolunteerSignupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
