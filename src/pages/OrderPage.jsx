import PageHeader from "../components/ui/PageHeader";
import SectionHeading from "../components/ui/SectionHeading";
import AppButton from "../components/ui/AppButton";
import CtaBanner from "../components/sections/CtaBanner";
import usePageTitle from "../hooks/usePageTitle";
import { orderOptions, orderSteps } from "../data/orderOptions";
import { branches } from "../data/branches";
import { formatTime } from "../utils/formatters";

export default function OrderPage() {
  usePageTitle("Order");

  return (
    <>
      <PageHeader
        eyebrow="Order"
        title="Order Now"
        subtitle="Pickup, delivery or dine-in. Choose what works for you."
      />

      <section className="container py-5">
        <SectionHeading eyebrow="Choose how" title="Three ways to get your Paya" />
        <div className="row g-3 g-md-4">
          {orderOptions.map((option) => (
            <div className="col-12 col-md-4" key={option.id}>
              <article className="card h-100 border-0 shadow-sm p-4">
                <h3 className="h5">{option.title}</h3>
                <p className="text-body-secondary flex-grow-1">{option.description}</p>
                {option.isExternal ? (
                  <AppButton href={option.actionPath} className="align-self-start">
                    {option.actionLabel}
                  </AppButton>
                ) : (
                  <AppButton to={option.actionPath} className="align-self-start">
                    {option.actionLabel}
                  </AppButton>
                )}
              </article>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-body-tertiary py-5">
        <div className="container">
          <SectionHeading eyebrow="How it works" title="Order in three steps" />
          <div className="row g-3 g-md-4">
            {orderSteps.map((step, index) => (
              <div className="col-12 col-md-4" key={step.id}>
                <article className="card h-100 border-0 shadow-sm p-4 text-center">
                  <p className="display-6 fw-bold text-primary mb-1">{index + 1}</p>
                  <h3 className="h5">{step.title}</h3>
                  <p className="text-body-secondary mb-0">{step.description}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-5">
        <SectionHeading
          eyebrow="Pickup branches"
          title="Where to pick up"
          subtitle="Every branch takes pickup orders during opening hours."
        />
        <div className="table-responsive">
          <table className="table table-hover align-middle bg-body mb-0">
            <thead className="table-light">
              <tr>
                <th scope="col">Branch</th>
                <th scope="col">City</th>
                <th scope="col">Hours</th>
                <th scope="col">Services</th>
              </tr>
            </thead>
            <tbody>
              {branches.map((branch) => (
                <tr key={branch.id}>
                  <th scope="row">{branch.name}</th>
                  <td>{branch.city}</td>
                  <td>
                    {formatTime(branch.openingTime)} to {formatTime(branch.closingTime)}
                  </td>
                  <td>{branch.features.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-center text-body-secondary small mt-3 mb-0">
          Delivery links open the foodpanda and GrabFood home pages as a demo.
        </p>
      </section>

      <CtaBanner
        title="Not sure what to get?"
        text="Browse the menu and find your new favorite."
        primaryLabel="See the menu"
        primaryTo="/menu"
        secondaryLabel="Contact us"
        secondaryTo="/contact"
      />
    </>
  );
}