import Planner from "@/app/components/Planner";
import { opportunities } from "@/data/opportunities";

export default function Page() {
  return <Planner opportunities={opportunities} />;
}
