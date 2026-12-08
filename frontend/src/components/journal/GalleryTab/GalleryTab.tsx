import { useRef, useState } from "react";
import type {  JournalEntry } from "../../../types";
import styles from './GalleryTab.module.css';

export default function GalleryTab({ entries }: { entries: JournalEntry[] }) {

   const dialogRef = useRef<HTMLDialogElement>(null);
   const [previewEntry, setPreviewEntry] = useState<JournalEntry | null>(null);

   const imageEntries = entries.filter(
      (entry): entry is JournalEntry & { imageUrl: string } => Boolean(entry.imageUrl)
   );

   return(
      <section aria-label="Journal gallery">
         {imageEntries.length === 0 ? (
            <p className="empty-message">No journal images yet.</p>
         ) : (
            <div className={styles.grid}>
               {imageEntries.map((entry) => (
                  <button
                     key={entry.id}
                     className={styles.thumbnail}
                     type="button"
                     aria-haspopup="dialog"
                     aria-label={`Preview screenshot from ${entry.title?.trim() || 'journal entry'}`}
                     onClick={() => {
                        setPreviewEntry(entry)
                        dialogRef.current?.showModal();
                     }}
                  >
                     <img
                        className={styles.image}
                        src={entry.imageUrl}
                        alt=""
                        loading="lazy"
                     />
                  </button>
               ))}
            </div>
         )}

         <dialog
            ref={dialogRef}
            className={styles.dialog}
            aria-label="Screenshot preview"
            onClose={(e) => {
               if (e.target === e.currentTarget) {
                  e.currentTarget.close();
               }
            }}
         >
            <div className={styles['preview panel']}>
               {previewEntry?.imageUrl && (
                  <img 
                     className={styles['preview-image']}
                     src={previewEntry.imageUrl}
                     alt={`Screenshot from ${previewEntry.title?.trim() || 'journal entry'}`}
                  />
               )}

               <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  className={styles['preview-close']}
               >
                  X
               </button>
            </div>
         </dialog>
      </section>
   );
}