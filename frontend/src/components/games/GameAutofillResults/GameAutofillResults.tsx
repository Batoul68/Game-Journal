import type { GameMetadataResponse } from "../../../types";
import styles from './GameAutofillResults.module.css';

type GameAutofillResultsProps = {
   matches: GameMetadataResponse[];
   onMatchSelected: (match: GameMetadataResponse) => void;
}

export default function GameAutofillResults({ matches, onMatchSelected }: GameAutofillResultsProps) {

   return(
      <ul className={styles.results}>
        {matches.map((match) => {
            const description = match.summary?.trim() || match.storyline?.trim();

            return(
               <li key={match.igdbId}>
                  <button 
                     type="button" 
                     onClick={() => onMatchSelected(match)}
                     className={styles.result}
                  >
                     {match.coverImageUrl ? (
                        <img 
                           id={styles.cover} 
                           src={match.coverImageUrl} 
                           className={styles.cover}
                           alt=""
                        />
                     ) : (
                        <span className={styles.cover} aria-hidden="true" />
                     )}

                     <span className={styles.details}>
                        <span className={styles.title}>{match.name}</span>

                        {match.releaseYear != null && (
                           <span className={styles.year}>{match.releaseYear}</span>
                        )}

                        {description && (
                           <span className={styles.description}>{description}</span>
                        )}
                     </span>
                     
                  </button>
               </li>
            );
         })}
      </ul>
      
   );
}