import type { JournalEntry } from '../../../types';
import styles from './JournalOverview.module.css';

export default function JournalOverview({ entry }: { entry: JournalEntry }) {
   return (
      <article className={styles.container}>
         <time className={styles.date} dateTime={entry.createdAt}>
            {new Date(entry.createdAt).toLocaleString(undefined, {
               dateStyle: 'medium',
               timeStyle: 'short',
            })}
         </time>

         {entry.imageUrl && (
            <div className={styles['image-frame']}>
               <img 
                  className={styles['entry-image']}
                  src={entry.imageUrl}
                  alt='Screenshot attached to this journal entry'
               />
            </div>
         )}
         <p id={styles.body}>
            {entry.body}
         </p>
      </article>
   );
}