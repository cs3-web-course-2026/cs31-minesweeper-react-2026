import darylImg from '../images/daryl.jpg';
import carlImg from '../images/carl.jpg';
import walkerImg from '../images/walker.jpg';
import styles from '../WalkingSweeper.module.css';

function SurvivalGuide() {
  return (
    <>
      <section className={styles.legend} aria-label="Sector state legend">
        <h2 className={styles.legendTitle}>
          {"Rick's Survival Guide · Cell States"}
        </h2>
        <ul className={styles.legendList}>
          <li className={styles.legendItem}>
            <span
              className={`${styles.cell} ${styles.cellClosed} ${styles.legendSwatch}`}
              aria-hidden="true"
            />
            <span>Unchecked (Closed)</span>
          </li>
          <li className={styles.legendItem}>
            <span
              className={`${styles.cell} ${styles.cellOpened} ${styles.cellNumber2} ${styles.legendSwatch}`}
              aria-hidden="true"
            >
              2
            </span>
            <span>Cleared (Opened)</span>
          </li>
          <li className={styles.legendItem}>
            <span
              className={`${styles.cell} ${styles.cellClosed} ${styles.cellFlagged} ${styles.cellFlaggedMine} ${styles.legendSwatch}`}
              aria-hidden="true"
            >
              <img src={darylImg} alt="" className={styles.cellPortrait} />
            </span>
            <span>Marked Walker (Flag)</span>
          </li>
          <li className={styles.legendItem}>
            <span
              className={`${styles.cell} ${styles.cellClosed} ${styles.cellFlagged} ${styles.cellFlaggedWrong} ${styles.legendSwatch}`}
              aria-hidden="true"
            >
              <img src={carlImg} alt="" className={styles.cellPortrait} />
              <span className={styles.iconWrong}>×</span>
            </span>
            <span>False Alarm (Wrong)</span>
          </li>
          <li className={styles.legendItem}>
            <span
              className={`${styles.cell} ${styles.cellOpened} ${styles.cellMine} ${styles.legendSwatch}`}
              aria-hidden="true"
            >
              <img src={walkerImg} alt="" className={styles.cellPortrait} />
            </span>
            <span>Walker (Mine)</span>
          </li>
          <li className={styles.legendItem}>
            <span
              className={`${styles.cell} ${styles.cellOpened} ${styles.cellMine} ${styles.cellMineExploded} ${styles.legendSwatch}`}
              aria-hidden="true"
            >
              <img
                src={walkerImg}
                alt=""
                className={`${styles.cellPortrait} ${styles.cellPortraitBitten}`}
              />
            </span>
            <span>Walker Bite! (Hit)</span>
          </li>
        </ul>
      </section>

      <aside
        className={styles.easterEggs}
        aria-label="Walking Dead Easter eggs"
      >
        <span className={styles.eggPill}>🏏 Lucille: On Standby</span>
        <span className={styles.eggPill}>🤠 Sheriff Carl: In the House</span>
        <span className={styles.eggPill}>🏥 Hospital Doors: Sealed</span>
      </aside>
    </>
  );
}

export default SurvivalGuide;
