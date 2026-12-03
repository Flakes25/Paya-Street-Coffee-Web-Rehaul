import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import FormField from "./FormField";
import AppButton from "../ui/AppButton";
import { contactTopics } from "../../data/contactTopics";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your name.";
  }
  if (!emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Your message should be at least 10 characters.";
  }

  return errors;
}

export default function ContactForm() {
  const [searchParams] = useSearchParams();
  const topicFromUrl = searchParams.get("topic");
  const startingTopic = contactTopics.some((topic) => topic.id === topicFromUrl) ? topicFromUrl : "general";

  const emptyValues = { fullName: "", email: "", topicId: startingTopic, message: "" };

  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [isSent, setIsSent] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const foundErrors = validateForm(values);
    setErrors(foundErrors);

    if (Object.keys(foundErrors).length === 0) {
      setIsSent(true);
    }
  };

  const handleSendAnother = () => {
    setValues({ ...emptyValues, topicId: "general" });
    setErrors({});
    setIsSent(false);
  };

  if (isSent) {
    return (
      <div className="alert alert-success p-4" role="status">
        <h3 className="h5">Thank you, {values.fullName.trim()}!</h3>
        <p>
          This is a demo form, so nothing was actually sent. In the real site your message
          would reach the Paya team.
        </p>
        <AppButton onClick={handleSendAnother} isOutline variant="success">
          Send another message
        </AppButton>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <FormField
        label="Full name"
        name="fullName"
        value={values.fullName}
        onChange={handleChange}
        error={errors.fullName}
        placeholder="Juan Dela Cruz"
      />
      <FormField
        label="Email"
        name="email"
        type="email"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
        placeholder="you@example.com"
      />
      <FormField
        label="Topic"
        name="topicId"
        value={values.topicId}
        onChange={handleChange}
        options={contactTopics}
      />
      <FormField
        label="Message"
        name="message"
        value={values.message}
        onChange={handleChange}
        error={errors.message}
        rows={5}
        placeholder="How can we help?"
      />
      <button type="submit" className="btn btn-primary rounded-pill px-4">
        Send message
      </button>
    </form>
  );
}