import AppButton from "@/components/common/AppButton";
import { useState } from "react";

const FORM_FIELDS = [
  {
    name: "name",
    label: "Name",
    type: "text",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
  },
  {
    name: "subject",
    label: "Subject",
    type: "text",
  },
  {
    name: "message",
    label: "Message",
    type: "textarea",
  },
];

export default function ContactForm() {
  const [formData, setFormData] = useState<Record<string, string>>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="flex-1">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5"
        autoComplete="off"
      >
        <div className="flex flex-col gap-4">
          {FORM_FIELDS.map((field) => (
            <div key={field.name} className="flex flex-col gap-1">
              <label
                htmlFor={field.name}
                className="text-base font-medium text-off-white leading-[160%]"
              >
                {field.label}
              </label>
              {field.type === "textarea" ? (
                <textarea
                  id={field.name}
                  name={field.name}
                  className={`w-full p-3 rounded-sm bg-black-90 font-medium text-white border border-dark-gray focus:outline-none focus:border-primary`}
                  rows={5}
                  required
                  value={formData[field.name] || ""}
                  onChange={handleChange}
                />
              ) : (
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  className={`w-full p-3 rounded-sm bg-black-90 font-medium text-white border border-dark-gray focus:outline-none focus:border-primary`}
                  required
                  value={formData[field.name] || ""}
                  onChange={handleChange}
                />
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <div>
            <AppButton type="submit" disabled={status === "loading"}>
              {status === "loading" ? "Sending..." : "Submit"}
            </AppButton>
          </div>

          {status === "success" && (
            <p className="text-green-500">
              Thanks! Your message has been sent.
            </p>
          )}
          {status === "error" && (
            <p className="text-red-500">
              Something went wrong. Please try again.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
