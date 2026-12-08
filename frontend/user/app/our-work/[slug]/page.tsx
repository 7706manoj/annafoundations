
import Link from "next/link";
import { notFound } from "next/navigation";
import WorkGallery from "@/components/WorkGallery";
import Navbar from "@/components/Navbar";
import { Mail } from "lucide-react";
export const instant = false;
const workAreas: Record<
  string,
  {
    title: string;
    verse: string;
    description: string;
    introduction: string;
    activities: string[];
  }
> = {
  "food-distribution": {
    title: "Food Distribution",
    verse: "Isaiah 58:10",
    description:
      "Sharing food and essential supplies with people facing hardship.",
    introduction:
      "We believe everyone deserves access to food and basic necessities. This area focuses on supporting individuals and families experiencing hardship through compassionate assistance.",
    activities: [
      "Providing food and essential grocery supplies",
      "Supporting people and families facing difficult circumstances",
      "Encouraging community participation in helping those in need",
    ],
  },
  "orphans-children": {
    title: "Orphans & Children",
    verse: "James 1:27",
    description:
      "Promoting the care, education, dignity, and well-being of children.",
    introduction:
      "Every child deserves care, protection, encouragement, and opportunities to grow. We aim to support vulnerable children and promote their well-being and development.",
    activities: [
      "Encouraging access to education",
      "Supporting children's basic needs",
      "Promoting care, dignity, and a safe environment",
    ],
  },
  "widows-families": {
    title: "Widows & Families",
    verse: "James 1:27",
    description:
      "Offering compassionate support to widows and vulnerable families.",
    introduction:
      "We aim to stand alongside widows and families experiencing hardship by offering compassion, encouragement, and practical support.",
    activities: [
      "Supporting families facing financial difficulties",
      "Helping with essential daily needs",
      "Providing encouragement and community support",
    ],
  },
  "elderly-care": {
    title: "Elderly Care",
    verse: "Matthew 25:36",
    description:
      "Encouraging care, companionship, and respect for older people.",
    introduction:
      "Older people deserve respect, companionship, and care. We aim to support elderly individuals who may be isolated or experiencing difficult circumstances.",
    activities: [
      "Encouraging companionship and social connection",
      "Supporting essential daily needs",
      "Promoting dignity, respect, and compassionate care",
    ],
  },
  "medical-assistance": {
    title: "Medical Assistance",
    verse: "Matthew 25:36",
    description:
      "Supporting compassionate care for people facing illness and hardship.",
    introduction:
      "Medical difficulties can place a significant burden on individuals and families. We aim to support people facing health-related hardships and help them seek appropriate assistance.",
    activities: [
      "Supporting people facing medical-related difficulties",
      "Helping vulnerable families access appropriate assistance",
      "Encouraging health awareness and compassionate care",
    ],
  },
  "community-support": {
    title: "Community Support",
    verse: "Galatians 6:10",
    description:
      "Doing good and supporting people in need without discrimination.",
    introduction:
      "Strong communities grow when people care for one another. We aim to encourage kindness, participation, and practical support for vulnerable members of society.",
    activities: [
      "Supporting people in challenging circumstances",
      "Encouraging community participation and volunteering",
      "Promoting kindness, inclusion, and human dignity",
    ],
  },
};

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = workAreas[slug];

  if (!work) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="work-detail-page">
       

        <section className="work-detail-introduction">
          <div className="work-detail-section-heading">
            <span>OUR MISSION</span>
            <h2>Making a Difference Through Compassion</h2>
          </div>
          <p>{work.introduction}</p>
        </section>
         <section className="work-detail-gallery">
          <WorkGallery category={work.title} />
        </section>
        <section className="work-detail-activities">
          <div className="work-detail-section-heading">
            <span>WHAT WE DO</span>
            <h2>How We Extend Our Support</h2>
          </div>

          <div className="work-detail-activity-grid">
            {work.activities.map((activity, index) => (
              <div className="work-detail-activity-card" key={index}>
                <span className="work-detail-activity-number">
                  0{index + 1}
                </span>
                <p>{activity}</p>
              </div>
            ))}
          </div>
        </section>

        

        <section className="work-detail-verse">
          <p>INSPIRED BY SCRIPTURE</p>
          <h2>{work.verse}</h2>
          <p>
            Let us continue to show kindness, love, and compassion through
            our actions.
          </p>
        </section>

        <section className="work-detail-cta">
          <h2>Be Part of the Change</h2>
          <p>
            Every act of kindness can make a meaningful difference in
            someone's life.
          </p>

      <Link href="/#contact" className="work-detail-button">
  <Mail size={18} />
  Contact Us
</Link>
        </section>
      </main>
    </>
  );
}
