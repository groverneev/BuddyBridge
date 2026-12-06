export type Volunteer = {
  id: string;
  name: string;
  photo: string;
  school: string;
  bio: string;
};

export const VOLUNTEERS: Volunteer[] = [
  {
    id: "neev",
    name: "Neev Grover",
    photo: "/neev.jpg",
    school: "Sophomore at the Harker School",
    bio: "I started BuddyBridge because I saw how much seniors in my community could benefit from a little extra help with everyday tasks. Most weeks you’ll find me on trash day, bringing bins to the curb for my neighbors.",
  },
  {
    id: "meher",
    name: "Meher Batra",
    photo: "/meher.jpg",
    school: "7th grader at Redwood Middle School",
    bio: "Hi, I’m Meher Batra, a 7th grader at Redwood Middle School. I have a huge passion for the performing arts, specifically singing, dancing, and theater. When I’m not on stage, I love meeting new people and making friends of all ages.",
  },
  {
    id: "anaika",
    name: "Anaika Verma",
    photo: "/anika.jpg",
    school: "8th grader at The Harker School",
    bio: "Hi, I’m Anaika, an 8th grader at The Harker School who is passionate about basketball and personal growth. Through sports and academics, I’ve developed a strong sense of teamwork, resilience, and responsibility. When I’m not on the court, I like listening to music and hanging out with my friends.",
  },
];

export function getVolunteer(id: string): Volunteer | undefined {
  return VOLUNTEERS.find((v) => v.id === id);
}
