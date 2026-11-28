import type { Game } from "../../../types";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const RATINGS = [0,1,2,3,4,5];

export default function RatingChart({ games }: { games: Game[] }) {

   const getRatingData = (games: Game[]) => {
      const counts = new Map<number, number>();

      for (const { rating } of games) {
         if (rating === null) continue;

         counts.set(rating, (counts.get(rating) ?? 0) + 1);
      }

      return RATINGS.map((rating) => ({
         rating,
         count: counts.get(rating) ?? 0
      }));
   }

   const data = getRatingData(games);

   return (
      <section>
         <h2>Games by Rating</h2>

         <ResponsiveContainer width="100%" height={240}>
            <BarChart data={data}>
               <XAxis dataKey="rating" type="category" interval={0} />
               <YAxis allowDecimals={false} width={32} />
               <Tooltip labelFormatter={(rating) => `${rating} / 5`} />
               <Bar 
                  dataKey="count"
                  name="Games"
                  fill="#8b5cf6"
                  maxBarSize={40}
               />
            </BarChart>
         </ResponsiveContainer>
      </section>
   );

}