import Image from "next/image";
import Link from "next/link";
import { DogDoodle } from "@/components/DogDoodle";

const projects: {
  href: string;
  image: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  background?: string;
  badge: string;
  badgeWidth: number;
  badgeHeight: number;
  title: string;
  description: string;
  imageBadge?: {
    label: string;
    wide?: boolean;
  };
  tags?: string[];
}[] = [
    {
      href: "/oracle-hcm",
      image: "/images/oracle-card-device.webp",
      background: "/images/oracle-card-bg.avif",
      imageAlt: "Mobile calendar where nurses select shifts",
      badge: "/images/oracle-badge.png",
      badgeWidth: 63,
      badgeHeight: 40,
      title: "Oracle HCM: Nurse Self-Scheduling",
      description:
        "Designing an AI-assisted scheduling experience for nurses navigating complex staffing constraints",
      tags: ["AI", "Enterprise", "Healthcare", "Mobile"],
    },
    {
      href: "/goodmaps",
      image: "/images/goodmaps-card-device.webp",
      background: "/images/goodmaps-card-bg.avif",
      imageAlt: "Mobile indoor navigation route",
      badge: "/images/goodmaps-badge.png",
      badgeWidth: 41,
      badgeHeight: 40,
      title: "GoodMaps: Indoor Navigation",
      description:
        "Reimagining indoor wayfinding to help people with diverse accessibility needs navigate unfamiliar spaces",
      tags: ["Accessibility", "B2C", "Navigation", "Mobile"],
      imageBadge: {
        label: "Surpassed MAU target by 250%",
        wide: true,
      },
    },
    {
      href: "/acme",
      image: "/images/acme-card-device-lossless.webp",
      imageWidth: 1235,
      imageHeight: 768,
      background: "/images/acme-card-bg.avif",
      imageAlt: "Desktop fraud investigation dashboard with charts and case table",
      badge: "/images/acme-badge.png",
      badgeWidth: 95,
      badgeHeight: 40,
      title: "ACME: Credit Card Fraud Dashboard",
      description:
        "Building a workspace that assists fraud investigators in reviewing and resolving suspicious transactions",
      tags: ["AI", "Enterprise", "Data Visualization", "Web"],
    },
    {
      href: "/navipath",
      image: "/images/navipath-card-device-lossless.webp",
      imageWidth: 1347,
      imageHeight: 768,
      background: "/images/navipath-card-bg.avif",
      imageAlt: "Laptop showing AI-assisted mitosis search on a tissue scan",
      badge: "/images/navipath-badge.png",
      badgeWidth: 99,
      badgeHeight: 40,
      title: "NaviPath: AI-Assisted Mitosis Search",
      description:
        "Exploring how AI can help pathologists search for mitosis while keeping experts in control",
      tags: ["AI", "Healthcare", "Human-AI Interaction", "Web"],
      imageBadge: {
        label: "Honorable Mention @ ACM CHI '23",
        wide: true,
      },
    },
  ];

export default function HomePage() {
  return (
    <div className="page-shell site-shell" style={{ paddingTop: 80, paddingBottom: 300 }}>
      <section style={{ maxWidth: 1405 }}>
        <p
          style={{
            fontSize: 24,
            lineHeight: "28.8px",
            margin: "0 0 28.8px",
            color: "#302A27",
          }}
        >
          <span style={{ fontWeight: 600 }}>
            I enjoy creating experiences that make everyday life a little better.
          </span>
          <svg
            className="smiley-doodle"
            viewBox="15 15 28 28"
            aria-hidden="true"
          >
            <path
              d="M20.3 20.8C20.8 19.4 22.1 19.1 23.1 20.3"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M33.2 20.3C34.1 19.1 35.6 19.3 36 20.6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M18.5 30.9C22.5 36.7 32.1 38 38.1 30.8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </svg>
        </p>
        <p
          style={{
            fontSize: 24,
            lineHeight: "28.8px",
            margin: 0,
            color: "#302A27",
          }}
        >
          With a background in UX design and human factors, I&apos;ve worked across enterprise and consumer products, including healthcare scheduling tools and indoor wayfinding.
          <span className="sentence-break" aria-hidden="true" />
          I take the time to understand the people and circumstances behind a problem before jumping into solutions.
        </p>
      </section>

      <ul className="project-grid">
        {projects.map((project) => (
          <li key={project.href} className="project-item">
            <div
              className={
                project.href === "/goodmaps"
                  ? "project-item-visual project-item-visual--dog"
                  : "project-item-visual"
              }
            >
              {project.href === "/goodmaps" ? <DogDoodle /> : null}
              <div
                className={
                  project.background
                    ? "project-item-media project-item-media--layered"
                    : "project-item-media"
                }
              >
                {project.background ? (
                  <>
                    <Image
                      src={project.background}
                      alt=""
                      width={1485}
                      height={1329}
                      className="project-item-bg"
                      sizes="(max-width: 768px) calc(100vw - 40px), 678px"
                      unoptimized={project.href === "/acme" || project.href === "/navipath"}
                    />
                    <span className="project-item-grain" aria-hidden="true" />
                  </>
                ) : null}
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={project.imageWidth ?? 1485}
                  height={project.imageHeight ?? 1329}
                  className={
                    project.background
                      ? `project-item-image project-item-device${project.href === "/acme" ? " acme-card-device" : project.href === "/goodmaps" ? " gm-card-device" : ""}`
                      : "project-item-image"
                  }
                  sizes="(max-width: 768px) calc(100vw - 40px), 678px"
                  quality={100}
                  unoptimized={project.href === "/acme" || project.href === "/navipath"}
                />
                {project.imageBadge ? (
                  <span
                    className={
                      project.imageBadge.wide
                        ? "project-item-badge project-item-badge--wide"
                        : "project-item-badge"
                    }
                  >
                    {project.imageBadge.label}
                  </span>
                ) : null}
              </div>
            </div>
            <div className="project-copy">
              <div className="project-logo">
                <Image
                  src={project.badge}
                  alt=""
                  width={project.badgeWidth}
                  height={project.badgeHeight}
                />
              </div>
              <div className="project-text">
                <h2 className="project-item-title">
                  <Link href={project.href} className="project-item-link">
                    {project.title}
                  </Link>
                </h2>
                <div className="project-meta">
                  <p className="project-description">{project.description}</p>
                  {project.tags ? (
                    <p className="project-tags">
                      {project.tags.map((tag, index) => (
                        <span key={tag}>
                          {index > 0 ? (
                            <span
                              className="project-tags-sep"
                              aria-hidden="true"
                            >
                              {" "}
                              ·{" "}
                            </span>
                          ) : null}
                          <span>{tag}</span>
                        </span>
                      ))}
                    </p>
                  ) : null}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
