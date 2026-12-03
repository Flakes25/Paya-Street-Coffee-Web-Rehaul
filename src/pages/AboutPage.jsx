import PageHeader from "../components/ui/PageHeader";
import SectionHeading from "../components/ui/SectionHeading";
import AppImage from "../components/ui/AppImage";
import StatsRow from "../components/sections/StatsRow";
import CtaBanner from "../components/sections/CtaBanner";
import ValueCard from "../components/cards/ValueCard";
import TeamMemberCard from "../components/cards/TeamMemberCard";
import usePageTitle from "../hooks/usePageTitle";
import { brandStory } from "../data/brandStory";
import { brandValues } from "../data/brandValues";
import { teamMembers } from "../data/teamMembers";
import { branches } from "../data/branches";
import { menuItems } from "../data/menuItems";

const founders = teamMembers.filter((member) => member.isFounder);
const crew = teamMembers.filter((member) => !member.isFounder);

const aboutStats = [
  { id: "branches", value: branches.length, label: "Branches" },
  { id: "menu", value: menuItems.length, label: "Menu items" },
  { id: "team", value: teamMembers.length, label: "Team members" },
];

export default function AboutPage() {
  usePageTitle("About");

  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Our Story"
        subtitle="Who we are, what we do and the people behind every cup."
      />

      <section className="container py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <SectionHeading
              align="start"
              eyebrow="Who we are"
              title="Coffee for everyone in Pampanga"
              subtitle="Paya St. Coffee is a homegrown coffee shop in San Fernando, Pampanga. We serve affordable specialty-style drinks, fresh pastries and a welcoming spot for students, workers and families."
            />
            <p className="text-body-secondary">
              What we do is simple: make coffee people love at a price they can afford, then make
              sure everyone who walks in feels like a regular. We also host pop-ups, markets and
              workshops, and we sell merch and beans so you can take Paya home.
            </p>
            <StatsRow stats={aboutStats} />
          </div>
          <div className="col-lg-6">
            <div className="rounded-4 overflow-hidden shadow-sm">
              <AppImage folder="site" id="about" kind="cup" tone="cream" label="The Paya St. Coffee team and shop" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-body-tertiary py-5">
        <div className="container">
          <SectionHeading
            eyebrow="How it started"
            title="From one nook to six branches"
            subtitle="The Paya St. story in four short chapters."
          />
          <div className="row g-3 g-md-4">
            {brandStory.map((chapter, index) => (
              <div className="col-12 col-md-6 col-lg-3" key={chapter.id}>
                <article className="card h-100 border-0 shadow-sm p-4">
                  <p className="display-6 fw-bold text-primary mb-1">{index + 1}</p>
                  <h3 className="h5">{chapter.title}</h3>
                  <p className="text-body-secondary mb-0">{chapter.description}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-5">
        <SectionHeading
          eyebrow="What we believe"
          title="Our values"
          subtitle="The small promises behind every drink we serve."
        />
        <div className="row g-3 g-md-4">
          {brandValues.map((value) => (
            <div className="col-12 col-sm-6 col-lg-3" key={value.id}>
              <ValueCard value={value} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-body-tertiary py-5">
        <div className="container">
          <SectionHeading
            eyebrow="The team"
            title="Meet the people behind Paya"
            subtitle="Three friends started it. A growing crew keeps it going."
          />

          <h3 className="h5 text-center mb-3">Founders</h3>
          <div className="row g-3 g-md-4 justify-content-center mb-5">
            {founders.map((member) => (
              <div className="col-12 col-sm-6 col-lg-4" key={member.id}>
                <TeamMemberCard member={member} />
              </div>
            ))}
          </div>

          <h3 className="h5 text-center mb-3">The crew</h3>
          <div className="row g-3 g-md-4 justify-content-center">
            {crew.map((member) => (
              <div className="col-12 col-sm-6 col-lg-4" key={member.id}>
                <TeamMemberCard member={member} />
              </div>
            ))}
          </div>

          <p className="text-center text-body-secondary small mt-4 mb-0">
            Team roles and crew details are sample data for this website concept.
          </p>
        </div>
      </section>

      <CtaBanner
        title="Come say hi"
        text="Visit any branch, or send us a message. We would love to meet you."
        primaryLabel="Find a branch"
        primaryTo="/branches"
        secondaryLabel="Contact us"
        secondaryTo="/contact"
      />
    </>
  );
}