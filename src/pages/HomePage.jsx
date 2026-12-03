import AppButton from "../components/ui/AppButton";
import AppImage from "../components/ui/AppImage";
import SectionHeading from "../components/ui/SectionHeading";
import HeroSection from "../components/sections/HeroSection";
import QuickLinkTiles from "../components/sections/QuickLinkTiles";
import StatsRow from "../components/sections/StatsRow";
import CtaBanner from "../components/sections/CtaBanner";
import MenuItemCard from "../components/cards/MenuItemCard";
import BranchCard from "../components/cards/BranchCard";
import EventCard from "../components/cards/EventCard";
import MerchCard from "../components/cards/MerchCard";
import usePageTitle from "../hooks/usePageTitle";
import { menuItems } from "../data/menuItems";
import { branches } from "../data/branches";
import { events } from "../data/events";
import { merchandise } from "../data/merchandise";
import { isUpcomingDate } from "../utils/formatters";

const topPicks = menuItems.filter((item) => item.isTopPick);
const featuredBranches = branches.slice(0, 3);
const featuredMerch = merchandise.filter((product) => product.categoryId !== "apparel").slice(0, 3);

const sortedEvents = [...events].sort((first, second) => first.eventDate.localeCompare(second.eventDate));
const upcomingEvents = sortedEvents.filter((event) => isUpcomingDate(event.eventDate));
const featuredEvents = (upcomingEvents.length > 0 ? upcomingEvents : sortedEvents).slice(0, 3);

const cityCount = new Set(branches.map((branch) => branch.city)).size;

const homeStats = [
  { id: "branches", value: branches.length, label: "Branches" },
  { id: "cities", value: cityCount, label: "Cities" },
  { id: "drinks", value: menuItems.length, label: "Menu items" },
];

export default function HomePage() {
  usePageTitle("");

  return (
    <>
      <HeroSection />
      <QuickLinkTiles />

      <section className="bg-body-tertiary py-5">
        <div className="container">
          <SectionHeading
            eyebrow="Signatures"
            title="Crafted to keep your day moving"
            subtitle="From bold espresso to smooth matcha, these are the drinks our regulars come back for."
          />
          <div className="row g-3 g-md-4">
            {topPicks.map((item) => (
              <div className="col-12 col-sm-6 col-lg-3" key={item.id}>
                <MenuItemCard item={item} />
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <AppButton to="/menu" isOutline>
              See the full menu
            </AppButton>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="rounded-4 overflow-hidden shadow-sm">
              <AppImage folder="site" id="story" kind="mug" tone="cream" label="Inside a Paya St. branch" />
            </div>
          </div>
          <div className="col-lg-6">
            <SectionHeading
              align="start"
              eyebrow="Our story"
              title="A little coffee nook with big plans"
              subtitle="Paya St. started as a small shop in San Fernando, built on one idea: good coffee should not cost a fortune."
            />
            <StatsRow stats={homeStats} />
            <div className="mt-4">
              <AppButton to="/about">Read our story</AppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-body-tertiary py-5">
        <div className="container">
          <SectionHeading
            eyebrow="Visit us"
            title="Find a Paya near you"
            subtitle="Open daily across San Fernando, Mexico, Angeles and Mabalacat."
          />
          <div className="row g-3 g-md-4">
            {featuredBranches.map((branch) => (
              <div className="col-12 col-md-6 col-lg-4" key={branch.id}>
                <BranchCard branch={branch} />
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <AppButton to="/branches" isOutline>
              View all branches
            </AppButton>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <SectionHeading
          eyebrow="Events & pop-ups"
          title="Catch Paya out and about"
          subtitle="Markets, workshops and community nights across Pampanga."
        />
        <div className="row g-3 g-md-4">
          {featuredEvents.map((event) => (
            <div className="col-12 col-md-6 col-lg-4" key={event.id}>
              <EventCard event={event} />
            </div>
          ))}
        </div>
        <div className="text-center mt-4">
          <AppButton to="/events" isOutline>
            All events
          </AppButton>
        </div>
      </section>

      <section className="bg-body-tertiary py-5">
        <div className="container">
          <SectionHeading
            eyebrow="Merch"
            title="Bring a little Paya with you"
            subtitle="Coffee beans, mugs and everyday merch."
          />
          <div className="row g-3 g-md-4">
            {featuredMerch.map((product) => (
              <div className="col-12 col-sm-6 col-lg-4" key={product.id}>
                <MerchCard product={product} />
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <AppButton to="/merch" isOutline>
              Shop all merch
            </AppButton>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Thirsty yet?"
        text="Order for pickup or delivery from your nearest branch."
        primaryLabel="Order now"
        primaryTo="/order"
        secondaryLabel="Find a branch"
        secondaryTo="/branches"
      />
    </>
  );
}