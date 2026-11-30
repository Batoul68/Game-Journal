import styles from './DashboardStatCard.module.css';

type DashboardStatCardProps = {
   title: string;
   value: number;
}

export default function DashboardStatCard({ title, value }: DashboardStatCardProps) {

   return (
      <section className={styles.card}>
         <p className={styles.title}>{title}</p>
         <span className={styles.value}>{value}</span>
      </section>
   );

}