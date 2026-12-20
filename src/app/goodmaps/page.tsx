import Image from "next/image";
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
import { PhoneFrame } from "@/components/PhoneFrame";

export const metadata: Metadata = {
  title: "GoodMaps: Indoor Navigation",
};

export default function GoodMapsPage() {
  return (
    <article className="case-study">
      <CaseHero
        title="GoodMaps: Indoor Navigation"
        subtitle="Creating an accessible wayfinding app to navigate inside complex buildings"
        image="/images/goodmaps-hero.png"
        imageAlt="GoodMaps indoor navigation app screens"
        imageWidth={1600}
        imageHeight={995}
        imageQuality={100}
        imageUnoptimized
        fullBleed
        divider={false}
        heroFooter={
          <div className="gm-tool-logos">
            <a
              href="https://apps.apple.com/us/app/goodmaps-indoor-navigation/id6444539843"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download on the App Store"
            >
              <Image
                src="/images/gm-tool1.png"
                alt="Download on the App Store"
                width={84}
                height={25}
              />
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.goodmapsapp&pcampaignid=web_share"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get it on Google Play"
            >
              <Image
                src="/images/gm-tool2.png"
                alt="Get it on Google Play"
                width={85}
                height={25}
              />
            </a>
          </div>
        }
        tldr={
          <div className="case-tldr">
            <h2 className="case-tldr-heading">TL;DR</h2>
            <ul className="case-tldr-list">
              <li>
                <strong>Problem:</strong> GoodMaps needed to expand beyond an
                app designed primarily for blind users to support a broader
                range of visitors, including people with low vision, mobility
                limitations, and neurodivergent needs.
              </li>
              <li>
                <strong>What I did:</strong> Led end-to-end UX design of
                GoodMaps&apos; iOS and Android navigation app, from discovery
                through launch. Defined core navigation, search, building
                information, and onboarding experiences, collaborating with
                engineers and accessibility experts to validate usability.
              </li>
              <li>
                <strong>Outcome:</strong> Mobile app shipped to the Apple App Store and Google Play Store. Surpassed the quarterly monthly active
                user (MAU) target by 250%. The app was also used at the Paris
                2024 Olympics U.S. Training Center.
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
          {
            label: "Collaborators",
            value: "Senior UX Designer, UX Researcher and Human Factors Specialist, UI Designer, Product Manager, Software Engineers",
          },
        ]}
        metaRight={[
          { label: "Timeline", value: "Jul 2022 – Oct 2023" },
          { label: "Tools", value: "Axure RP, Figma, Miro" },
        ]}
        skills={[
          "User Research",
          "Personas",
          "Journey Maps",
          "User Flows",
          "Information Architecture",
          "Wireframing",
          "Prototyping",
          "Interaction Design",
          "Accessibility Design",
          "User Acceptance Testing",
          "Focus Groups",
          "In-depth Interviews"
        ]}
      />

      <div className="case-shell case-body prose-case">
        <hr className="case-divider" />

        <figure
          className="case-figure"
          style={{ width: "fit-content", maxWidth: "100%", marginLeft: "auto", marginRight: "auto" }}
        >
          <ExpandableImage
            src="/images/gm-research.webp"
            alt="Research session collage"
            width={835}
            height={469}
            unoptimized
            style={{ width: 835, maxWidth: "100%", height: "auto" }}
          />
        </figure>

        <CaseTextBlock>
          <h2>
            Overview: a need for a universally accessible indoor navigation app
          </h2>
          <p>
            GoodMaps originated from the American Printing House for the Blind
            (APH) in 2019, with a mission to create digital maps for a trusted
            wayfinding experience.
          </p>
          <p>
            The flagship app, GoodMaps Explore, was originally designed for blind
            users and equipped with a bare visual interface. Business
            requirements suggested a need to create an indoor navigation solution
            that is universally accessible across a spectrum, including users with
            vision impairments, mobile limitations, neurodivergent users, and
            those without accessible needs. This would involve a redesign of the
            current app, but with experiences for a range of users in mind.
          </p>
          <p>
            As a UX designer, I helped lead the end-to-end design process of the
            new GoodMaps: Indoor Navigation app from ideation to launch of the
            iOS and Android apps.
          </p>
        </CaseTextBlock>

        <hr className="case-divider" />

        <CaseTextBlock>
          <CaseSectionLabel>RESEARCH</CaseSectionLabel>
          <h2>How do users prepare when visiting unfamiliar places?</h2>
          <p>
            The project kicked off with discovery research to better understand
            users and their journeys. We conducted focus groups with sighted
            participants to learn about steps taken when planning trips to complex
            locations like airports or malls.
          </p>
          <p>
            Along with focus groups, we also conducted dyad interviews with blind
            and low vision participants to gain perspective on sentiments,
            appreciations, and frustrations when using navigation tools.
          </p>
        </CaseTextBlock>

        <figure className="case-figure">
          <div className="case-image-frame gm-frame-boards">
            <ExpandableImage
              src="/images/gm-board1.png"
              alt="Board with sticky notes describing different app features"
              width={1612}
              height={674}
              fillTrigger
              style={{ width: "100%", height: "auto" }}
            />
          </div>
          <div className="case-quote-with-mark case-quote--center" style={{ maxWidth: 494 }}>
            <svg
              className="case-quote-mark"
              width="37"
              height="38"
              viewBox="0 0 37 38"
              fill="none"
              aria-hidden="true"
            >
              <g opacity="0.4">
                <path
                  d="M15.836 6.03805C15.997 6.29558 16.1056 6.58228 16.1558 6.88179C16.2059 7.1813 16.1966 7.48776 16.1283 7.78367C16.06 8.07957 15.9341 8.35913 15.7578 8.60638C15.5814 8.85363 15.3581 9.06373 15.1006 9.22468C12.2861 10.9778 10.0501 13.5209 8.67187 16.5368C10.0637 16.4204 11.4583 16.7269 12.6732 17.416C13.888 18.1052 14.8666 19.1451 15.4807 20.3995C16.0949 21.6539 16.3162 23.0645 16.1155 24.4468C15.9149 25.829 15.3017 27.1185 14.3562 28.1465C13.4107 29.1745 12.1769 29.8932 10.8162 30.2086C9.45557 30.5239 8.03141 30.4212 6.73009 29.9138C5.42876 29.4065 4.31088 28.5182 3.52268 27.3651C2.73449 26.212 2.3127 24.8479 2.3125 23.4512V23.3887C2.31501 23.2097 2.32273 23.0308 2.33562 22.8522C2.35644 22.5054 2.39806 22.0197 2.479 21.4231C2.64088 20.2368 2.95769 18.6019 3.59825 16.7657C4.87475 13.0889 7.46012 8.5448 12.6494 5.30268C12.9069 5.14173 13.1936 5.03307 13.4931 4.98292C13.7926 4.93277 14.0991 4.94211 14.395 5.01039C14.6909 5.07868 14.9705 5.20458 15.2177 5.3809C15.4649 5.55723 15.675 5.78053 15.836 6.03805ZM32.0235 6.03805C32.1844 6.29558 32.2931 6.58228 32.3433 6.88179C32.3934 7.1813 32.3841 7.48776 32.3158 7.78367C32.2475 8.07957 32.1216 8.35913 31.9453 8.60638C31.7689 8.85363 31.5456 9.06373 31.2881 9.22468C28.4736 10.9778 26.2376 13.5209 24.8594 16.5368C26.2512 16.4204 27.6458 16.7269 28.8607 17.416C30.0755 18.1052 31.0541 19.1451 31.6682 20.3995C32.2824 21.6539 32.5037 23.0645 32.303 24.4468C32.1024 25.829 31.4892 27.1185 30.5437 28.1465C29.5982 29.1745 28.3644 29.8932 27.0037 30.2086C25.6431 30.5239 24.2189 30.4212 22.9176 29.9138C21.6163 29.4065 20.4984 28.5182 19.7102 27.3651C18.922 26.212 18.5002 24.8479 18.5 23.4512V23.3887C18.5025 23.2097 18.5102 23.0308 18.5231 22.8522C18.5439 22.5054 18.5856 22.0197 18.6665 21.4231C18.8284 20.2368 19.1452 18.6019 19.7857 16.7657C21.0622 13.0889 23.6476 8.5448 28.8369 5.30268C29.0944 5.14173 29.3811 5.03307 29.6806 4.98292C29.9801 4.93277 30.2866 4.94211 30.5825 5.01039C30.8784 5.07868 31.1579 5.20458 31.4052 5.3809C31.6524 5.55723 31.8625 5.78053 32.0235 6.03805Z"
                  fill="#302A27"
                />
              </g>
            </svg>
            <p className="case-quote" style={{ textAlign: "left" }}>
              I’m a big sign person. So even like signs on the wall, or arrows
              on the floor, or something like that.. I’ll wander before I see
              somebody
            </p>
          </div>
        </figure>

        <CaseTextBlock>
          <h2>Themes around navigating independently and planning in advance</h2>
          <p>
            We found four main personas arise from the data with an overlap in
            their journeys. Our research findings were then used to prioritize a
            set of core features to be included in the app.
          </p>
          <p>
            Key themes uncovered through research ranged from desires for an
            increased sense of independence when navigating, to hopes of being
            able to learn about a location and mentally prepare for trips. For blind users, the level of detail provided about destinations without information overload as well as the accuracy of information was top of mind.
          </p>
        </CaseTextBlock>

        <CaseImage
          framed
          frameClassName="gm-frame-boards"
          caption="“The Explorer” persona"
        >
          <ExpandableImage
            src="/images/gm-persona.png"
            alt="User persona of the explorer persona"
            width={504}
            height={283}
            fillTrigger
            style={{ width: "100%", height: "auto" }}
          />
        </CaseImage>

        <CaseImage
          framed
          frameClassName="gm-frame-journey"
          caption="“The Explorer” journey before going, upon arrival, and finding a destination"
        >
          <ExpandableImage
            src="/images/gm-journey.jpg"
            alt='Customer journey map of the "Explorer" persona'
            width={504}
            height={651}
            fillTrigger
            style={{ width: "100%", height: "auto" }}
          />
        </CaseImage>
        <CaseTextBlock>
          <p>Based on the synthesized data from focus groups, interviews, and internal votes, our design recommendations focused on aspects such as:</p>
          <ol>
            <li>
              <strong className="text-semibold">
                Support for a map view
              </strong>{" "}
              that shows where you are and multiple routes to a destination
            </li>
            <li>
              <strong className="text-semibold">
                Enhancing the routing experience
              </strong>{" "} with haptics and tones</li>
            <li>Allowing users to <strong className="text-semibold">
              search for destinations using categories
            </strong>{" "} </li>
          </ol>
        </CaseTextBlock>
        <CaseCallout caption="Problem statement">
          <p className="lead">
            How might we make <strong>indoor navigation intuitive and accessible </strong> for people with diverse abilities and needs?
          </p>
        </CaseCallout>


        <hr className="case-divider" />

        <CaseTextBlock>
          <CaseSectionLabel>DESIGN SPRINT</CaseSectionLabel>
          <h2>Identifying key challenges and needs of indoor navigation</h2>
          <p>
            After wrapping up research, we entered a week-long design sprint to
            identify the top 5 challenges to solve with the product. This sprint
            consisted of an ideation workshop, storyboarding activity, and
            wireframing exercise, in which we produced a basic prototype and
            tested concepts with users.
          </p>
        </CaseTextBlock>

        <CaseImage
          framed
          frameClassName="oracle-ai-schedule-comparison oracle-ai-schedule-text-left"
          caption="Initial iteration of the design sprint prototype"
        >
          <div className="oracle-ai-schedule-copy">
            <p>
              <strong>Design sprint ideation and prototyping</strong>
            </p>
            <p className="oracle-image-comparison-copy">
              The team worked with Remake Labs to engage the product and executive team in collaborative exercises and brainstorming
            </p>
          </div>
          <div className="gm-sprint-image">
            <ExpandableImage
              src="/images/gm-sprint.webp"
              alt="GoodMaps design sprint prototype"
              width={768}
              height={797}
              fillTrigger
              quality={100}
              unoptimized
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        </CaseImage>

        <CaseTextBlock>
          <p>
            We then began our revision process to identify gaps and necessary
            features with the sprint prototype as a starting point.
          </p>
        </CaseTextBlock>
        <hr className="case-divider" />

        <CaseTextBlock>
          <CaseSectionLabel>IDEATION</CaseSectionLabel>
          <h2>Defining how to display building information, points of interest, and more</h2>
          <p>
            One of the biggest challenges when initially designing was identifying
            which features to prioritize while considering aspects like gaps in
            the prototype, items voted as priority, and other technical
            requirements due to a lack of clear product direction.
          </p>
          <p>
            I took lead in defining features for displaying information about
            buildings and points of interest, designing the building directory,
            and exploring how users could search for information within a
            building.
          </p>
          <p>
            While outlining the high level UX for each feature, we worked
            alongside the engineering team to validate designs and confirm
            technical feasibility. To ensure usability with screen readers, we
            created and reviewed accessible design prototypes with subject matter
            experts.
          </p>
        </CaseTextBlock>

        <CaseImage
          framed
          frameClassName="gm-frame-flow"
          caption="Use cases and user flows were created to define app features"
        >
          <ExpandableImage
            src="/images/gm-usecase.png"
            alt="Use case scenarios for first time app user"
            width={173}
            height={138}
            style={{ width: 173, maxWidth: "100%", height: "auto", flexShrink: 0 }}
          />
          <ExpandableImage
            src="/images/gm-flow.png"
            alt="User flow of first time app user"
            width={1006}
            height={463}
            fillTrigger
            style={{ width: "100%", height: "auto" }}
          />
        </CaseImage>

        <CaseTextBlock>
          <p>
            As user flows and information architecture were established for each
            feature, we created wireframes and defined interactions using
            mid-fidelity prototypes.
          </p>
          <p>
            Meanwhile, a design system, icon library, and UI mockups were also
            created in collaboration with the UI designer to guide engineers in implementation.
          </p>
        </CaseTextBlock>

        <CaseImage
          src="/images/gm-wireframes.png"
          alt="Low-fidelity wireframes and UI mockups"
          width={1211}
          height={625}
          framed
          frameClassName="gm-frame-wireframes"
          caption="Low-fidelity wireframes internally vetted, mid-fidelity prototypes built, and UI mockups created"
        />

        <hr className="case-divider" />

        <CaseTextBlock>
          <CaseSectionLabel>TEST</CaseSectionLabel>
          <h2>Evaluating how people find and follow indoor routes</h2>
          <p>
            We tested the designs across four rounds of user acceptance testing. In the first two, sighted participants tried a prototype remotely and walked us through what they expected at each step. We then ran in-person navigation tasks with sighted, blind, and low-vision participants to see how they used the app while moving through a building.
          </p>
          <p>
            One finding stood out: <strong className="text-semibold">some participants struggled to understand how to hold the phone while navigating, even after accessing the first-time user tutorial. </strong> The GoodMaps technology required a clear view from the phone&apos;s rear camera to determine someone&apos;s location inside a building and allow for routing. Four of seven blind or low-vision participants struggled to keep the camera positioned correctly while walking.
          </p>
        </CaseTextBlock>

        <CaseImage
          src="/images/gm-holding-phone-finding.webp"
          alt="Participants holding a phone in incorrect positions"
          width={1240}
          height={262}
          framed
          frameClassName="gm-frame-wireframes"
          caption="Participants were incorrectly holding the phone sideways, blocking the rear camera, or drooping their wrist while using the app"
        />

        <CaseTextBlock>
          <h2>From static instructions to an interactive tutorial</h2>
          <p>
            The camera finding led to a larger design challenge:{" "}
            <em>
              how do we help users understand and practice the proper way to hold
              the phone while routing? </em>

            To address this, I redesigned the original static tutorial into an interactive experience that gave users a chance to practice holding and aiming the phone before they needed it for directions.
          </p>
        </CaseTextBlock>

        <CaseImage
          src="/images/gm-original-tutorial.webp"
          alt="Original static tutorial"
          width={816}
          height={319}
          framed
          frameClassName="gm-frame-wireframes"
          imageStyle={{ width: 816, maxWidth: "100%", height: "auto", margin: "0 auto" }}
          unoptimized
          caption="The original tutorial illustrated how to hold the phone"
        />

        <CaseImage
          src="/images/gm-new-tutorial.webp"
          alt="Interactive tutorial"
          width={1278}
          height={313}
          framed
          frameClassName="gm-frame-wireframes"
          caption="The interactive version let users practice the motion"
        />

        <section
          className="gm-final-designs-section"
          aria-labelledby="final-shipped-designs"
        >
          <div className="case-shell gm-final-designs-inner">
            <CaseTextBlock>
              <CaseSectionLabel>THE SOLUTION</CaseSectionLabel>
              <h2 id="final-shipped-designs">
                Navigation that enables indoor exploration and accessible routing
              </h2>
            </CaseTextBlock>

            <div className="gm-screens">
              <div className="gm-screen">
                <PhoneFrame>
                  <ExpandableImage
                    src="/images/gm-screen-map.png"
                    alt="Mobile screen displaying indoor map"
                    width={219}
                    height={474}
                  />
                </PhoneFrame>
                <div className="gm-screen-copy">
                  <p className="gm-screen-title">Explore building maps</p>
                </div>
              </div>
              <div className="gm-screen">
                <PhoneFrame>
                  <ExpandableImage
                    src="/images/gm-screen-dir.png"
                    alt="Mobile screen displaying directory of destinations"
                    width={219}
                    height={474}
                  />
                </PhoneFrame>
                <div className="gm-screen-copy">
                  <p className="gm-screen-title">Find indoor destinations</p>
                </div>
              </div>
              <div className="gm-screen">
                <PhoneFrame>
                  <ExpandableImage
                    src="/images/gm-screen-route.png"
                    alt="Mobile screen displaying route preview"
                    width={219}
                    height={474}
                  />
                </PhoneFrame>
                <div className="gm-screen-copy">
                  <p className="gm-screen-title">Preview routes</p>
                </div>
              </div>
              <div className="gm-screen">
                <div className="gm-ar-screen">
                  <ExpandableImage
                    src="/images/gm-screen-nav.webp"
                    alt="Mobile screen displaying turn by turn directions"
                    width={736}
                    height={1492}
                    fillTrigger
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="gm-screen-copy">
                  <p className="gm-screen-title">
                    Follow turn-by-turn directions
                  </p>
                </div>
              </div>

              <div className="gm-conference-background">
                <figure className="case-figure gm-routing">
                  <PhoneFrame>
                    <ExpandableImage
                      src="/images/gm-routing.webp"
                      alt="Gif of routing through a conference hall"
                      width={219}
                      height={475}
                      caption="Routing at NAIDEX accessibility conference"
                      captionClassName="gm-routing-lightbox-caption"
                      unoptimized
                    />
                  </PhoneFrame>
                  <figcaption className="case-caption gm-routing-caption">
                    Routing at NAIDEX accessibility conference
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="gm-navigation-feature-section">
          <div className="gm-navigation-feature-grid">
            <div className="gm-navigation-feature-phone">
              <ExpandableImage
                src="/images/gm-navigation.webp"
                alt="GoodMaps navigation screen"
                width={578}
                height={1175}
                quality={100}
                unoptimized
                style={{ width: 245, maxWidth: "100%", height: "auto" }}
              />
            </div>
            <figure className="gm-navigation-feature-photo case-photo-with-credit">
              <ExpandableImage
                src="/images/gm-bvi-airport.webp"
                alt="Man walking with a cane through a transit station"
                width={1024}
                height={683}
                fillTrigger
                quality={100}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <span className="case-photo-credit">
                Photo source: Renascença, Manuel De Almei  da/Lusa
              </span>
            </figure>
          </div>
        </section>

        <figure className="gm-final-screens">
          <Image
            src="/images/gm-final-screens.webp"
            alt="GoodMaps final navigation screens"
            width={3200}
            height={1536}
            quality={100}
            unoptimized
            style={{ width: "100%", height: "auto" }}
          />
        </figure>

        <CaseTextBlock>
          <h2>Impact</h2>
          <p>
            After launching the app, we{" "}
            <strong className="text-semibold">
              increased our monthly average user (MAU) count by 250%
            </strong>{" "}
            and surpassed our quarterly goal. The app was also used at the{" "}
            <strong className="text-semibold">Paris 2024 Olympics</strong> U.S.
            Training Center.
          </p>
        </CaseTextBlock>

        <CaseImage
          src="/images/gm-olympics.png"
          alt="Hand holding phone showing GoodMaps app used at the Olympics"
          width={925}
          height={520}
          framed
          frameClassName="gm-frame-olympics"
          caption="GoodMaps app featured on NBS News, July 2024"
        />

        <div className="gm-testimonial">
          <div className="gm-testimonial-quote">
            <div
              className="case-quote-with-mark"
              style={{ width: 494, maxWidth: "100%", minWidth: 0 }}
            >
              <svg
                className="case-quote-mark"
                width="37"
                height="38"
                viewBox="0 0 37 38"
                fill="none"
                aria-hidden="true"
              >
                <g opacity="0.4">
                  <path
                    d="M15.836 6.03805C15.997 6.29558 16.1056 6.58228 16.1558 6.88179C16.2059 7.1813 16.1966 7.48776 16.1283 7.78367C16.06 8.07957 15.9341 8.35913 15.7578 8.60638C15.5814 8.85363 15.3581 9.06373 15.1006 9.22468C12.2861 10.9778 10.0501 13.5209 8.67187 16.5368C10.0637 16.4204 11.4583 16.7269 12.6732 17.416C13.888 18.1052 14.8666 19.1451 15.4807 20.3995C16.0949 21.6539 16.3162 23.0645 16.1155 24.4468C15.9149 25.829 15.3017 27.1185 14.3562 28.1465C13.4107 29.1745 12.1769 29.8932 10.8162 30.2086C9.45557 30.5239 8.03141 30.4212 6.73009 29.9138C5.42876 29.4065 4.31088 28.5182 3.52268 27.3651C2.73449 26.212 2.3127 24.8479 2.3125 23.4512V23.3887C2.31501 23.2097 2.32273 23.0308 2.33562 22.8522C2.35644 22.5054 2.39806 22.0197 2.479 21.4231C2.64088 20.2368 2.95769 18.6019 3.59825 16.7657C4.87475 13.0889 7.46012 8.5448 12.6494 5.30268C12.9069 5.14173 13.1936 5.03307 13.4931 4.98292C13.7926 4.93277 14.0991 4.94211 14.395 5.01039C14.6909 5.07868 14.9705 5.20458 15.2177 5.3809C15.4649 5.55723 15.675 5.78053 15.836 6.03805ZM32.0235 6.03805C32.1844 6.29558 32.2931 6.58228 32.3433 6.88179C32.3934 7.1813 32.3841 7.48776 32.3158 7.78367C32.2475 8.07957 32.1216 8.35913 31.9453 8.60638C31.7689 8.85363 31.5456 9.06373 31.2881 9.22468C28.4736 10.9778 26.2376 13.5209 24.8594 16.5368C26.2512 16.4204 27.6458 16.7269 28.8607 17.416C30.0755 18.1052 31.0541 19.1451 31.6682 20.3995C32.2824 21.6539 32.5037 23.0645 32.303 24.4468C32.1024 25.829 31.4892 27.1185 30.5437 28.1465C29.5982 29.1745 28.3644 29.8932 27.0037 30.2086C25.6431 30.5239 24.2189 30.4212 22.9176 29.9138C21.6163 29.4065 20.4984 28.5182 19.7102 27.3651C18.922 26.212 18.5002 24.8479 18.5 23.4512V23.3887C18.5025 23.2097 18.5102 23.0308 18.5231 22.8522C18.5439 22.5054 18.5856 22.0197 18.6665 21.4231C18.8284 20.2368 19.1452 18.6019 19.7857 16.7657C21.0622 13.0889 23.6476 8.5448 28.8369 5.30268C29.0944 5.14173 29.3811 5.03307 29.6806 4.98292C29.9801 4.93277 30.2866 4.94211 30.5825 5.01039C30.8784 5.07868 31.1579 5.20458 31.4052 5.3809C31.6524 5.55723 31.8625 5.78053 32.0235 6.03805Z"
                    fill="#302A27"
                  />
                </g>
              </svg>
              <p className="case-quote" style={{ textAlign: "left" }}>
                I’m so sorry I’m crying. That hit me really fast and really hard..
                if I had access to this in the places I travel.. I could go
                anywhere I wanted. I know that seems small to you because you can
                go anywhere at any time. I’ve never had that kind of independence.
                This app would change my life.”
              </p>
            </div>
            <p className="case-quote-attr gm-quote-attribution">
              – words shared by a blind participant during a research session
              while testing the beta app
            </p>
          </div>
        </div>

        <hr className="case-divider" />

        <CaseTextBlock>
          <CaseSectionLabel>REFLECTION</CaseSectionLabel>
          <h2>Learnings</h2>
          <ul>
            <li>
              My first in-house, end-to-end product launch taught me how to
              navigate cross-functional collaboration, incorporate diverse
              perspectives, and move a design forward alongside other designers
              and stakeholders.
            </li>
            <li>
              Testing assumptions early helped uncover gaps in my thinking,
              challenge initial design decisions, and guide the product toward
              solutions better grounded in user needs.
            </li>
            <li>
              I learned to critically evaluate user feedback and stakeholder
              input rather than act on every request at face value, balancing
              competing priorities while advocating for a thoughtful user
              experience.
            </li>
          </ul>
        </CaseTextBlock>

        <BackToTop />
      </div>
    </article>
  );
}
