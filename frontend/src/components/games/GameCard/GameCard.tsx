import type { Game } from '../../../types/index.ts';
import { Link } from 'react-router';
import styles from './GameCard.module.css';
import { useRef, useState } from 'react';
import GameHoverCard from '../GameHoverCard/GameHoverCard.tsx';

type GameCardProps = {
   game: Game;
   isDeleteMode: boolean;
   onGameSelect?: (game: Game) => void;
}

type PreviewPosition = {
   side: 'right' | 'left' | 'below';
   left: number;
}

export default function GameCard({ game, isDeleteMode, onGameSelect }: GameCardProps) {

   const coverUrl = game.coverImageUrl?.trim();

   // Position the hover card
   const previewRef = useRef<HTMLDivElement>(null);
   const [previewPosition, setPreviewPosition] = useState<PreviewPosition>({
      side: 'right',
      left: 192
   });

   const positionPreview = (card: HTMLDivElement) => {
      const preview = previewRef.current;
      if (!preview) return;

      const gap = 12;
      const edgePadding = 16;
      const cardRect = card.getBoundingClientRect();
      const previewWidth = preview.offsetWidth;
      const viewportWidth = document.documentElement.clientWidth;

      if (cardRect.right + gap + previewWidth <= viewportWidth - edgePadding) {
         setPreviewPosition({ side: 'right', left: cardRect.width + gap });
         return;
      }

      if (cardRect.left - gap - previewWidth >= edgePadding) {
         setPreviewPosition({ side: 'left', left: -previewWidth - gap });
         return;
      }

      const centeredLeft = cardRect.left + (cardRect.width - previewWidth) / 2;
      const viewportLeft = Math.max(
         edgePadding,
         Math.min(centeredLeft, viewportWidth - previewWidth - edgePadding)
      );

      setPreviewPosition({ side: 'below', left: viewportLeft - cardRect.left });
   }

   const cardContent = (
      <>
         {coverUrl ? (
            <img 
               className={styles.cover}
               alt={`${game.name} cover`}
               src={coverUrl}
            />
         ) : (
            <span className={`${styles.cover} ${styles['cover-placeholder']}`} aria-hidden="true"/>
         )}
         
         <span id={styles['game-card-title']}>{game.name}</span>
      </>
   );

   return(
      <div 
         className={styles.card}
         onPointerEnter={(e) => positionPreview(e.currentTarget)}
         onFocus={(e) => positionPreview(e.currentTarget)}
      >
         {onGameSelect ? (
            <button
               type="button"
               className={styles.link}
               disabled={isDeleteMode}
               onClick={() => onGameSelect(game)}
            >
               {cardContent}
            </button>
         ) : (
            <Link 
               to={`/games/${game.id}`} 
               className={styles.link}
               onClick={(event) => {
                  if (isDeleteMode) event.preventDefault();
               }}
               aria-disabled={isDeleteMode}
               tabIndex={isDeleteMode ? -1 : undefined}
            >
               {cardContent}
            </Link>
         )}

         {!isDeleteMode && (
            <div
               ref={previewRef}
               className={styles.preview}
               data-side={previewPosition.side}
               style={{ left: previewPosition.left }}
            >
               <GameHoverCard game={game} />
            </div>
         )}
      </div>
);
}
