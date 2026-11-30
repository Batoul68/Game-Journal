import type { SortBy } from "../GameCollection/GameCollection";
import styles from './GameSort.module.css';

type GameSortProps = {
   value: SortBy;
   onSortChange: (value: SortBy) => void;
};

export default function GameSort({ value, onSortChange }: GameSortProps) {

   return(
      <label className={styles.sort}>
         <span className={styles.prefix} aria-hidden="true">Sort:</span>
         <select
            value={value}
            onChange={(e) => onSortChange(e.target.value as SortBy)}
            className={styles.select}
            aria-label="Sort games"
         >
            <option value="recently added">Default</option>
            <option value="oldest added">Oldest</option> 
            <option value="title a-z">Title A-Z</option>
            <option value="title z-a">Title Z-A</option>
            <option value="highest rating">Highest rated</option>
            <option value="lowest rating">Lowest rated</option>
         </select>

         <span className={styles.chevron} aria-hidden="true" />
      </label>
   );
}