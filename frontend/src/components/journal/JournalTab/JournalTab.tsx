import type { Game, JournalEntry } from '../../../types';
import { useState } from 'react';
import styles from './JournalTab.module.css';
import JournalCollection from '../JournalCollection/JournalCollection';
import JournalOverview from '../JournalOverview/JournalOverview';
import EditJournalEntry from '../EditJournalEntry';

type JournalTabProps = {
   baseGame: Game;
   entries: JournalEntry[];
   dlcs: Game[];
   onEntriesChanged: () => Promise<void>;
   onEntryUpdated: (entry: JournalEntry) => void;
   onEntryDeleted: (entryId: number) => void;
}

export default function JournalTab({ baseGame, entries, dlcs, onEntriesChanged, onEntryUpdated, onEntryDeleted}: JournalTabProps) {

   const [selectedEntryId, setSelectedEntryId] = useState<number | null>(null);

   const selectedEntry = entries.find(
      (entry) => entry.id === selectedEntryId
   );

   // Build title options
   const titleOptions = [baseGame, ...dlcs];

   const handleEntryDeleted = (entryId: number) => {
      onEntryDeleted(entryId);

      setSelectedEntryId((current) => 
         current === entryId ? null : current
      );
   }

   if (selectedEntry) {
      return (
         <div className={styles['open-entry']}>
            <div className={styles['entry-toolbar']}>
               <button
                  className="action-button"
                  type="button"
                  onClick={() => setSelectedEntryId(null)}
               >
                  Back to journal
               </button>

               <div className={styles['edit-action']}>
                  <EditJournalEntry 
                     baseGameId={baseGame.id}
                     entry={selectedEntry}
                     titleOptions={titleOptions}
                     onEntryUpdated={onEntryUpdated}
                  />
               </div>
            </div>
            
            <div className={styles['entry-panel']}>
               <h4 className={styles['entry-title']}>
                  {selectedEntry.title?.trim() || 'Untitled'}
               </h4>

               <JournalOverview entry={selectedEntry} />
            </div>
         </div>
      );
   }

   return(
      <>
         <JournalCollection 
            baseGameId={baseGame.id}
            titleOptions={titleOptions}
            entries={entries} 
            onEntrySelect={(entry) => setSelectedEntryId(entry.id)}
            onEntriesChanged={onEntriesChanged}
            onEntryDeleted={handleEntryDeleted}
         />
      </>
   );
}