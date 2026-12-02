import AppButton from "../ui/AppButton";

export default function CtaBanner({ title, text, primaryLabel, primaryTo, secondaryLabel, secondaryTo }) {
  return (
    <section className="container py-5">
      <div className="bg-primary text-white rounded-4 p-4 p-md-5 text-center">
        <h2 className="display-6 fw-bold mb-2">{title}</h2>
        {text && <p className="lead mb-4">{text}</p>}
        <div className="d-flex flex-wrap gap-2 justify-content-center">
          <AppButton to={primaryTo} variant="light">
            {primaryLabel}
          </AppButton>
          {secondaryLabel && (
            <AppButton to={secondaryTo} variant="light" isOutline>
              {secondaryLabel}
            </AppButton>
          )}
        </div>
      </div>
    </section>
  );
}