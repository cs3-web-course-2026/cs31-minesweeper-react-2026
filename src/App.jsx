import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Game from './pages/Game';
import UmrykhinaKseniia from './pages/UmrykhinaKseniia';
import MockGame from './pages/MockGame';
import ZabavaArtem from './pages/ZabavaArtem';
import Minesweeper from './pages/KharynaSerhii';
import IsaievaAnna from './pages/IsaievaAnna';
import ShaposhnikovKostiantyn from './pages/ShaposhnikovKostiantyn';
import VasylchenkoAlina from './pages/VasylchenkoAlina/Minesweeper';
import HavrasPavlo from './pages/HavrasPavlo';
import ShevchenkoAnastasiia from './pages/ShevchenkoAnastasiia';
import HrabovyiIvan from './pages/HrabovyiIvan';
import BraginaAlona from './pages/BraginaAlona';
import KorzhykAnton from './pages/KorzhykAnton';
import KvastArtem from './pages/KvastArtem';
import ZhydkovOleksandr from './pages/ZhydkovOleksandr';
import DubinaPetro from './pages/DubinaPetro';
import ShevchenkoNikita from './pages/ShevchenkoNikita';
import VilchynskaSofiia from './pages/VilchynskaSofiia';
import OriekhovaAnna from './pages/OriekhovaAnna';

import BondarenkoYehor from './pages/BondarenkoYehor';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="game" element={<Game />} />
        <Route path="mock-game" element={<MockGame />} />
        <Route path="zabava-artem" element={<ZabavaArtem />} />
        <Route path="kharyna-serhii" element={<Minesweeper />} />
        <Route path="bondarenko-yehor" element={<BondarenkoYehor />} />
        <Route path="isaieva-anna" element={<IsaievaAnna />} />
        <Route
          path="shaposhnikov-kostiantyn"
          element={<ShaposhnikovKostiantyn />}
        />
        <Route path="vasylchenko-alina" element={<VasylchenkoAlina />} />
        <Route path="havras-pavlo" element={<HavrasPavlo />} />
        <Route
          path="shevchenko-anastasiia"
          element={<ShevchenkoAnastasiia />}
        />
        <Route path="hrabovyi-ivan" element={<HrabovyiIvan />} />
        <Route path="bragina-alona" element={<BraginaAlona />} />
        <Route path="korzhyk-anton" element={<KorzhykAnton />} />
        <Route path="umrykhina-kseniia" element={<UmrykhinaKseniia />} />
        <Route path="kvast-artem" element={<KvastArtem />} />
        <Route path="zhydkov-oleksandr" element={<ZhydkovOleksandr />} />
        <Route path="dubina-petro" element={<DubinaPetro />} />
        <Route path="shevchenko-nikita" element={<ShevchenkoNikita />} />
        <Route path="vilchynska-sofiia" element={<VilchynskaSofiia />} />
        <Route path="oriekhova-anna" element={<OriekhovaAnna />} />
      </Route>
    </Routes>
  );
}

export default App;
