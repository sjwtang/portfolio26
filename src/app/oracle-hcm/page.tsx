import type { Metadata } from "next";
import { BackToTop } from "@/components/BackToTop";
import {
  CaseCallout,
  CaseHero,
  CaseImage,
  CaseSectionLabel,
  CaseTextBlock,
} from "@/components/CaseStudy";
import { ExpandableImage } from "@/components/ExpandableImage";

export const metadata: Metadata = {
  title: "Oracle HCM: Nurse Self-Scheduling",
};

export default function OraclePage() {
  return (
    <article className="case-study">
      <CaseHero
        title="Oracle HCM: Nurse Self-Scheduling"
        subtitle="Helping nurses sign up for their desired shifts"
        image="/images/oracle-hero.png"
        imageAlt="Nurse self-scheduling product collage with a month calendar, an AI prompt for night shifts, and a day-level recommended schedule"
        imageWidth={2303}
        imageHeight={791}
        imageQuality={100}
        imageUnoptimized
        fullBleed
        divider={false}
        tldr={
          <div className="case-tldr">
            <h2 className="case-tldr-heading">TL;DR</h2>
            <ul className="case-tldr-list">
              <li>
                <strong>Problem:</strong> Nurses plan their shifts weeks in
                advance while balancing hospital needs, seniority, and
                compliance rules. Existing tools make scheduling error-prone and
                mentally exhausting.
              </li>
              <li>
                <strong>What I did:</strong> Designed a mobile-first, AI-assisted
                self-scheduling experience that recommends compliant schedules
                and lets nurses refine them manually or using prompts. Presented
                design concepts to stakeholders and built high-fidelity
                prototypes.
              </li>
              <li>
                <strong>Outcome:</strong> My proposed approach was incorporated
                into the Human Capital Management (HCM) team&apos;s aspirational
                designs, influencing product vision and direction.
              </li>
            </ul>
            <div className="case-tldr-actions">
              <a className="case-tldr-jump" href="#final-designs">
                Jump to final designs ↓
              </a>
            </div>
          </div>
        }
        metaLeft={[
          { label: "Role", value: "UX Design Intern" },
          { label: "Team", value: "Workforce Management" },
        ]}
        metaRight={[
          { label: "Timeline", value: "May 2025 – Aug 2025" },
          { label: "Tools", value: "Figma, FigJam" },
        ]}
        skills={[
          "UX Research",
          "Interaction Design",
          "Component Usage & Patterns",
          "Wireframing",
          "Prototyping",
          "Storytelling",
        ]}
      />

      <div className="case-shell case-body prose-case">
        <hr className="case-divider" />

        <CaseTextBlock>
          <h2>Overview: helping nurses plan their busy schedules</h2>
          <p>
            Nurses have complex schedules that vary week-to-week, especially in
            inpatient settings where 24/7, round the clock coverage is needed. In
            a process called self-scheduling, nurses typically sign up for shifts
            they want to work - something that is done 8 to 10 weeks in advance.
            Whether they actually get assigned the shifts they want depends on
            several factors ranging from hospital needs, seniority status, and
            more.
          </p>
          <p>
            Currently, leading industry tools provide inefficient workflows for
            nurses to manage their complex schedules. Some nurses even switch
            between third party apps to plan their schedules for the upcoming
            scheduling period, which typically ranges from 4-6 weeks.
          </p>
        </CaseTextBlock>

        <CaseImage
          src="/images/oracle-timeline.png"
          alt="Nurse looking at a phone beside a timeline from August to October, with the quote “It's August, and I already need to pick my shifts for October.” August is labeled Choose shifts and October is labeled Shifts start."
          width={1024}
          height={297}
          caption="Example of self-scheduling timeline"
          framed
          quality={100}
          unoptimized
        />

        <CaseTextBlock>
          <p>
            In efforts to effectively plan and maintain schedules that mesh well
            with their personal life and benefit work-life balance, how might we
            streamline the nurse self-scheduling process and design a mobile
            experience that helps nurses easily sign up for shifts they want to
            work?
          </p>
          <p>
            As a UX Design Intern, I explored different ways to meet nurse needs
            in the scheduling process and collaborated with researchers and
            designers to design a self-scheduling mobile experience.
          </p>
        </CaseTextBlock>

        <hr className="case-divider" />

        <CaseTextBlock>
          <CaseSectionLabel>RESEARCH</CaseSectionLabel>
          <h2>Nurses face a complex, error-prone scheduling process</h2>
          <p>
            Based on the UXR team&apos;s findings, there were 3 main pain points that I used to motivate my design
            solutions. These included:
          </p>
          <ol className="oracle-pain-list">
            <li>Current workflows for choosing shifts are inefficient and error-prone</li>
            <li>There is a constant concern of accidentally overscheduling shifts</li>
            <li>Strategizing and comparing alternate shift options is mentally exhausting</li>
          </ol>
          <p>
            With shifts ranging from day, evening, and night, nurses have to consider their personal needs and preferences, while also ensuring they are meeting requirements.
          </p>
        </CaseTextBlock>

        <CaseImage
          framed
          frameClassName="oracle-research-comparison"
          caption="Nurses unable to effectively plan and visualize their scheduling commitments"
        >
          <div className="oracle-research-copy">
            <p className="acme-final-title">
              Lack of scheduling clarity
            </p>
            <p className="oracle-image-comparison-copy">
              Existing tools make it difficult to visualize upcoming shifts and
              understand schedule availability at a glance
            </p>
          </div>
          <ExpandableImage
            src="/images/oracle-research-calendar.png"
            alt="Monthly work calendar showing daily shifts and a list of time-off requests"
            width={1237}
            height={726}
            fillTrigger
            unoptimized
            style={{ width: "100%", height: "auto" }}
          />
        </CaseImage>

        <CaseTextBlock>
          <p>
            To address these challenges, I needed to design a tool that would help
            nurses plan ahead, while giving them the freedom and control to choose
            the shifts they want and understand where they are committed to work.
          </p>
        </CaseTextBlock>

        <CaseCallout caption="Problem statement">
          <p className="lead">
            How might we{" "}
            <strong>redesign the employee self-scheduling flow</strong> to
            benefit nurse wellbeing, reduce burnout, and improve work-life
            balance?
          </p>
        </CaseCallout>

        <CaseTextBlock>
          <p>
            Using a registered nurse as my persona, the nurse&apos;s
            primary goal is to build a work schedule that fits with personal life.
          </p>
          <p>
            In order to achieve this primary goal, sub goals that will help include:
          </p>
          <ul>
            <li>
              <strong className="text-semibold">
                Viewing and comparing all available shifts
              </strong>{" "}
              to choose the best match based on shift needs and preferences
            </li>
            <li>
              <strong className="text-semibold">Visualizing shifts</strong> to
              understand commitments to work
            </li>
            <li>
              <strong className="text-semibold">
                Meeting scheduling requirements
              </strong>{" "}
              to maintain compliance with hospital rules and state laws
            </li>
            <li>
              <strong className="text-semibold">
                Getting help identifying suitable shifts
              </strong>{" "}
              to make informed decisions about a schedule
            </li>
          </ul>
        </CaseTextBlock>

        <hr className="case-divider" />

        <CaseTextBlock>
          <CaseSectionLabel>IDEATION</CaseSectionLabel>
          <h2>Exploring concepts to better visualize shifts using a bird&apos;s-eye view</h2>
          <p>
            Initial ideas focused on helping improve the experience when viewing shifts across a period. Through design reviews, I explored ways to balance a high-level overview with the ability to inspect individual weeks.
          </p>
        </CaseTextBlock>

        <div className="oracle-wireframe-stack">
          <CaseImage
            framed
            caption="Initial exploration: month view with shift selection popup"
          >
            <div className="oracle-wireframe-image">
              <ExpandableImage
                src="/images/oracle-concept-wireframes.png"
                alt="Early nurse self-scheduling concepts showing a month calendar and shift selection details"
                width={768}
                height={801}
                fillTrigger
                unoptimized
                style={{ width: "100%", height: "auto" }}
              />
            </div>
          </CaseImage>

          <CaseImage
            framed
            caption="Final design direction: month view with week drill down"
          >
            <div className="oracle-wireframe-image">
              <ExpandableImage
                src="/images/oracle-final-design-direction.png"
                alt="Final nurse self-scheduling design direction showing a month calendar and week view shift details"
                width={768}
                height={800}
                fillTrigger
                unoptimized
                style={{ width: "100%", height: "auto" }}
              />
            </div>
          </CaseImage>
        </div>

        <CaseTextBlock>
          <p>
            Because presenting a calendar of shifts and drilling down to a week view would provide optimal viewing space for nurses to understand overall commitments and browse detailed shift information on demand, I adopted a combined month to week view.
          </p>
        </CaseTextBlock>
        <CaseTextBlock>
          <h2>Enhancing the scheduling experience with AI-assisted workflows</h2>
          <p>
            Given the nature of scheduling requirements and personal needs, there was an opportunity to explore
            how AI could help surface viable scheduling options to{" "}
            <strong>
              reduce the initial manual work of building a schedule from scratch
            </strong>
            .
          </p>
          <p>
            Instead of nurses starting from an empty schedule, I proposed that the
            system can automatically recommend a schedule and indicate days with compatible shifts based on known preferences, needs and requirements.
          </p>
        </CaseTextBlock>

        <CaseImage
          framed
          frameClassName="oracle-ai-schedule-comparison oracle-ai-schedule-text-left"
          caption="View AI-recommended schedule and compatible shift days"
        >
          <div className="oracle-ai-schedule-copy">
            <p>
              <strong>A smarter starting point for scheduling</strong>
            </p>
            <p className="oracle-image-comparison-copy">
              AI identifies additional compatible shifts, highlighting available options directly on the calendar
            </p>
          </div>
          <ExpandableImage
            src="/images/oracle-ai-recommended.png"
            alt="Two phone screens showing self-scheduling calendars, with a callout highlighting an AI-compatible shift"
            width={850}
            height={768}
            fillTrigger
            quality={100}
            unoptimized
            style={{ width: "100%", height: "auto" }}
          />
        </CaseImage>

        <CaseTextBlock>
          <p>
            <em>
              What happens if a nurse has a new constraint that
              wasn&apos;t considered in the initial recommended schedule?
            </em>
          </p>
          <p>
            To account for this use case, I also designed a workflow to
            help dynamically generate new, optimized schedule alternatives using a prompt. This way, nurses can{" "}
            <strong>
              quickly adjust complex schedules without manually searching for
              compatible shifts, while ensuring their scheduling requirements are
              met
            </strong>
            .
          </p>
          <p>
            For example, if a nurse could no
            longer work a scheduled day, they could simply add this constraint and the system can propose new scheduling options that avoid putting shifts in conflict.
          </p>
        </CaseTextBlock>

        <CaseImage
          framed
          frameClassName="oracle-ai-schedule-comparison"
          caption="Use AI to edit and generate alternate schedules that match personal requirements"
        >
          <div className="oracle-ai-edits-image">
            <ExpandableImage
              src="/images/oracle-ai-edits.png"
              alt="Two phone screens showing a nurse prompting for a schedule change and reviewing generated alternatives"
              width={768}
              height={798}
              fillTrigger
              quality={100}
              unoptimized
              style={{ width: "100%", height: "auto" }}
            />
          </div>
          <div className="oracle-ai-schedule-copy">
            <p>
              <strong>Schedules that adapt to changing needs</strong>
            </p>
            <p className="oracle-image-comparison-copy">
              Nurses can introduce new scheduling constraints or preferences,
              and AI generates alternative schedules that accommodate their
              updated requirements
            </p>
          </div>
        </CaseImage>
        <CaseTextBlock>
          <p>
            The final experience brings together intuitive shift selection, clear schedule visualization, and AI-assisted recommendations. Nurses can plan their schedules with greater visibility while maintaining control over their scheduling decisions.
          </p>
        </CaseTextBlock>

        <section
          className="oracle-final-designs-section"
          aria-labelledby="final-designs"
        >
          <div className="case-shell oracle-final-designs-inner">
            <CaseTextBlock>
              <CaseSectionLabel>THE SOLUTION</CaseSectionLabel>
              <h2 id="final-designs">More control, less scheduling effort</h2>
            </CaseTextBlock>

            <div className="acme-finals">
              <div className="acme-final oracle-final oracle-final-horizontal">
                <div className="oracle-final-horizontal-image">
                  <ExpandableImage
                    src="/images/oracle-identify-shifts.webp"
                    alt="Animated phone mockup showing a nurse's self-scheduling calendar and suitable shifts"
                    width={438}
                    height={894}
                    unoptimized
                    fillTrigger
                    style={{ width: "100%", height: "auto" }}
                  />
                </div>
                <div className="acme-final-copy">
                  <p className="acme-final-title">
                    Easily identify suitable shifts and visualize schedules
                  </p>
                  <p className="acme-final-desc">
                    Nurses can pick shifts based on recommendations and
                    understand where they are committing to work
                  </p>
                </div>
              </div>
              <div className="acme-final oracle-final oracle-final-horizontal">
                <div className="oracle-final-horizontal-image">
                  <ExpandableImage
                    src="/images/oracle-stay-in-control.webp"
                    alt="Animated phone mockup showing a nurse's self-scheduling calendar"
                    width={438}
                    height={894}
                    unoptimized
                    fillTrigger
                    style={{ width: "100%", height: "auto" }}
                  />
                </div>
                <div className="acme-final-copy">
                  <p className="acme-final-title">
                    Stay in control without doing the heavy lifting
                  </p>
                  <p className="acme-final-desc">
                    Nurses can leverage AI to make edits and generate different
                    scheduling options
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CaseTextBlock>
          <h2>Impact</h2>
          <p>
            My approach was adopted into the
            team&apos;s aspirational designs, influencing the
            vision and product direction.
          </p>
        </CaseTextBlock>

        <hr className="case-divider" />

        <CaseTextBlock>
          <CaseSectionLabel>REFLECTION</CaseSectionLabel>
          <h2>Learnings</h2>
          <p>
            Some learnings, among many others, that I will be taking with me
            include:
          </p>
          <ul>
            <li>not losing sight of user goals while designing</li>
            <li>
              making sure I&apos;m focusing on a specific problem and that
              it&apos;s the right problem, and
            </li>
            <li>
              making sure I am effectively rationalizing and explaining the
              motivations behind my design decisions
            </li>
          </ul>
          <p>
            Thank you to my mentors and support team for the encouragement and
            making this project possible!
          </p>
        </CaseTextBlock>

        <BackToTop />
      </div>
    </article>
  );
}
