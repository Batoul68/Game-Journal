import type { Game } from "../../../types";
import GenreChart from "./GenreChart/GenreChart";
import RatingChart from "./RatingChart/RatingChart";

export default function LibraryOverview({ games }: { games:Game[] }) {

   return(
      <>
         <RatingChart games={games}/>
         <GenreChart games={games} />
      </>
      
   );
}