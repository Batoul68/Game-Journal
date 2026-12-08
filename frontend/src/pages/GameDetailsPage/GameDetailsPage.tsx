import GameTabs, { type GameTab } from "../../components/games/GameTabs/GameTabs.tsx";
import { useParams, Link } from "react-router";
import { useState } from "react";
import EditGame from "../../components/games/EditGame";
import styles from './GameDetailsPage.module.css';
import GameOverview from "../../components/games/GameOverview/GameOverview.tsx";
import DlcTab from "../../components/games/DlcTab/DlcTab.tsx";
import JournalTab from "../../components/journal/JournalTab/JournalTab.tsx";
import GalleryTab from "../../components/journal/GalleryTab/GalleryTab.tsx";
import useGameDetails from "../../hooks/useGameDetails.ts";
import Loading from "../../components/ui/Loading/Loading.tsx";

export default function GameDetailsPage() {

   const { gameId } = useParams();

   const {
      game,
      journalEntries,
      dlcs,
      loading,
      error,
      setGame,
      reloadEntries,
      reloadDlcs,
      handleEntryUpdated,
      handleEntryDeleted
   } = useGameDetails(gameId);


   const [activeTab, setActiveTab] = useState<GameTab>('overview');

   if (loading) {
      return (
         <main className={styles['loading-page']}>
            <Loading label="Loading game" />
         </main>
      );
   }

   if (error) {
      return <p>{error}</p>
   }

   if (!game) {
      return <p>Game not found</p>;
   }

   return (
      <main className={styles['page-container']}>
         <div className={styles['page-toolbar']}>
            <Link id={styles['back-link']} className='action-button' to="/games">Back to collection</Link>

            <GameTabs activeTab={activeTab} onTabChange={setActiveTab} />
         </div>

         <div className={styles['tab-panel']}>
            {activeTab === 'overview' && (
               <>
                  <h3 className={styles.title}>Overview</h3>
                  <GameOverview 
                     game={game} 
                     editAction={
                        <EditGame
                           key={game.id}
                           game={game}
                           onGameUpdated={setGame}
                        />
                     }
                  />
               </>
            )}

            {activeTab === 'dlc' && 
               <>
                  <h3 className={styles.title}>DLCs : {game.name}</h3>
                  <DlcTab 
                     parentGameId={game.id} 
                     dlcs={dlcs}
                     onDlcsChanged={reloadDlcs}
                  />
               </>
            }

            
            {activeTab === 'journal' && 
               <>
                  <h3 className={styles.title}>Journal Entries : {game.name}</h3>
                  <JournalTab 
                     baseGame={game} 
                     entries={journalEntries}
                     dlcs={dlcs}
                     onEntriesChanged={reloadEntries}
                     onEntryUpdated={handleEntryUpdated}
                     onEntryDeleted={handleEntryDeleted}
                  />
               </>
            }

            {activeTab === 'gallery' && (
               <>
                  <h3 className={styles.title}>Gallery : {game.name}</h3>
                  <GalleryTab entries={journalEntries}/>
               </> 
            )}
         </div>
      </main>
   );
}