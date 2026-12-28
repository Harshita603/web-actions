import { PageIntro } from "../components/ui/Blocks";
import { site } from "../config/site";
import { pageMeta } from "../utils/meta";

export const meta = () => pageMeta("Privacy Policy", `How ${site.name} handles the details you send through this website.`, "/privacy");

const sections = [
  ["What we collect", "The details you type into the contact form: name, email, phone, country, company, service, budget and message. Our servers also process your IP address to limit abuse."],
  ["Why we use it", "To respond to your enquiry. We do not sell it."],
  ["Who processes it", "Our hosting, database and email providers process it for us, and may do so outside your country."],
  ["Cookies", "Public pages set no advertising or analytics cookies. A sign-in cookie is used only for our staff."],
  ["Your choices", `Email ${site.email} to ask for a copy, correction or deletion of your details.`],
];

export default function Privacy() {
  return (<>
    <PageIntro title="Privacy Policy">How we handle the details you send us.</PageIntro>
    <div className="wrap max-w-3xl space-y-6 pb-16">
      {sections.map(([t, d]) => <section key={t}><h2 className="text-xl font-bold">{t}</h2><p className="mt-2 text-grey">{d}</p></section>)}
    </div>
  </>);
}
