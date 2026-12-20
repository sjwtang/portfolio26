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
import { OutlineButton } from "@/components/OutlineButton";

export const metadata: Metadata = {
  title: "NaviPath: AI-Assisted Mitosis Search",
};

export default function NaviPathPage() {
  return (
    <article className="case-study">
      <CaseHero
        title="NaviPath: AI-Assisted Mitosis Search"
        subtitle="Integrating artificial intelligence to enhance pathologist workflows in identifying mitoses"
        image="/images/navipath-hero.png"
        imageAlt="Laptop displaying image of tissue scan"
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
                <strong>Problem:</strong> Pathologists spend time navigating
                digitized tissue scans to locate mitoses. While AI-assisted solutions may help streamline the process, tools need to be designed to retain human
                control and trust when working with such recommendations.
              </li>
              <li>
                <strong>What I did:</strong> Led UX research and design for
                NaviPath, an AI-assisted navigation tool that guides
                pathologists through tissue scans using filterable
                recommendations. Synthesized user interviews, iterated on design solutions, and planned and moderated usability tests to validate the design.
              </li>
              <li>
                <strong>Outcome:</strong> In a study with 15 pathologists,
                NaviPath significantly improved navigation efficiency,
                precision, and recall (p&lt;0.05). The resulting publication received
                an Honorable Mention at ACM CHI 2023.
              </li>
            </ul>
            <div className="case-tldr-actions">
              <a className="case-tldr-jump" href="#final-shipped-designs">
                Jump to shipped designs ↓
              </a>
            </div>
          </div>
        }
        metaLeft={[
          { label: "Role", value: "UX Designer" },
          { label: "Collaborators", value: "Ph.D. Researcher & Project Lead" },
        ]}
        metaRight={[
          { label: "Timeline", value: "Jan 2022 – Apr 2022" },
          { label: "Tools", value: "Adobe XD, Miro" },
        ]}
        skills={[
          "UX Research",
          "Personas",
          "User Flows",
          "Wireframing",
          "Prototyping",
          "Usability Testing",
        ]}
      />

      <div className="case-shell case-body prose-case">
        <hr className="case-divider" />

        <CaseTextBlock>
          <h2>
            Overview: helping pathologists optimize the mitosis-identifying
            process
          </h2>
          <p>
            Areas of mitosis can suggest the presence of meningioma, which is
            something pathologists routinely check for when evaluating digitized
            tissue scans. To leverage the help of artificial intelligence in the medical
            domain, we sought to design a tool that could help pathologists find
            mitoses more efficiently.
          </p>
          <p>
            Our solution is NaviPath: an AI-enabled navigational tool that helps
            pathologists identify areas of mitosis based on a set of interactive
            cellular criteria telling users where to look. NaviPath is built upon
            a digital pathology viewer and guides pathologists through levels of
            magnification with AI recommendations.
          </p>
          <p>
            As a UX designer, I led the user research and design process from
            synthesizing user research, designing a prototype, and moderating
            usability tests to uncover insights on how pathologists interact with
            AI systems.
          </p>
        </CaseTextBlock>

        <CaseImage caption="Reviewing tissue slides and identifying mitotic figures in a digital pathology viewer" framed>
          <div className="case-photo-with-credit">
            <ExpandableImage
              src="/images/np-person-viewing-pathology.jpeg"
              alt="Person reviewing digital tissue slides"
              width={1365}
              height={768}
              fillTrigger
              style={{ width: "100%", height: "auto" }}
              unoptimized
            />
            <span className="case-photo-credit">
              Photo source: Philips IntelliSite Pathology Solution
            </span>
          </div>
        </CaseImage>

        <hr className="case-divider" />

        <CaseTextBlock>
          <CaseSectionLabel>DISCOVERY</CaseSectionLabel>
          <h2>Synthesizing data from user interviews</h2>
          <p>
            I analyzed 6 user interviews that focused on learning about the
            pathologist navigation process.
          </p>
          <p>We found that pathologists tended to:</p>
          <ol>
            <li>
              View scans holistically at a low magnification, then at regions of
              interest in higher magnifications
            </li>
            <li>
              Use macroscopic patterns visible in low magnifications to locate
              regions of interest
            </li>
            <li>Search systematically in high magnifications</li>
          </ol>
        </CaseTextBlock>

        <CaseImage
          src="/images/np-interview-data.png"
          alt="Interview data showing pathologist navigation patterns"
          width={1525}
          height={280}
          framed
          objectFit="cover"
          unoptimized
        />

        <CaseTextBlock>
          <p>
            Using this data, I created a post-graduate year 4 pathology resident
            persona to guide our focus on the target users.
          </p>
        </CaseTextBlock>

        <CaseImage
          src="/images/np-persona.png"
          alt="Pathology resident persona"
          width={1024}
          height={757}
          caption="Pathology resident persona"
          framed
          objectFit="cover"
          unoptimized
        />

        <hr className="case-divider" />

        <CaseTextBlock>
          <h2>Finding mitoses in digitized tissue scans is time-consuming</h2>
          <p>
            Previous literature suggests pathologist constraints with time,
            focus, and price when using digital pathology tools compared to
            traditional microscopes. Additionally, pathologists have been found
            to generally prefer retaining agency when working with AI systems.
          </p>
          <p>
            While we wanted the system to integrate AI, it was important to
            encourage more human engagement, rather than leading with AI.
          </p>
        </CaseTextBlock>

        <CaseCallout caption="Problem statement">
          <p className="lead">
            How might we implement a <strong>navigation system that can provide AI
              recommendations to pathologists</strong> identifying mitosis, without
            disrupting their current workflow?
          </p>
        </CaseCallout>

        <CaseTextBlock>
          <h2>Levels of magnification needed in the mitosis workflow</h2>
          <p>
            One of the technical needs involved four levels of magnification that
            pathologists could use to look for mitosis: a tissue level that shows
            the entire scan, a local level that magnifies enough to show cellular
            structures, a cellular level, and a mitotic level for detailed
            inspection.
          </p>
          <p>
            I created a user flow to visualize how interactions between levels
            would take place, in which we found that the system would essentially
            be a tree traversal: users would be able to follow down a path of
            recommendations across magnification levels.
          </p>
        </CaseTextBlock>

        <CaseImage
          caption="User tasks and flow (snapshot) demonstrate interactions with the magnification levels"
          framed
          frameStyle={{
            flexDirection: "column",
            gap: 20,
            alignItems: "center",
            justifyContent: "flex-start",
          }}
        >
          <ExpandableImage
            src="/images/np-tasks.jpg"
            alt="Miro board with user task sticky notes"
            width={1209}
            height={382}
            fillTrigger
            style={{ width: "100%", height: "auto" }}
          />
          <ExpandableImage
            src="/images/np-requirements.jpg"
            alt="User flow snapshot"
            width={1581}
            height={768}
            fillTrigger
            style={{ width: "100%", height: "auto" }}
          />
        </CaseImage>

        <CaseTextBlock>
          <h2>A need for a multi-faceted, self-explainable, and adjustable system</h2>
          <p>
            We also had to prioritize a couple of points across different
            dimensions as system requirements shifted throughout the design process. We needed to consider:
          </p>
          <ol>
            <li>
              <strong>Considering users:</strong> how do we logically present the recommendations
              to pathologists?
            </li>
            <li>
              <strong>Considering human-computer interaction:</strong> what designs can properly
              convey our intended function?
            </li>
            <li>
              <strong>Considering AI:</strong> what is needed for mitosis detection and how can we
              justify our recommendations?
            </li>
          </ol>
        </CaseTextBlock>

        <hr className="case-divider" />

        <CaseTextBlock>
          <CaseSectionLabel>DESIGN</CaseSectionLabel>
          <h2>Exploring navigation across tissue and cell views</h2>
          <p>
            Wireframes for the tissue and cell levels helped fuel exploration
            around how to incorporate potential elements of the system based on
            research. We iterated on prioritized features based on research findings, such as recommendation
            hotspots and criteria filters.
          </p>
        </CaseTextBlock>

        <CaseImage
          caption="Wireframes showing recommendation boxes and action sidebar"
          framed
          frameStyle={{
            flexDirection: "column",
            gap: 20,
            alignItems: "center",
            justifyContent: "flex-start",
          }}
        >
          <ExpandableImage
            src="/images/np-recommendations.png"
            alt="NaviPath recommendation hotspots"
            width={1220}
            height={768}
            fillTrigger
            style={{ width: "100%", height: "auto" }}
          />
          <ExpandableImage
            src="/images/np-criteria.png"
            alt="NaviPath mitosis criteria filters"
            width={1222}
            height={768}
            fillTrigger
            style={{ width: "100%", height: "auto" }}
          />
        </CaseImage>

        <CaseImage
          src="/images/np-criteria-iterations.png"
          alt="Iterations of criteria to filter recommendations"
          width={1387}
          height={389}
          caption="Iterations of criteria to filter recommendations"
          framed
        />

        <CaseTextBlock>
          <h2>Exploring how to represent mitosis criteria</h2>
          <p>
            One challenge was determining how to represent the criteria that
            users could toggle to actively filter recommendations. During the
            first round of testing, we opted to include six different criteria
            in the interface and continued refining how they were presented.
          </p>
        </CaseTextBlock>

        <CaseImage
          src="/images/np-iterations.png"
          alt="Design iterations of the system interface"
          width={1211}
          height={1155}
          caption="Design iterations of the system interface across different magnification levels"
          framed
        />

        <hr className="case-divider" />

        <CaseTextBlock>
          <CaseSectionLabel>TEST</CaseSectionLabel>
          <h2>Evaluating workflows, usability, and user expectations</h2>
          <p>To validate the proposed designs, I developed a usability testing discussion guide and moderated sessions with four participants. The study focused on three key areas:</p>
          <ol>
            <li>
              Assessing whether pathologists could understand and apply the criteria presented by the system
            </li>
            <li>
              Determining whether the assumptions about the users&apos; workflow
              correspond with the users&apos; mental models, and
            </li>
            <li>
              Identifying inconsistencies, usability issues, and friction points across the interface and interactions.
            </li>
          </ol>
          <p>
            The session was structured in four parts: a project overview, system
            function section, co-design session, and design review.
          </p>
        </CaseTextBlock>

        <CaseImage
          src="/images/np-testing.png"
          alt="Moderating usability testing sessions at the lab"
          width={1209}
          height={357}
          caption="Moderating usability testing sessions at the lab"
          framed
        />
        <CaseTextBlock>
          <p>
            A key finding focused around recommendations: one participant mentioned the “cellular intensity” criterion was not as relevant to the recommendations as the others. Additionally, we found that it would be more understandable to word the criterion of “mitosis uncertainty” as “mitosis certainty,” which was a theme observed across multiple sessions.
          </p>
        </CaseTextBlock>
        <hr className="case-divider" />

        <CaseTextBlock>
          <CaseSectionLabel>TEST</CaseSectionLabel>
          <h2>Assessing accuracy and workflow efficiency of human-AI collaboration</h2>
          <p>
            We shifted our focus from testing ease of use to evaluating accuracy
            and effectiveness when using the system. The next round of testing
            aimed at validating NaviPath against using only human or only AI
            approaches.
          </p>
          <ol>
            <li>Does NaviPath lead to higher quality mitosis reporting?</li>
            <li>Will NaviPath save pathologists&apos; time and effort?</li>
            <li>Does NaviPath add value to participants&apos; workflow?</li>
          </ol>
          <p>
            Three testing conditions were created, where pathologists (n=15)
            either:
          </p>
          <ol>
            <li>
              Navigated a pathology tumor scan viewer without any AI assistance
            </li>
            <li>Navigated using NaviPath, or</li>
            <li>Were compared to an AI-automatic reporting system</li>
          </ol>
          <p>
            Participant interactions, reporting of mitoses, and time-elapsed were
            recorded.
          </p>
        </CaseTextBlock>

        <CaseImage
          src="/images/np-mvp.png"
          alt="High fidelity developed NaviPath screen"
          width={1209}
          height={422}
          caption="NaviPath MVP displaying hotspots of mitosis areas"
          framed
        />

        <CaseTextBlock>
          <CaseSectionLabel>FINDINGS</CaseSectionLabel>
          <h2>Greater efficiency and better performance with NaviPath</h2>
          <p>
            We found that <strong>NaviPath produced significantly better performance
              compared to manual navigation and higher precision and recall
              compared to the AI-only system</strong>.
          </p>
          <p>
            Though participants spent more time on average using NaviPath, they
            saw significantly more mitoses in unit time compared to manual
            navigation.
          </p>
          <p>
            And lastly, panning and zooming interactions were significantly
            reduced using NaviPath compared to manual navigation.
          </p>
        </CaseTextBlock>

        <section
          className="np-final-designs-section"
          aria-labelledby="final-shipped-designs"
        >
          <div className="case-shell np-final-designs-inner">
            <CaseTextBlock>
              <CaseSectionLabel>THE SOLUTION</CaseSectionLabel>
              <h2 id="final-shipped-designs">
                Combining AI recommendations with pathologist expertise
              </h2>
            </CaseTextBlock>

            <div className="np-final">
              <ExpandableImage
                src="/images/np-final.png"
                alt="Final NaviPath interface"
                width={768}
                height={874}
                fillTrigger
                style={{ width: "100%", maxWidth: "100%", height: "auto" }}
              />
              <div className="np-final-copy">
                <p className="np-final-title">
                  Exploring tissue with AI-guided recommendations
                </p>
                <p>
                  AI-generated recommendations highlight potential areas of interest at both the tissue and cellular levels, allowing pathologists to progressively examine regions in greater detail.
                </p>
              </div>
            </div>
          </div>
        </section>

        <figure className="np-pathologist-background">
          <ExpandableImage
            src="/images/np-pathologist-photo.jpeg"
            alt="Microscope and computer in a pathology lab"
            width={1456}
            height={768}
            fillTrigger
            quality={100}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div className="np-cell-level-overlay">
            <ExpandableImage
              src="/images/np-cell-level.png"
              alt="NaviPath cell-level interface"
              width={1363}
              height={768}
              fillTrigger
              quality={100}
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        </figure>

        <CaseTextBlock>
          <h2>
            Impact
          </h2>
          <p>
            The resulting paper, “Augmenting Pathologists with
            NaviPath: Design and Evaluation of a Human-AI Collaborative
            Navigation System“, received an <strong className="text-semibold">Honorable Mention at ACM CHI 2023</strong>. Access is available via the ACM digital library.
          </p>
          <p>
            Overall, we found that navigation efficiency, participant precision,
            and recall for identifying target pathology patterns were
            significantly improved (p&lt;0.05) using NaviPath.</p>
          <p>
            <OutlineButton
              href="https://dl.acm.org/doi/10.1145/3544548.3580694"
              className="case-tldr-jump"
            >
              Access publication
            </OutlineButton>
          </p>

        </CaseTextBlock>
        <hr className="case-divider" />

        <CaseTextBlock>
          <CaseSectionLabel>REFLECTION</CaseSectionLabel>
          <h2>Learnings</h2>
          <ul>
            <li>
              It was a challenging and novel experience designing within the
              medical space and in consideration of such complex design
              requirements.
            </li>
            <li>
              With a more flexible timeline, it would have been helpful to
              continue ideating on features and testing design ideas early.
            </li>
            <li>
              Establishing a set routine to follow for each testing session and
              encouraging the exploration of ideas will help continue uncovering
              more in future studies.
            </li>
          </ul>
        </CaseTextBlock>

        <BackToTop />
      </div>
    </article>
  );
}
