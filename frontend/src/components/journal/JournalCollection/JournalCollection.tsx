import { useState } from "react";
import type { Game, JournalEntry } from "../../../types";
import AddJournalEntry from "../AddJournalEntry";
import selectStyles from '../../games/GameSort/GameSort.module.css';
import styles from './JournalCollection.module.css';
import DeleteJournalEntry from "../DeleteJournalEntry";
import JournalCard from "../JournalCard/JournalCard";

type JournalCollectionProps = {
   baseGameId: number;
   titleOptions: Game[];
   entries: JournalEntry[];
   onEntrySelect: (entry: JournalEntry) => void;
   onEntriesChanged: () => Promise<void>;
   onEntryDeleted: (entryId: number) => void;
}

export default function JournalCollection({ baseGameId, titleOptions, entries, onEntrySelect, onEntriesChanged, onEntryDeleted }: JournalCollectionProps) {

   const [isDeleteMode, setIsDeleteMode] = useState(false);

   // Sorting and filtering
   const [titleFilter, setTitleFilter] = useState('all');
   const [sortOrder, setSortOrder] = useState('newest');

   const visibleEntries = entries.filter((entry) => 
      titleFilter === 'all' || entry.gameId === Number(titleFilter)
   );

   visibleEntries.sort((a, b) => {
      const dateDifference = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();

      const order = dateDifference || a.id - b.id;

      return sortOrder === 'oldest' ? order : -order;
   });

   return(
      <div className={styles.collection}>
         <div className={styles.toolbar}>
            <div className={styles.filters}>
               <label className={`${selectStyles.sort} ${styles['title-filter']}`}>
                  <select
                     className={selectStyles.select}
                     aria-label="Filter journal entries by game title"
                     value={titleFilter}
                     onChange={(event) => setTitleFilter(event.currentTarget.value)}
                  >
                     <option value="all">All titles</option>

                     {titleOptions.map((game) => (
                        <option key={game.id} value={String(game.id)}>
                           {game.name}
                        </option>
                     ))}
                  </select>
                  <span className={selectStyles.chevron} aria-hidden="true" />
               </label>

               <label className={selectStyles.sort}>
                  <span className={selectStyles.prefix} aria-hidden="true">Sort:</span>
                  <select
                     className={selectStyles.select}
                     aria-label="Sort journal entries"
                     value={sortOrder}
                     onChange={(event) => setSortOrder(event.currentTarget.value)}
                  >
                     <option value="newest">Newest</option>
                     <option value="oldest">Oldest</option>
                  </select>
                  <span className={selectStyles.chevron} aria-hidden="true" />
               </label>
            </div>

            <div className={styles.actions}>
               <AddJournalEntry 
                  baseGameId={baseGameId}
                  titleOptions={titleOptions}
                  onEntryAdded={onEntriesChanged}
               />

               <button
                  className='action-button'
                  type="button"
                  onClick={() => setIsDeleteMode(!isDeleteMode)}
               >
                  {isDeleteMode ? "Done" : "Delete"}
               </button>
            </div>
         </div>

         <section className={styles.log} aria-label="journal entries" >
            {visibleEntries.length === 0 ? (
               <p className='empty-message'>
                  {entries.length === 0 
                     ? 'No journal entries yet'
                     : 'No journal entries for this title'
                  }
               </p>
            ) : (
               <ul className={styles.entries}>
                  {visibleEntries.map((entry) => (
                     <li key={entry.id} className={styles.slot}>
                        <JournalCard entry={entry} onSelect={onEntrySelect} />

                        {isDeleteMode && (
                           <DeleteJournalEntry 
                              baseGameId={baseGameId}
                              entryId={entry.id}
                              onDeleted={onEntryDeleted}
                           />
                        )}
                     </li>
                  ))}
               </ul>
            )}
         </section>
      </div>
      
   );
}