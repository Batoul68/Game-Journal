import type { Game } from "../../../../types";
import styles from './RatingChart.module.css';

const RATINGS = [1,2,3,4,5];

export default function RatingChart({ games }: { games: Game[] }) {

   const getRatingData = (games: Game[]) => {
      const counts = new Map<number, number>();

      for (const { rating } of games) {
         if (rating === null) continue;

         counts.set(rating, (counts.get(rating) ?? 0) + 1);
      }

      return RATINGS.map((rating) => ({
         rating,
         count: counts.get(rating) ?? 0
      }));
   }

   const trackTotal = Math.max(1, games.length);

   const data = getRatingData(games).map((row) => ({
      ...row,
      remaining: trackTotal - row.count
   }));

   return (
      <section className={styles.card}>
         <h2 className={styles.title}>Rating Distribution</h2>

         <ul className={styles.chart}>
            {data.map(({ rating, count }) => (
               <li key={rating} className={styles.column}>
                  <span>{count}</span>
                  <div className={styles.track} aria-hidden="true">
                     <div 
                        className={styles.fill}
                        style={{ height: `${(count /  trackTotal) * 100}%`}}
                     />
                  </div>
                  <span>{rating}</span>
               </li>
            ))}
         </ul>
         

         
      </section>
   );

}