import type { Game } from "../../../types";
import styles from './LibraryOverview.module.css';
import DashboardStatCard from "./DashboardStatCard/DashboardStatCard";
import GenreChart from "./GenreChart/GenreChart";
import RatingChart from "./RatingChart/RatingChart";

export default function LibraryOverview({ games }: { games:Game[] }) {

   // Calculate average rating
   let ratingSum = 0;
   let ratedGameCount = 0;

   for (const { rating } of games) {
      if (rating === null) continue;

      ratingSum += rating;
      ratedGameCount += 1;
   }

   const averageRating: number = ratedGameCount === 0
      ? 0
      : Number((ratingSum / ratedGameCount).toFixed(2));

   return(
      <div className={styles.overview}>
         <div className={styles.stats}>
            <DashboardStatCard title="Total games" value={games.length} />
            <DashboardStatCard title="Average Rating" value={averageRating} />
         </div>

         <GenreChart games={games} />
         <RatingChart games={games}/>
      </div>
   );
}