import { Link } from 'react-router-dom';

import styles from './Game.module.css';

function ImplementationLink({ link }) {
  if (link.startsWith('http')) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.linkBtn}
      >
        View Implementation →
      </a>
    );
  }

  if (link !== '#') {
    return (
      <Link to={`/${link}`} className={styles.linkBtn}>
        View Implementation →
      </Link>
    );
  }

  return (
    <span className={styles.linkBtn} aria-disabled="true">
      View Implementation →
    </span>
  );
}

const STATUS_CLASS = {
  Complete: styles.statusComplete,
  'In Progress': styles.statusInProgress,
  Planning: styles.statusPlanning,
};

const DIFFICULTY_CLASS = {
  Beginner: styles.difficultyBeginner,
  Intermediate: styles.difficultyIntermediate,
  Advanced: styles.difficultyAdvanced,
};

const CARD_STATUS_CLASS = {
  Complete: styles.cardStatusComplete,
  'In Progress': styles.cardStatusInProgress,
  Planning: styles.cardStatusPlanning,
};

function Game() {
  // Add your implementations here by editing this array
  const implementations = [
    {
      id: 1,
      title: 'Mock Minesweeper Game',
      description:
        'A fully functional minesweeper implementation with timer, flagging, and win/lose detection. This serves as an example for students.',
      author: 'Example Implementation',
      link: 'mock-game',
      difficulty: 'Beginner',
      status: 'Complete',
    },
    {
      id: 2,
      title: 'Basic Minesweeper',
      description: 'A simple implementation with basic game mechanics',
      author: 'Author Name',
      link: '#',
      difficulty: 'Beginner',
      status: 'Complete',
    },
    {
      id: 3,
      title: 'Advanced Minesweeper',
      description: 'Features timer, high scores, and custom difficulty',
      author: 'Author name',
      link: '#',
      difficulty: 'Intermediate',
      status: 'In Progress',
    },
    {
      id: 4,
      title: 'Minesweeper with Themes',
      description: 'Multiple visual themes and sound effects',
      author: 'Author name',
      link: '#',
      difficulty: 'Advanced',
      status: 'Planning',
    },
    {
      id: 5,
      title: 'Сапер',
      description:
        'Класична гра з таймером, прапорцями та визначенням перемоги й поразки.',
      author: 'Kharyna Serhii',
      link: 'kharyna-serhii',
      difficulty: 'Beginner',
      status: 'Complete',
    },
    {
      id: 6,
      title: 'Minesweeper by Artem Zabava',
      description:
        'A React implementation with a timer, flagging, and win/lose detection.',
      author: 'Artem Zabava',
      link: 'zabava-artem',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 19,
      title: 'Minesweeper by Kostiantyn Shaposhnikov',
      description:
        'A React implementation with CSS Modules, a timer, flagging, difficulty levels, and win/lose detection.',
      author: 'Kostiantyn Shaposhnikov',
      link: 'shaposhnikov-kostiantyn',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 14,
      title: 'Minesweeper by Alona Bragina',
      description:
        'A React implementation with a timer, flagging, flood-fill reveal, and win/lose detection.',
      author: 'Alona Bragina',
      link: 'bragina-alona',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 15,
      title: 'Зелений сапер',
      description:
        'Класична гра з таймером, прапорцями та визначенням перемоги й поразки.',
      author: 'Vasylchenko Alina',
      link: 'vasylchenko-alina',
      difficulty: 'Beginner',
      status: 'Complete',
    },
    {
      id: 7,
      title: 'Minesweeper by Pavlo Havras',
      description:
        'Classic Minesweeper with recursive reveal, timer, flags, and retro styling',
      author: 'Pavlo Havras',
      link: 'havras-pavlo',
      difficulty: 'Beginner',
      status: 'Complete',
    },
    {
      id: 8,
      title: 'Minesweeper by Anna Isaieva',
      description:
        'A React Minesweeper game with flood-fill reveal, flagging, timer, and win/loss detection.',
      author: 'Anna Isaieva',
      link: 'isaieva-anna',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 16,
      title: 'Minesweeper by Ivan Hrabovyi',
      description:
        'React Minesweeper with a safe first click, flood-fill reveal, flags, timer, and win/lose detection.',
      author: 'Ivan Hrabovyi',
      link: 'hrabovyi-ivan',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 17,
      title: 'Сапер на React',
      description:
        'React-версія гри: таймер, лічильник прапорців, рекурсивне відкриття порожніх клітинок, визначення перемоги та поразки.',
      author: 'Korzhyk Anton',
      link: 'korzhyk-anton',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 118,
      title: 'Minesweeper by Kseniia Umrykhina',
      description:
        'React Minesweeper with a safe first click, flood-fill reveal, flags, timer, and win/lose detection.',
      author: 'Umrykhina Kseniia',
      link: 'umrykhina-kseniia',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 18,
      title: 'Minesweeper with Difficulty Levels',
      description:
        'Three difficulty levels, safe first click, best times saved per level, built from small components with hooks and CSS Modules',
      author: 'Anastasiia Shevchenko',
      link: 'shevchenko-anastasiia',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 220,
      title: 'Minesweeper by Oleksandr Zhydkov',
      description:
        'React Minesweeper with CSS Modules, a custom useMinesweeper hook, flood-fill reveal, flags, timer, and win/lose detection.',
      author: 'Zhydkov Oleksandr',
      link: 'zhydkov-oleksandr',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 221,
      title: 'Classic Minesweeper by Petro Dubina',
      description:
        'A React implementation of classic Minesweeper with a timer, flags, and recursive cell reveal.',
      author: 'Petro Dubina',
      link: 'dubina-petro',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 119,
      title: 'Сапер - Кваст Артем',
      description:
        'React-версія Сапера: поле 10 × 10, 15 мін, рекурсивне відкриття, прапорці, таймер та керування клавіатурою і дотиком.',
      author: 'Кваст Артем',
      link: 'kvast-artem',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 222,
      title: 'Classic Minesweeper by Nikita Shevchenko',
      description:
        'A React migration of the classic 16×16 Minesweeper game with 40 mines, flood-fill reveal, flags, timer, and win/loss detection.',
      author: 'Shevchenko Nikita',
      link: 'shevchenko-nikita',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 223,
      title: 'Minesweeper by Sofiia Vilchynska',
      description:
        'A neon graffiti React Minesweeper with CSS Modules, flood-fill reveal, flags, a timer, keyboard flagging, and win/lose detection.',
      author: 'Vilchynska Sofiia',
      link: 'vilchynska-sofiia',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
    {
      id: 224,
      title: 'The Walking Sweeper by Oriekhova Anna',
      description:
        'A Walking Dead themed React Minesweeper (9×9, 10 walkers) with CSS Modules, recursive reveal, flags, timer, and win/loss status.',
      author: 'Oriekhova Anna',
      link: 'oriekhova-anna',
      difficulty: 'Beginner',
      status: 'Complete',
    },
    {
      id: 225,
      title: 'Minesweeper by Yehor Bondarenko',
      description:
        'A React Minesweeper with a component architecture, useReducer game logic, timer, flagging, themes, and CSS Modules.',
      author: 'Yehor Bondarenko',
      link: 'bondarenko-yehor',
      difficulty: 'Intermediate',
      status: 'Complete',
    },
  ];

  return (
    <div className={styles.gameContainer}>
      <div className={styles.gameHeader}>
        <h1>Student Implementations</h1>
        <p>Browse student minesweeper implementations</p>
        <div className={styles.instructions}>
          <p>
            <strong>To add implementations:</strong> Edit the implementations
            array in the code
          </p>
        </div>
      </div>

      <div className={styles.implementationsList}>
        {implementations.map((impl) => (
          <div
            key={impl.id}
            data-spot
            className={[
              styles.implementationCard,
              CARD_STATUS_CLASS[impl.status],
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <div className={styles.cardHeader}>
              <h3>{impl.title}</h3>
              <div className={styles.badges}>
                <span
                  className={[styles.badge, STATUS_CLASS[impl.status]]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {impl.status}
                </span>
                <span
                  className={[styles.badge, DIFFICULTY_CLASS[impl.difficulty]]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {impl.difficulty}
                </span>
              </div>
            </div>
            <p className={styles.author}>by {impl.author}</p>
            <p className={styles.description}>{impl.description}</p>
            <div className={styles.cardActions}>
              <ImplementationLink link={impl.link} />
            </div>
          </div>
        ))}
      </div>

      {implementations.length === 0 && (
        <div className={styles.emptyState}>
          <h2>No implementations yet</h2>
          <p>Add implementations by editing the code</p>
        </div>
      )}
    </div>
  );
}

export default Game;
