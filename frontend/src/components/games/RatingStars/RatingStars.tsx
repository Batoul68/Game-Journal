import styles from './RatingStars.module.css';

export default function RatingStars({ rating }: { rating: number | null }) {

   return (
      rating !== null ? (
         <span
            className={styles.stars}
            role="img"
            aria-label={`${rating} out of 5 stars`}
         >   
            {'★'.repeat(rating) + '☆'.repeat(5 - rating) + ` (${rating}/5)`}
         </span>    
      ) : (
         <span className={styles['no-rating']}>Not yet rated</span>
      )
   );
}