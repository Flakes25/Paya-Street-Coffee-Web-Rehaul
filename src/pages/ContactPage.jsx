import PageHeader from "../components/ui/PageHeader";
import SectionHeading from "../components/ui/SectionHeading";
import AppButton from "../components/ui/AppButton";
import ContactForm from "../components/forms/ContactForm";
import FaqAccordion from "../components/sections/FaqAccordion";
import usePageTitle from "../hooks/usePageTitle";
import { faqs } from "../data/faqs";
import { siteInfo, socialLinks } from "../data/siteInfo";

export default function ContactPage() {
  usePageTitle("Contact");

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in Touch"
        subtitle="Questions, event bookings or merch inquiries. We would love to hear from you."
      />

      <section className="container py-5">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-7">
            <div className="card border-0 shadow-sm p-4">
              <h2 className="h4 mb-3">Send us a message</h2>
              <ContactForm />
            </div>
          </div>

          <div className="col-lg-5">
            <div className="card border-0 shadow-sm p-4 h-100">
              <h2 className="h4 mb-3">Other ways to reach us</h2>
              <p className="mb-1 fw-semibold">Email</p>
              <p className="text-body-secondary">{siteInfo.contactEmail}</p>
              <p className="mb-1 fw-semibold">Phone</p>
              <p className="text-body-secondary">{siteInfo.contactPhone}</p>
              <p className="mb-2 fw-semibold">Social media</p>
              <ul className="list-inline">
                {socialLinks.map((social) => (
                  <li className="list-inline-item" key={social.id}>
                    <a href={social.url} target="_blank" rel="noopener noreferrer">
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="text-body-secondary small">
                Contact details shown are sample data for this website concept.
              </p>
              <AppButton to="/branches" isOutline className="align-self-start mt-auto">
                Visit a branch
              </AppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-body-tertiary py-5">
        <div className="container" style={{ maxWidth: "48rem" }}>
          <SectionHeading eyebrow="FAQ" title="Quick answers" />
          <FaqAccordion items={faqs} />
        </div>
      </section>
    </>
  );
}