import { useLocation } from "react-router";
import { api } from "../../services/api";
import List from "./list";
import { day } from "./shared";

const statuses = ["new", "contacted", "converted", "closed"];

export default function Enquiries() {
  const isService = useLocation().pathname.endsWith("service-enquiries");
  const path = isService ? "/admin/service-enquiries" : "/admin/contact-enquiries";
  return (
    <List key={path} title={isService ? "Service enquiries" : "Contact enquiries"} path={path} nameOf={(e) => e.name}
      head={["Enquiry details", "Status", "Received", "Actions"]} filters={[["status", "Status", statuses]]}
      row={(e, run, remove) => (<>
        <td className="max-w-md break-words">
          <details>
            <summary className="cursor-pointer font-bold">{e.name} ({e.email})</summary>
            <dl className="mt-2">{(isService ? ["phone", "service", "budget", "description"] : ["phone", "country", "company", "service", "budget", "message"]).map((k) => <div key={k} className="py-1"><dt className="font-semibold capitalize">{k}</dt><dd className="whitespace-pre-wrap">{e[k] || "Not given"}</dd></div>)}</dl>
          </details>
        </td>
        <td><select className="input !w-36" aria-label={`Status for ${e.name}`} value={e.status} onChange={(ev) => run(api.patch(`${path}/${e._id}/status`, { status: ev.target.value }), "Status updated")}>{statuses.map((x) => <option key={x}>{x}</option>)}</select></td>
        <td>{day(e.createdAt)}<br /><span className="text-grey">{!isService && (e.emailSent ? "Email sent" : "Email not sent")}</span></td>
        <td><button type="button" className="text-red-700 underline" onClick={remove}>Delete</button></td>
      </>)} />
  );
}
