import styles from './GameSearch.module.css';

type GameSearchProps = {
   value: string;
   onSearchChange: (value: string) => void;
}

export default function GameSearch({ value, onSearchChange }: GameSearchProps) {

   return(
      <div className={styles['search-wrapper']}>
         <input 
            value={value}
            onChange={(e) => onSearchChange(e.target.value)}
            type="text"
            placeholder="Search games..."
            className={styles.search}
         />

         <span className={styles['search-icon']} aria-hidden="true" />
      </div>
      
   );
}