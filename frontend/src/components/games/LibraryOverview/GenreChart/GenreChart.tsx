import type { Game } from "../../../../types";
import styles from './GenreChart.module.css';

export default function GenreChart({ games }: { games: Game[]}) {

   const genreCounts = new Map<string, number>();

   for (const { genres } of games) {
      for (const genre of new Set(genres)) {
         genreCounts.set(genre, (genreCounts.get(genre) ?? 0) + 1);
      }
   }

   const topGenres = [...genreCounts.entries()]
      .sort(([genreA, countA], [genreB, countB]) =>
         countB - countA || genreA.localeCompare(genreB)
      )
      .slice(0, 5);

   const maxCount = topGenres[0]?.[1] ?? 1;

   return(
      <section className={styles.card}>
         <h2 className={styles.title}>Top 5 Genres</h2>

         {topGenres.length === 0 ? (
            <p>Add genres to your games to see them here</p>
         ) : (
            <ul className={styles['genre-list']}>
               {topGenres.map(([genre, count]) => (
                  <li key={genre}>
                     <div className={styles['genre-label']}>
                        <span id={styles['genre-title']}>{genre}</span>
                        <span id={styles['genre-count']}>{count}</span>
                     </div>

                     <div className={styles['genre-track']} aria-hidden="true">
                        <div 
                           className={styles['genre-fill']}
                           style={{ width: `${(count / maxCount) * 100}%` }}
                        />
                     </div>
                  </li>
               ))}
            </ul>
         )}
      </section>
   );
}