import styles from './GameHoverCard.module.css';
import { statusLabels, type Game } from '../../../types';
import RatingStars from '../RatingStars/RatingStars';
import PlayStatusBadge from '../PlayStatusBadge/PlayStatusBadge';

export default function GameHoverCard({ game }: { game: Game }) {

   const review = game.review?.trim();

   return (
      <div className={styles.panel}>
         <p className={styles.title}>{game.name}</p>

         <PlayStatusBadge status={game.playStatus} />

         {game.rating != null && game.rating > 0 && (
            <div> 
               <RatingStars rating={game.rating} />
            </div>
         )}

         {review && <p className={styles.review}>{review}</p>}
      </div>
   );
}