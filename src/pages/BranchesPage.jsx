import { useMemo, useState } from "react";
import PageHeader from "../components/ui/PageHeader";
import FilterTabs from "../components/ui/FilterTabs";
import EmptyState from "../components/ui/EmptyState";
import SectionHeading from "../components/ui/SectionHeading";
import CtaBanner from "../components/sections/CtaBanner";
import BranchCard from "../components/cards/BranchCard";
import usePageTitle from "../hooks/usePageTitle";
import { branches } from "../data/branches";
import { formatTime } from "../utils/formatters";

const uniqueCities = [...new Set(branches.map((branch) => branch.city))];

const cityOptions = [
  { id: "all", label: "All" },
  ...uniqueCities.map((city) => ({ id: city, label: city })),
];

export default function BranchesPage() {
  usePageTitle("Branches");

  const [activeCityId, setActiveCityId] = useState("all");

  const visibleBranches = useMemo(
    () => branches.filter((branch) => activeCityId === "all" || branch.city === activeCityId),
    [activeCityId]
  );

  return (
    <>
      <PageHeader
        eyebrow="Visit us"
        title="Our Branches"
        subtitle={`${branches.length} branches across ${uniqueCities.length} cities in Pampanga. Pick the one nearest to you.`}
      />

      <section className="container py-5">
        <FilterTabs
          ariaLabel="Filter branches by city"
          options={cityOptions}
          activeId={activeCityId}
          onChange={setActiveCityId}
        />

        {visibleBranches.length > 0 ? (
          <div className="row g-3 g-md-4">
            {visibleBranches.map((branch) => (
              <div className="col-12 col-md-6 col-lg-4" key={branch.id}>
                <BranchCard branch={branch} />
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No branches found"
            message="Try a different city."
            actionLabel="Show all branches"
            onAction={() => setActiveCityId("all")}
          />
        )}
      </section>

      <section className="bg-body-tertiary py-5">
        <div className="container">
          <SectionHeading eyebrow="Hours" title="Opening hours at a glance" />
          <div className="table-responsive">
            <table className="table table-hover align-middle bg-body rounded-3 overflow-hidden mb-0">
              <thead className="table-light">
                <tr>
                  <th scope="col">Branch</th>
                  <th scope="col">City</th>
                  <th scope="col">Opens</th>
                  <th scope="col">Closes</th>
                </tr>
              </thead>
              <tbody>
                {visibleBranches.map((branch) => (
                  <tr key={branch.id}>
                    <th scope="row">{branch.name}</th>
                    <td>{branch.city}</td>
                    <td>{formatTime(branch.openingTime)}</td>
                    <td>{formatTime(branch.closingTime)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-center text-body-secondary small mt-3 mb-0">
            Addresses and details shown are sample data for this website concept.
          </p>
        </div>
      </section>

      <CtaBanner
        title="Can't make it in?"
        text="Order for pickup or delivery instead."
        primaryLabel="Order now"
        primaryTo="/order"
        secondaryLabel="See the menu"
        secondaryTo="/menu"
      />
    </>
  );
}