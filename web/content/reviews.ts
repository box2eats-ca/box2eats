// Real 5-star Google reviews for the three Box2Fit listings, hand-picked from
// Google Maps on 2026-12-07 and copied word for word (typos included). Reviewer
// names shortened to first name + last initial. Ratings as shown on Google that
// day; update by hand (no API: the free option the user chose).

export type Review = {
  name: string;
  gym: "White Rock" | "Langley Bypass" | "Cloverdale";
  text: string;
};

// Each gym's Google Maps listing (stable cid links).
export const GOOGLE_LISTINGS = [
  { gym: "White Rock", url: "https://maps.google.com/?cid=14388924312653597217" },
  { gym: "Langley Bypass", url: "https://maps.google.com/?cid=14035046717603307841" },
  { gym: "Cloverdale", url: "https://maps.google.com/?cid=17456628406788020488" },
] as const;

// All three listings showed 5.0 stars on 2026-12-07 (31, 34 and 103 reviews).
export const GOOGLE_RATING = "5.0";

export const REVIEWS: Review[] = [
  {
    name: "Ryan L.",
    gym: "Cloverdale",
    text: "I have tried multiple times and ways to get back in shape. I end up wandering aimlessly through the gym. Box2Fit has been an absolute game changer in my life. Not only have I lost a bunch weight but the group of people I have met throughout this journey have been amazing. If you're looking to get in shape and don't know how I would recommend Box2fit.",
  },
  {
    name: "Quang L.",
    gym: "Langley Bypass",
    text: "Enrolled my son and he's attending the youth session. Frankie is a great coach! He quickly adapts his training style to all experience levels. The supporting coaches are helpful and friendly. I would recommend Box 2 Fit to everyone.",
  },
  {
    name: "Meena K.",
    gym: "White Rock",
    text: "I love this place! I have been going for a few years now and I have taken all my friends and they absolutely love it. It’s the best workout ever and they have the best instructors especially Esmeralda!",
  },
  {
    name: "Gigi G.",
    gym: "Langley Bypass",
    text: "Box2fit changed my life style!! I’ve never felt so strong and well taken care of in any other gym! Frankie is the coolest and not only did he create an incredible place to learn such a technical sport, but he created a safe place for all types of people to come get the best work out of their life. This isn’t just a boxing gym, it’s a community.\nI’ve been coming here for 4 years straight, and I’ve built amazing friendships along with it!\n\nCANT STOP WONT STOP!",
  },
  {
    name: "Shannon N.",
    gym: "Cloverdale",
    text: "If you are looking for a small class BEAST CAMP is the place for you. Local family owned business. Excellent all around work out.\nCoaches are very supportive - you will see results quickly . The boxing portion lots of fun . Since attending BEAST CAMP I feel physically and mentally stronger. Great energy- no judgment.. BOX2FIT highly reccomend for all ages and fitness levels.",
  },
  {
    name: "Michelle A.",
    gym: "White Rock",
    text: "My son loves the BOX2FIT kids class! All the trainers have been great with him. It’s a welcoming and supportive environment. He is always excited to go. So happy we found this class!",
  },
  {
    name: "Jessie C.",
    gym: "Langley Bypass",
    text: "It's been over a year since my 9-year-old son started boxing here, and we couldn't be happier with our experience. From day one, the coaches have taught him not only boxing skills but also body control, discipline, and how to manage his emotions.\n\nMy son genuinely looks forward to every class and has grown so much in both confidence and physical ability. It's a fantastic place for energetic kids to stay active, build self-control, and channel their energy in a positive way.\n\nI highly recommend this gym to any parent looking for a supportive and encouraging environment for their child.",
  },
  {
    name: "Rajesh P.",
    gym: "Cloverdale",
    text: "I’ve been training at Box2Fit since December 2020 and it has genuinely helped me transform both physically and mentally. I’ve gotten into better shape, built discipline, gained confidence, and learned boxing along the way. I currently attend Beast Camp, and the workouts are challenging, rewarding, and suitable for anyone willing to put in the effort.\n\nThe coaches are supportive and knowledgeable, and the community is one of the best parts of the gym..welcoming, motivating, and encouraging. If you’re looking for a place to improve your fitness, learn boxing, and be surrounded by great people, I highly recommend Box2Fit.",
  },
  {
    name: "Kathleen C.",
    gym: "White Rock",
    text: "Box2fit is amazing.\nTeacher Esmeralda is amazing! My son is very sheltered and extremely hard to motivate. She got my son out of his shell and is super enthusiastic for his next class and to grow in boxing. Couldn’t recommend her enough, she will make it far in her career",
  },
];
