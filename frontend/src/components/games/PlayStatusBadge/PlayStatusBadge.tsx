import { statusLabels, type PlayStatus } from "../../../types";
import styles from './PlayStatusBadge.module.css';


export default function PlayStatusBadge({ status }: { status?: PlayStatus | null; }) {
   const playStatus = status ?? 'NOT_SET';

   return (
      <span className={styles.status} data-status={playStatus}>
         {statusLabels[playStatus] ?? 'No status'}
      </span>
   );
}