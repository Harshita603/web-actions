import ErrorState from "../components/ui/ErrorState";
import { data } from "react-router";

export const loader = () => data(null, { status: 404 });
export const meta = () => [{ title: "Page not found" }];

export default function NotFound() {
  return <ErrorState title="Page not found" message="Check the address or start from the home page." />;
}
