import type { Game } from "../../../types";
import RatingChart from "./RatingChart/RatingChart";

export default function LibraryOverview({ games }: { games:Game[] }) {

   return(
      <RatingChart games={games}/>
   );
}