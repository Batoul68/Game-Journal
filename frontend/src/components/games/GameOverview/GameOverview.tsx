import styles from './GameOverview.module.css';
import { statusLabels, modeLabels, type Game } from '../../../types';
import RatingStars from '../RatingStars/RatingStars';
import PlayStatusBadge from '../PlayStatusBadge/PlayStatusBadge';

export default function GameOverview({ game }: { game: Game }) {

   return(
      <div className={styles['details-container']}>
         <section className={styles['info-section']}>
               <div className={styles['img-container']}>
                  <img id={styles['cover-img']} src={game.coverImageUrl}/> 
               </div>
               
               <div className={styles['game-info']}>
                  <h2 id={styles.title}>{game?.name}</h2>

                  <p className={styles['info-row']}>
                     <span className={styles.label}>Genre:</span> 

                     {game.genres.length > 0
                        ? game.genres.map((genre) => (
                           <span 
                              className={`${styles.badge} ${styles.genre}`}
                              key={genre}
                           >
                              {genre}
                           </span>
                        ))
                        : <span>N/A</span>
                     }
                  </p> 

                  <p className={styles['info-row']}>
                     <span className={styles.label}>Play modes:</span>
                     {game.playModes.length > 0
                     ? game.playModes.map((mode) => (
                        <span key={mode} className={`${styles.badge} ${styles.mode}`}>
                           {modeLabels[mode]}
                        </span>
                     ))
                  : <span>N/A</span>
                  }
                  </p>

                  <p className={styles['info-row']}>
                     <span className={styles.label}>Hours played:</span>
                     <span>{game.playTime ?? 'N/A'}</span>
                  </p>

                  <p className={styles['info-row']}>
                     <span className={styles.label}>Play status:</span>
                     <PlayStatusBadge status={game.playStatus} />
                  </p>


                  <p className={styles['info-row']}>
                     <span className={styles.label}>Release year:</span>
                     <span>{game.releaseYear ?? 'N/A'}</span>
                  </p>
               </div>

               <p id={styles.description}>
                  {game?.description || 'No description yet'}
               </p>
            </section>

            <section className={styles['review-section']}>
               <h3 id={styles['review-title']}>My Review:</h3>

               <RatingStars rating={game.rating} />

               <p id={styles.review}>{game?.review || "No review written"}</p>
            </section> 
         </div>
   );
}