import styles from './Loading.module.css';

export default function Loading({ label = 'Loading' }: { label?: string }) {

   return (
      <p className={styles.loading} role="status">
         {label}
         <span className={styles.dots} aria-hidden="true">...</span>
      </p>
   );

}