import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Shirley",
};

const experience = [
  { role: "UX Designer & Analyst - Contractor", rest: "@ Ipsos (Present)" },
  { role: "UX Designer", rest: "@ Oracle (2026)" },
  { role: "UX Design Intern", rest: "@ Oracle (2025)" },
  { role: "UX Designer", rest: "@ GoodMaps (2022 – 2024)" },
  { role: "UX Design & Research Intern", rest: "@ GoodMaps (2022)" },
  { role: "UX Designer", rest: "@ UCLA Human-Computer Interaction Lab (2022)" },
  { role: "UI/UX Design Intern", rest: "@ Ipsos (2021)" },
];

const publications = [
  {
    title:
      "“Evaluating an AI-enhanced power wheelchair obstacle alert system: Effects of multimodal warning design on warning-response behavior”",
    venue: "– Transportation Research Part F: Traffic Psychology and Behaviour (2026)",
    href: "https://www.sciencedirect.com/science/article/pii/S1369847826002962",
  },
  {
    title:
      '"Human factors in remote driving and remote assistance: a systematic review for road transport automation"',
    venue: "– Cognition, Technology, & Work (2026)",
    href: "https://link.springer.com/article/10.1007/s10111-026-00887-0",
  },
  {
    title:
      "“Navigation Assistance Via Haptic Technology for Blind or Low-Vision Users: A Scoping Review”",
    venue:
      "– Proceedings of the Human Factors and Ergonomics Society (2025)",
    href: "https://journals.sagepub.com/doi/10.1177/10711813251360706",
  },
  {
    title:
      "“Augmenting Pathologists with NaviPath: Design and Evaluation of a Human-AI Collaborative Navigation System”",
    venue: (
      <>
        – ACM CHI Conference (2023) <span aria-hidden="true">•</span>{" "}
        <em>Honorable Mention</em>
      </>
    ),
    href: "https://dl.acm.org/doi/10.1145/3544548.3580694",
  },
];

const recognition = [
  {
    title: "Grad Slam Finalist",
    rest: "– Top 10 Finalist, San José State University (2026)",
  },
  {
    title: "Get Involved Challenge Winner",
    rest: "– Volunteer, ERG & Campus Events, Oracle (2025)",
  },
  {
    title: "Catalyst UI/UX Designathon: Honorable Mention",
    rest: "– Creative Arts Track, BU Forge (2022)",
  },
];

export default function AboutPage() {
  return (
    <div className="page-shell site-shell about-page">
      <section className="about-hero">
        <div className="about-hero-copy">
          <Image
            src="/images/about-hello.webp"
            alt="Hey :) it's great to meet you virtually"
            width={1024}
            height={301}
            priority
            unoptimized
            style={{ width: "100%", height: "auto" }}
          />
        </div>
        <div className="about-hero-portrait">
          <Image
            src="/images/about-portrait.webp"
            alt="it's me, Shirley"
            width={819}
            height={761}
            priority
            unoptimized
            style={{ width: "min(100%, 500px)", height: "auto" }}
          />
        </div>
      </section>

      <hr className="case-divider about-divider" />

      <section className="about-body">
        <div className="about-text-block">
          <h2>Who is Shirley?</h2>
          <p>
            Born and raised in California, my love for storytelling extends back
            to my childhood, where I would make my sister partake in my imaginary
            skits to perform for my family. Today, I translate that passion into
            crafting stories for people through products I get to work on as a
            designer.
          </p>
          <p>
            I used to think design was purely an aesthetic thing.
            Equipped with a background in cognitive science, I
            initially aimed for a job in academic research: memory and habits are among
            my top interests and I enjoy learning about how they shape our lives.
          </p>
          <p>
            After joining a college club&apos;s project team out of curiosity, I
            learned that design is beyond the aesthetics: it involves
            solving real problems, thinking critically, lots of collaboration, and so
            much more. These aspects were a fresh perspective to a career that
            I did not know existed, which soon became of great fascination to me.
          </p>
          <p>
            I&apos;ve since continued my learnings through my graduate human factors program, where I did deep dives into the literature behind remote driving workstation designs, and based my graduate project on designing AI-powered wheelchair alerts.
          </p>
          <p>
            To me, design is about working with peers to create inspiring,
            meaningful, and impactful experiences for the community.
          </p>
        </div>

        <figure className="about-doodle">
          <Image
            src="/images/about-doodle.webp"
            alt="I'm inspired! This means a lot.. I feel empowered!"
            width={1024}
            height={221}
            unoptimized
            style={{ width: "100%", maxWidth: 777, height: "auto" }}
          />
        </figure>

        <div className="about-text-block">
          <p>
            From designing in HCI labs to the start-up space, I have cultivated a
            strong skillset in design thinking, crafting user flows, and informing my work using research insights,
            allowing me to build engaging user experiences that target desired
            audiences.
          </p>
          <p>
            If I am able to contribute positively to someone&apos;s life with my
            designs - whether small or big - that warms my ❤️.
          </p>
        </div>

        <hr className="case-divider about-divider" />

        <div className="about-text-block">
          <h2>Other things I enjoy..</h2>
        </div>

        <figure
          className="about-hobbies"
          aria-label="Exploring new cafes and eats, dancing, enjoying nature, and dog doodles"
        >
          <div className="about-hobbies-tile">
            <div className="about-hobby about-hobby--flower">
              <Image
                src="/images/hobbies/flower.webp"
                alt=""
                fill
                sizes="(max-width: 900px) 30vw, 195px"
                unoptimized
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="about-hobby about-hobby--beach">
              <Image
                src="/images/hobbies/beach.webp"
                alt=""
                fill
                sizes="(max-width: 900px) 30vw, 195px"
                unoptimized
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="about-hobby about-hobby--matcha">
              <Image
                src="/images/hobbies/matcha.jpg"
                alt=""
                fill
                sizes="(max-width: 900px) 28vw, 178px"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="about-hobby about-hobby--nature">
              <Image
                src="/images/hobbies/nature.jpg"
                alt=""
                fill
                sizes="(max-width: 900px) 28vw, 176px"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="about-hobby about-hobby--dance">
              <div className="about-hobby-dance-media">
                {/* unoptimized keeps the GIF animated */}
                <Image
                  src="/images/hobbies/dance.webp"
                  alt="Dancing"
                  width={360}
                  height={779}
                  unoptimized
                  className="about-hobby-dance-img"
                />
              </div>
            </div>
            <div className="about-hobby about-hobby--cafe">
              <Image
                src="/images/hobbies/cafe.jpg"
                alt=""
                fill
                sizes="(max-width: 900px) 28vw, 181px"
                style={{ objectFit: "cover" }}
              />
            </div>
            <Image
              className="about-hobby-overlay"
              src="/images/hobbies/overlay.webp"
              alt=""
              width={2224}
              height={1668}
              priority={false}
              unoptimized
            />
          </div>
        </figure>

        <div className="about-resume-card">
          <div className="about-resume-section">
            <h2>Experience</h2>
            <ul>
              {experience.map((item) => (
                <li key={item.role + item.rest}>
                  <strong>{item.role}</strong> {item.rest}
                </li>
              ))}
            </ul>
          </div>

          <div className="about-resume-section">
            <h2>Publications</h2>
            <ul className="about-pubs">
              {publications.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <br />
                  {item.venue}{" "}
                  <span aria-hidden="true">•</span>{" "}
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-blue about-pub-link"
                  >
                    View publication ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="about-resume-section">
            <h2>Recognition</h2>
            <ul>
              {recognition.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong> {item.rest}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
