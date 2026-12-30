import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInformation } from "@/components/contact/ContactInformation";
import { Mascot } from "@/components/mascot/Mascot";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMetadata } from "@/lib/metadata";

const description =
  "Have an opportunity, a project idea, or simply want to say hello? I'd be happy to hear from you.";

export const metadata = pageMetadata({
  title: "Contact",
  description,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Container className="layout-grid gap-y-14 pt-14 pb-section md:pt-20">
      <div className="col-span-4 md:col-span-8 lg:col-span-5">
        <SectionHeading
          as="h1"
          title="Let's Start a Conversation."
          description={description}
        />
        <Mascot pose="welcoming" eager className="mt-8 w-40" />
        <section aria-labelledby="methods-title" className="mt-8">
          <h2 id="methods-title" className="mb-4 text-h3 font-semibold">
            Other ways to reach me
          </h2>
          <ContactInformation />
        </section>
      </div>
      <section
        aria-labelledby="form-title"
        className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7"
      >
        <h2 id="form-title" className="mb-3 text-h3 font-semibold">
          Send a message
        </h2>
        <ContactForm />
      </section>
    </Container>
  );
}
