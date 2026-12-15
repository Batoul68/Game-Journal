import { useEffect, useState } from "react";
import type { Game, JournalEntry, JournalEntryValues } from "../../../types";
import styles from './JournalEntryForm.module.css';

type JournalEntryFormProps = {
   baseGameId: number;
   titleOptions: Game[];
   initialEntry?: JournalEntry; // supply when edit, omit when create
   onSave: (values: JournalEntryValues) => Promise<void>;
}

const MAX_FILE_SIZE = 15 * 1024 * 1024; // 15MB

export default function JournalEntryForm({ baseGameId, titleOptions, initialEntry, onSave }: JournalEntryFormProps) {


   const [screenshot, setScreenshot] =  useState<{file: File; url: string} | null>(null);

   const [targetGameId, setTargetGameId] = useState(initialEntry?.gameId ?? baseGameId);
   const [body, setBody] = useState(initialEntry?.body ?? '');
   const [title, setTitle] = useState(initialEntry?.title ?? '');

   const [isSaving, setIsSaving] = useState(false);
   const [message, setMessage] = useState('');

   useEffect(() => {
      if (!screenshot) return;

      return () => URL.revokeObjectURL(screenshot.url);
   }, [screenshot]);

   const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (isSaving) return;

      const trimmedBody = body.trim();

      if (!trimmedBody) {
         setMessage('You must include an entry');
         return;
      }

      setIsSaving(true);
      setMessage('');

      try {
         await onSave({
            targetGameId,
            body: trimmedBody,
            imageFile: screenshot?.file ?? null,
            title
         });

      } catch (error) {
         setMessage(
            error instanceof Error
            ? error.message
            : 'Could not save journal entry'
         );
      } finally {
         setIsSaving(false);
      }
   }

   return(
      <form className={styles.form} onSubmit={handleSubmit}>
         <fieldset className={styles.layout} disabled={isSaving}>

            <div className={styles.column}>
               <label className={styles.field}>
                  Screenshot (optional) (must be 15MB or less)
                  <input 
                     className={`${styles['file-input']} form-file-input`}
                     type="file"
                     accept="image/*"
                     onChange={(event) => {
                        const file = event.currentTarget.files?.[0];

                        setMessage('');

                        if (file && file.size > MAX_FILE_SIZE) {
                           setMessage('Screenshot must be 15 MB or smaller.');
                           setScreenshot(null);
                           event.currentTarget.value = '';
                           return;
                        }

                        setScreenshot(
                           file ? { file, url: URL.createObjectURL(file) } : null,
                        );
                     }}
                  />
               </label>

               <div className={styles.preview}>
                  {screenshot ? (
                     <img src={screenshot.url} alt="Selected screenshot preview" />
                  ) : (
                     <span>Screenshot preview</span>
                  )}
               </div>
            </div>

            <div className={styles.column}>
               <label className={styles.field}>
                  Game
                  <select
                     value={targetGameId}
                     onChange={(event) => setTargetGameId(Number(event.currentTarget.value))}
                  >
                     {titleOptions.map((game) => (
                        <option key={game.id} value={game.id}>
                           {game.name}
                        </option>
                     ))}
                  </select>
               </label>
               
               <label className={styles.field}>
                  Title
                  <input 
                     value={title}
                     onChange={(event) => setTitle(event.target.value)}  
                     placeholder='Enter entry title'
                  />
               </label>

               <label className={styles.field}>
                  Entry
                  <textarea 
                     value={body}
                     onChange={(e) => setBody(e.currentTarget.value)}
                     rows={8}
                     required
                  />
               </label>
            </div>

            <div className={styles.actions}>
               {message && <p className={styles.error} role="alert">{message}</p>}

               <button className="form-button" type="submit">
                  {isSaving ? 'Saving...' : 'Save'}
               </button>
            </div>
         </fieldset>
      </form>
   );
}