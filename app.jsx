const { useState, useEffect } = React;

// ==========================================
// ICONOS VECTORIALES (Uso offline sin dependencias)
// ==========================================
const Icons = {
  Home: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>,
  User: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>,
  Image: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
  Scissors: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" /></svg>,
  Print: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>,
  Refresh: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>,
  Moon: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>,
  Sun: () => <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
};

const DEFAULT_IMAGE = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
      <rect width="100%" height="100%" fill="%23fdf4ff"/>
      <circle cx="400" cy="250" r="120" fill="%23fde047"/>
      <path d="M400,130 Q350,170 400,210 Q450,170 400,130" fill="%23f97316"/>
      <circle cx="350" cy="240" r="15" fill="%230f172a"/>
      <circle cx="450" cy="240" r="15" fill="%230f172a"/>
      <path d="M350,300 Q400,360 450,300" fill="none" stroke="%23e11d48" stroke-width="15" stroke-linecap="round"/>
      <text x="50%" y="85%" text-anchor="middle" font-family="system-ui" font-size="50" font-weight="900" fill="%230284c7">¡APRENDO JUGANDO!</text>
    </svg>`;

const LEVEL_COLORS = [
  'bg-red-400 text-white border-red-500',
  'bg-blue-400 text-white border-blue-500',
  'bg-green-400 text-white border-green-500',
  'bg-yellow-400 text-yellow-900 border-yellow-500',
  'bg-purple-400 text-white border-purple-500',
  'bg-pink-400 text-white border-pink-500',
  'bg-indigo-400 text-white border-indigo-500',
  'bg-orange-400 text-white border-orange-500',
];

function App() {
  // === ESTADOS GLOBALES ===
  const [activeTab, setActiveTab] = useState('home');
  const [level, setLevel] = useState(1);
  const [darkMode, setDarkMode] = useState(false);
  const [mod1Mode, setMod1Mode] = useState('play');

  // === DATOS DEL ESTUDIANTE ===
  const [student, setStudent] = useState({
    name: 'LUIS',
    last_name: 'MARTINEZ',
    father: 'CARLOS',
    mother: 'ANA',
    id: '0912345678',
    address: 'BARRIO CENTRO',
    age: '6',
  });
  const [image, setImage] = useState(DEFAULT_IMAGE);

  // === ESTADOS MÓDULO 1 ===
  const [puzzlePieces, setPuzzlePieces] = useState([]);
  const [puzzleSlots, setPuzzleSlots] = useState([]);
  const [selectedPuzzlePieceIdx, setSelectedPuzzlePieceIdx] = useState(null);
  const [puzzleWon, setPuzzleWon] = useState(false);
  const [puzzleAttempts, setPuzzleAttempts] = useState(0);

  // === ESTADOS MÓDULO 2 ===
  const [mod2TargetKey, setMod2TargetKey] = useState('name');
  const [mod2TargetWord, setMod2TargetWord] = useState('');
  const [mod2Pieces, setMod2Pieces] = useState([]);
  const [mod2Slots, setMod2Slots] = useState([]);
  const [selectedPieceIdx, setSelectedPieceIdx] = useState(null);
  const [isWon, setIsWon] = useState(false);
  const [history, setHistory] = useState([]);

  // === PERSISTENCIA LOCAL (OFFLINE) ===
  useEffect(() => {
    const savedData = localStorage.getItem('creaEducaData');
    if (savedData) {
      const { student: s, level: l, history: h } = JSON.parse(savedData);
      if (s) setStudent(s);
      if (l) setLevel(l);
      if (h) setHistory(h);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('creaEducaData', JSON.stringify({ student, level, history }));
  }, [student, level, history]);

  // === INICIALIZACIÓN MÓDULO 1 ===
  const initPuzzle = () => {
    const word = student.name ? student.name.toUpperCase() : 'LUIS';
    const chars = word.split('');
    const total = chars.length;

    const slots = chars.map((char, index) => ({
      correctChar: char,
      correctIndex: index,
      placedPiece: null,
      id: `puzzle-slot-${index}`,
      guideNumber: index + 1
    }));

    const pieces = chars.map((char, index) => ({
      char,
      correctIndex: index,
      guideNumber: index + 1,
      id: `puzzle-piece-${index}-${Date.now()}`,
      bgOffset: (index / (total - 1 || 1)) * 100,
      colorClass: LEVEL_COLORS[index % LEVEL_COLORS.length]
    }));

    setPuzzleSlots(slots);

    if (level === 1) {
      setPuzzlePieces(pieces);
    } else {
      setPuzzlePieces([...pieces].sort(() => Math.random() - 0.5));
    }

    setSelectedPuzzlePieceIdx(null);
    setPuzzleWon(false);
    setPuzzleAttempts(0);
  };

  useEffect(() => {
    if (activeTab === 'mod1' && mod1Mode === 'play') {
      initPuzzle();
    }
  }, [level, student, activeTab, mod1Mode]);

  // === CONTROL MÓDULO 1 ===
  const handlePuzzlePieceSelect = (idx) => {
    if (puzzlePieces[idx] !== null) {
      setSelectedPuzzlePieceIdx(idx);
    }
  };

  const handlePuzzleSlotSelect = (slotIdx) => {
    if (selectedPuzzlePieceIdx === null) return;
    const slot = puzzleSlots[slotIdx];
    if (slot.placedPiece !== null) return;

    const piece = puzzlePieces[selectedPuzzlePieceIdx];
    let isCorrect = false;

    if (level === 1 || level === 2) {
      if (piece.correctIndex === slotIdx) isCorrect = true;
    } else {
      isCorrect = true;
    }

    if (isCorrect) {
      const newSlots = [...puzzleSlots];
      newSlots[slotIdx].placedPiece = piece;
      setPuzzleSlots(newSlots);

      const newPieces = [...puzzlePieces];
      newPieces[selectedPuzzlePieceIdx] = null;
      setPuzzlePieces(newPieces);
      setSelectedPuzzlePieceIdx(null);

      checkPuzzleWin(newSlots);
    } else {
      setPuzzleAttempts(prev => prev + 1);
      setSelectedPuzzlePieceIdx(null);
    }
  };

  const checkPuzzleWin = (slots) => {
    const isFull = slots.every(s => s.placedPiece !== null);
    if (isFull) {
      const isPerfect = slots.every((s, idx) => s.placedPiece.correctIndex === idx);
      if (isPerfect) {
        setPuzzleWon(true);
        const newRecord = { date: new Date().toLocaleString(), activity: 'Rompecabezas: ' + student.name, level: level };
        setHistory([newRecord, ...history].slice(0, 10));
      }
    }
  };

  const removePuzzlePiece = (slotIdx) => {
    if (puzzleWon) return;
    const slot = puzzleSlots[slotIdx];
    if (!slot.placedPiece) return;

    const newPieces = [...puzzlePieces];
    const emptyIdx = newPieces.findIndex(p => p === null);
    if (emptyIdx !== -1) newPieces[emptyIdx] = slot.placedPiece;
    else newPieces.push(slot.placedPiece);

    const newSlots = [...puzzleSlots];
    newSlots[slotIdx].placedPiece = null;

    setPuzzlePieces(newPieces);
    setPuzzleSlots(newSlots);
  };

  // === INICIALIZACIÓN MÓDULO 2 ===
  const initModule2 = (keyStr) => {
    setMod2TargetKey(keyStr);
    const word = student[keyStr] || '';
    setMod2TargetWord(word);

    const chars = word.toUpperCase().split('');
    let colorIndex = 0;

    const slots = chars.map((char, index) => {
      const isSpace = char === ' ';
      const cIdx = isSpace ? -1 : colorIndex++;
      return {
        correctChar: char,
        placedPiece: null,
        id: `slot-${index}`,
        isSpace: isSpace,
        colorClass: isSpace ? '' : LEVEL_COLORS[cIdx % LEVEL_COLORS.length]
      };
    });

    colorIndex = 0;
    const pieces = chars.filter(c => c !== ' ').map((char, index) => ({
      char,
      id: `piece-${index}-${Date.now()}`,
      colorClass: LEVEL_COLORS[index % LEVEL_COLORS.length]
    }));

    if (level === 1) {
      setMod2Pieces(pieces);
    } else if (level === 2) {
      setMod2Pieces(pieces.sort(() => Math.random() - 0.5));
    } else {
      const neutralPieces = pieces.map(p => ({
        ...p,
        colorClass: 'bg-slate-200 text-slate-800 border-slate-400'
      })).sort(() => Math.random() - 0.5);
      setMod2Pieces(neutralPieces);
    }

    setMod2Slots(slots);
    setSelectedPieceIdx(null);
    setIsWon(false);
  };

  useEffect(() => {
    if (activeTab === 'mod2') {
      initModule2(mod2TargetKey);
    }
  }, [level, student, activeTab]);

  // === CONTROL MÓDULO 2 ===
  const handlePieceSelect = (idx) => {
    if (mod2Pieces[idx] !== null) {
      setSelectedPieceIdx(idx);
    }
  };

  const handleSlotSelect = (slotIdx) => {
    if (selectedPieceIdx === null) return;
    const slot = mod2Slots[slotIdx];
    if (slot.isSpace || slot.placedPiece !== null) return;

    const piece = mod2Pieces[selectedPieceIdx];
    let isCorrect = false;

    if (level === 1 || level === 2) {
      if (piece.char === slot.correctChar) isCorrect = true;
    } else {
      isCorrect = true;
    }

    if (isCorrect) {
      const newSlots = [...mod2Slots];
      newSlots[slotIdx].placedPiece = piece;
      setMod2Slots(newSlots);

      const newPieces = [...mod2Pieces];
      newPieces[selectedPieceIdx] = null;
      setMod2Pieces(newPieces);
      setSelectedPieceIdx(null);

      checkWin(newSlots);
    } else {
      setSelectedPieceIdx(null);
    }
  };

  const checkWin = (slots) => {
    const nonSpaceSlots = slots.filter(s => !s.isSpace);
    const isFull = nonSpaceSlots.every(s => s.placedPiece !== null);

    if (isFull) {
      const isPerfect = nonSpaceSlots.every(s => s.placedPiece.char === s.correctChar);
      if (isPerfect) {
        setIsWon(true);
        const newRecord = { date: new Date().toLocaleString(), activity: mod2TargetKey, level: level };
        setHistory([newRecord, ...history].slice(0, 10));
      }
    }
  };

  const removePiece = (slotIdx) => {
    if (isWon) return;
    const slot = mod2Slots[slotIdx];
    if (!slot.placedPiece) return;

    const newPieces = [...mod2Pieces];
    const emptyIdx = newPieces.findIndex(p => p === null);
    if (emptyIdx !== -1) newPieces[emptyIdx] = slot.placedPiece;
    else newPieces.push(slot.placedPiece);

    const newSlots = [...mod2Slots];
    newSlots[slotIdx].placedPiece = null;

    setMod2Pieces(newPieces);
    setMod2Slots(newSlots);
  };

  const handlePrint = () => {
    window.print();
  };

  const themeClasses = darkMode ? 'bg-slate-900 text-slate-100' : 'bg-[#f4f9ff] text-slate-800';
  const cardClasses = darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-sky-100';

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 pb-20 ${themeClasses}`}>

      {/* === NAVEGACIÓN === */}
      <nav className={`print:hidden shadow-md p-4 sticky top-0 z-50 ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-sky-500 p-2.5 rounded-2xl text-white shadow-inner">
              <span className="font-black text-xl">CE</span>
            </div>
            <div>
              <h1 className="text-2xl font-black text-sky-600 tracking-tight">CreaEduca</h1>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Aprender Jugando</p>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 hide-scrollbar">
            {[
              { id: 'home', icon: Icons.Home, label: 'Inicio' },
              { id: 'profile', icon: Icons.User, label: 'Alumno' },
              { id: 'mod1', icon: Icons.Image, label: 'Mod 1: Imagen' },
              { id: 'mod2', icon: Icons.Scissors, label: 'Mod 2: Recortar' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold transition whitespace-nowrap ${activeTab === tab.id
                  ? 'bg-sky-500 text-white shadow-md'
                  : `${darkMode ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' : 'bg-slate-100 text-slate-600 hover:bg-sky-100'}`
                  }`}
              >
                <tab.icon /> {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className={`flex items-center p-1 rounded-full border-2 ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-100 border-slate-200'}`}>
              {[1, 2, 3].map(l => (
                <button
                  key={l}
                  onClick={() => setLevel(l)}
                  className={`w-10 h-10 rounded-full font-black flex items-center justify-center transition ${level === l
                    ? 'bg-amber-400 text-amber-900 shadow-md transform scale-110'
                    : `${darkMode ? 'text-slate-400 hover:bg-slate-600' : 'text-slate-500 hover:bg-slate-200'}`
                    }`}
                >
                  N{l}
                </button>
              ))}
            </div>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2.5 rounded-full transition ${darkMode ? 'bg-amber-400 text-slate-900' : 'bg-slate-800 text-yellow-300'}`}
            >
              {darkMode ? <Icons.Sun /> : <Icons.Moon />}
            </button>
          </div>
        </div>
      </nav>

      {/* === CABECERA DE IMPRESIÓN === */}
      <div className="hidden print:flex justify-between items-end border-b-4 border-slate-800 pb-4 mb-8 text-black">
        <div>
          <h2 className="text-3xl font-black uppercase">Actividad Pedagógica</h2>
          <p className="text-lg font-bold text-slate-600">Nivel: {level}</p>
        </div>
        <div className="text-right">
          <p className="text-xl font-bold">Estudiante: {student.name} {student.last_name}</p>
          <p className="text-lg">Fecha: {new Date().toLocaleDateString()}</p>
        </div>
      </div>

      <main className="max-w-6xl mx-auto p-4 mt-6">

        {/* VISTA 1: INICIO */}
        {activeTab === 'home' && (
          <div className="print:hidden text-center space-y-8 py-12">
            <h2 className="text-5xl md:text-6xl font-black text-sky-500 mb-4 tracking-tight">¡Bienvenido al Aula!</h2>
            <p className={`text-xl max-w-2xl mx-auto font-medium ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              Crea actividades interactivas, rompecabezas y material imprimible.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className={`p-8 rounded-3xl shadow-lg border-t-8 border-amber-400 transform transition hover:-translate-y-2 ${cardClasses}`}>
                <div className="w-20 h-20 mx-auto bg-amber-100 text-amber-500 rounded-full flex items-center justify-center mb-4">
                  <Icons.User />
                </div>
                <h3 className="text-2xl font-black mb-2">1. Configura</h3>
                <p className="opacity-80 font-medium">Ingresa el nombre, edad, dirección y datos familiares del estudiante.</p>
              </div>
              <div className={`p-8 rounded-3xl shadow-lg border-t-8 border-indigo-400 transform transition hover:-translate-y-2 ${cardClasses}`}>
                <div className="w-20 h-20 mx-auto bg-indigo-100 text-indigo-500 rounded-full flex items-center justify-center mb-4">
                  <Icons.Image />
                </div>
                <h3 className="text-2xl font-black mb-2">2. Rompecabezas</h3>
                <p className="opacity-80 font-medium">Sube una foto y juega al rompecabezas guiado de letras adaptativo por niveles.</p>
              </div>
              <div className={`p-8 rounded-3xl shadow-lg border-t-8 border-emerald-400 transform transition hover:-translate-y-2 ${cardClasses}`}>
                <div className="w-20 h-20 mx-auto bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mb-4">
                  <Icons.Scissors />
                </div>
                <h3 className="text-2xl font-black mb-2">3. Recorta y Pega</h3>
                <p className="opacity-80 font-medium">Actividades dinámicas para armar nombres, cédula o dirección domiciliaria.</p>
              </div>
            </div>

            <button onClick={() => setActiveTab('profile')} className="mt-12 px-10 py-5 bg-sky-500 hover:bg-sky-600 text-white font-black text-2xl rounded-full shadow-xl hover:shadow-2xl transition transform hover:scale-105">
              ¡Comenzar Actividades!
            </button>
          </div>
        )}

        {/* VISTA 2: FORMULARIO */}
        {activeTab === 'profile' && (
          <div className={`print:hidden p-8 rounded-3xl shadow-xl border-4 ${darkMode ? 'border-slate-700 bg-slate-800' : 'border-sky-100 bg-white'} max-w-3xl mx-auto`}>
            <h2 className="text-3xl font-black mb-8 flex items-center gap-3 text-sky-500">
              <span className="bg-sky-100 p-2 rounded-xl"><Icons.User /></span> Ficha del Estudiante
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-black mb-2 opacity-70 tracking-widest uppercase">Nombres</label>
                <input
                  type="text"
                  value={student.name}
                  onChange={e => setStudent({ ...student, name: e.target.value.toUpperCase().replace(/[^A-ZÑ ]/g, '') })}
                  className={`w-full p-4 text-2xl font-black border-2 rounded-2xl focus:ring-4 outline-none transition ${darkMode ? 'bg-slate-700 border-slate-600 focus:ring-sky-900' : 'bg-slate-50 border-slate-200 focus:ring-sky-200'}`}
                  placeholder="EJ: LUIS"
                />
              </div>

              <div>
                <label className="block text-sm font-black mb-2 opacity-70 tracking-widest uppercase">Apellidos</label>
                <input
                  type="text"
                  value={student.last_name}
                  onChange={e => setStudent({ ...student, last_name: e.target.value.toUpperCase().replace(/[^A-ZÑ ]/g, '') })}
                  className={`w-full p-4 text-2xl font-black border-2 rounded-2xl focus:ring-4 outline-none transition ${darkMode ? 'bg-slate-700 border-slate-600 focus:ring-sky-900' : 'bg-slate-50 border-slate-200 focus:ring-sky-200'}`}
                  placeholder="EJ: MARTINEZ"
                />
              </div>

              <div>
                <label className="block text-sm font-black mb-2 opacity-70 tracking-widest uppercase">Edad</label>
                <input
                  type="number"
                  value={student.age}
                  onChange={e => setStudent({ ...student, age: e.target.value })}
                  className={`w-full p-4 text-xl font-bold border-2 rounded-2xl outline-none transition ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}
                />
              </div>

              <div>
                <label className="block text-sm font-black mb-2 opacity-70 tracking-widest uppercase">Número Cédula</label>
                <input
                  type="text"
                  value={student.id}
                  onChange={e => setStudent({ ...student, id: e.target.value })}
                  className={`w-full p-4 text-xl font-bold border-2 rounded-2xl outline-none transition ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}
                />
              </div>

              <div>
                <label className="block text-sm font-black mb-2 opacity-70 tracking-widest uppercase">Nombre de Mamá</label>
                <input
                  type="text"
                  value={student.mother}
                  onChange={e => setStudent({ ...student, mother: e.target.value.toUpperCase() })}
                  className={`w-full p-4 text-xl font-bold border-2 rounded-2xl outline-none transition ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}
                />
              </div>

              <div>
                <label className="block text-sm font-black mb-2 opacity-70 tracking-widest uppercase">Nombre de Papá</label>
                <input
                  type="text"
                  value={student.father}
                  onChange={e => setStudent({ ...student, father: e.target.value.toUpperCase() })}
                  className={`w-full p-4 text-xl font-bold border-2 rounded-2xl outline-none transition ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-black mb-2 opacity-70 tracking-widest uppercase">Dirección de Domicilio</label>
                <input
                  type="text"
                  value={student.address}
                  onChange={e => setStudent({ ...student, address: e.target.value.toUpperCase() })}
                  className={`w-full p-4 text-xl font-bold border-2 rounded-2xl outline-none transition ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}
                />
              </div>
            </div>

            <button onClick={() => setActiveTab('mod1')} className="w-full mt-8 px-6 py-4 bg-sky-500 hover:bg-sky-600 text-white font-black text-xl rounded-2xl shadow-lg transition transform hover:-translate-y-1">
              Guardar y Continuar
            </button>
          </div>
        )}

        {/* VISTA 3: MÓDULO 1 - ROMPECABEZAS */}
        {activeTab === 'mod1' && (
          <div className="space-y-6">
            <div className={`print:hidden flex flex-col md:flex-row justify-between items-center gap-4 p-6 rounded-3xl border-4 ${darkMode ? 'bg-indigo-900 border-indigo-700' : 'bg-indigo-50 border-indigo-100'}`}>
              <div>
                <h2 className="text-3xl font-black text-indigo-500 mb-1">Módulo 1: Rompecabezas del Nombre</h2>
                <p className="opacity-80 font-semibold">Une las partes de tu foto ordenando las piezas de tu nombre.</p>
              </div>
              <div className="flex flex-wrap gap-3 w-full md:w-auto">
                <button
                  onClick={handlePrint}
                  className="flex-1 md:flex-none px-5 py-2.5 font-black rounded-xl border-2 border-indigo-600 bg-indigo-500 text-white hover:bg-indigo-600 transition shadow-lg hover:shadow-xl flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                >
                  <Icons.Print /> Exportar a PDF
                </button>
                <label className="flex-1 md:flex-none text-center px-5 py-2.5 bg-sky-500 hover:bg-sky-600 text-white font-black rounded-xl cursor-pointer shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 whitespace-nowrap flex items-center justify-center gap-2">
                  <span>📸</span> Subir Foto
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (ev) => setImage(ev.target.result);
                      reader.readAsDataURL(file);
                    }
                  }} />
                </label>
              </div>
            </div>

            <div className="space-y-8 print:hidden">
              <div className={`p-8 rounded-3xl shadow-sm border-2 ${cardClasses} space-y-8`}>

                {puzzleWon && (
                  <div className="text-center p-6 bg-emerald-50 rounded-2xl border-2 border-emerald-300 animate-bounce">
                    <h2 className="text-4xl font-black text-emerald-600 mb-2">¡EXCELENTE TRABAJO! 🎉</h2>
                    <p className="text-xl font-black text-emerald-700 font-black">Armaste el rompecabezas de tu nombre {student.name}</p>
                    <button onClick={initPuzzle} className="mt-4 px-6 py-2.5 bg-emerald-500 text-white font-black rounded-xl hover:bg-emerald-600 transition">
                      Volver a Jugar
                    </button>
                  </div>
                )}

                {/* CASILLEROS DESTINO */}
                <div className="space-y-4">
                  <span className="block font-black text-slate-400 text-center text-sm uppercase tracking-widest">
                    🎯 Casilleros de Destino
                  </span>
                  <div
                    className="flex flex-wrap justify-center gap-4 mx-auto w-full"
                  >
                    {puzzleSlots.map((slot, idx) => (
                      <div
                        key={slot.id}
                        onClick={() => handlePuzzleSlotSelect(idx)}
                        onDoubleClick={() => removePuzzlePiece(idx)}
                        className={`relative w-24 sm:w-28 aspect-[3/4] rounded-3xl border-4 transition-all flex flex-col p-1 cursor-pointer ${slot.placedPiece
                          ? 'border-emerald-500 bg-emerald-50 shadow-md hover:scale-[1.02]'
                          : 'border-dashed border-[#b1b8c9] bg-[#eef2f7] hover:bg-slate-100 hover:scale-[1.02]'
                          }`}
                      >
                        {slot.placedPiece ? (
                          <div className="relative w-full h-full bg-white rounded-2xl flex flex-col p-2">
                            {level < 3 && (
                              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-[#5c5cff] text-white font-black flex items-center justify-center text-lg z-10 shadow-md">
                                {slot.placedPiece.guideNumber}
                              </div>
                            )}
                            <div className="w-full aspect-square relative rounded-lg overflow-hidden mb-2 border border-slate-200">
                              <div
                                className="absolute inset-0 w-full h-full"
                                style={{
                                  backgroundImage: `url(${image})`,
                                  backgroundSize: `${puzzleSlots.length * 100}% 100%`,
                                  backgroundPosition: `${slot.placedPiece.bgOffset}% 0%`,
                                  backgroundRepeat: 'no-repeat'
                                }}
                              />
                            </div>
                            <div className="w-full bg-emerald-100 text-emerald-900 rounded-lg py-1.5 flex items-center justify-center flex-1">
                              <span className="font-black text-2xl">{slot.placedPiece.char}</span>
                            </div>
                          </div>
                        ) : (
                          <div className="flex-1 w-full flex flex-col items-center justify-end pb-4">
                            {level <= 2 && (
                              <span className="font-black text-5xl text-slate-400 opacity-60 block mb-1">
                                {slot.correctChar}
                              </span>
                            )}
                            {level === 1 && (
                              <span className="font-black text-2xl text-slate-400 opacity-60 block">
                                {slot.guideNumber}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* GUÍA INTERMEDIA */}
                {level < 3 && !puzzleWon && (
                  <div className="flex justify-center gap-2 border-t border-slate-200/50 pt-4">
                    {student.name.split('').map((char, index) => (
                      <div
                        key={index}
                        className={`w-12 h-16 rounded-2xl border-4 font-black text-3xl flex items-center justify-center ${LEVEL_COLORS[index % LEVEL_COLORS.length]}`}
                      >
                        {char}
                      </div>
                    ))}
                  </div>
                )}

                {/* PIEZAS DISPONIBLES */}
                {!puzzleWon && (
                  <div className="bg-[#cbd5e1]/40 p-6 rounded-3xl border border-slate-300 shadow-sm space-y-4">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-slate-300 pb-3">
                      <div className="flex items-center gap-2 text-indigo-900">
                        <span>💡</span>
                        <span className="font-black text-lg">Piezas Disponibles:</span>
                      </div>
                      <p className="text-indigo-800 font-semibold text-sm text-center">

                      </p>
                    </div>

                    <div className="flex flex-wrap gap-4 justify-center">
                      {puzzlePieces.map((piece, idx) => {
                        if (piece === null) return null;
                        const isSelected = selectedPuzzlePieceIdx === idx;

                        return (
                          <div
                            key={piece.id}
                            onClick={() => handlePuzzlePieceSelect(idx)}
                            className={`relative w-24 sm:w-28 bg-white rounded-2xl border-2 transition-all transform hover:scale-105 active:scale-95 flex flex-col p-2 shadow-md cursor-pointer ${isSelected ? 'border-indigo-600 ring-4 ring-indigo-300 scale-102 shadow-lg' : 'border-slate-300'
                              }`}
                          >
                            {level < 3 && (
                              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-[#5c5cff] text-white font-black flex items-center justify-center text-lg z-10 shadow-md">
                                {piece.guideNumber}
                              </div>
                            )}
                            <div className="w-full aspect-square relative rounded-lg overflow-hidden mb-2 border border-slate-200 shadow-inner">
                              <div
                                className="absolute inset-0 w-full h-full"
                                style={{
                                  backgroundImage: `url(${image})`,
                                  backgroundSize: `${puzzleSlots.length * 100}% 100%`,
                                  backgroundPosition: `${piece.bgOffset}% 0%`,
                                  backgroundRepeat: 'no-repeat'
                                }}
                              />
                            </div>
                            <div className="w-full bg-[#e2e8f0] text-[#1e293b] rounded-lg py-1.5 flex items-center justify-center">
                              <span className="font-black text-2xl">{piece.char}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* FICHA IMPRIMIBLE (SOLO VISIBLE AL IMPRIMIR) */}
            <div className="hidden print:block w-full text-black">
              <div className="space-y-8 bg-white p-4">
                {/* CASILLEROS DESTINO (VACÍOS para imprimir y recortar/pegar) */}
                <div className="space-y-4">
                  <span className="block font-black text-slate-500 text-center text-sm uppercase tracking-widest">
                    🎯 Casilleros de Destino
                  </span>
                  <div
                    className="flex flex-wrap justify-center gap-4 mx-auto w-full"
                  >
                    {student.name.split('').map((char, index) => (
                      <div
                        key={`print-slot-${index}`}
                        className="relative w-24 sm:w-28 aspect-[3/4] rounded-3xl border-4 border-dashed border-slate-400 bg-slate-50 flex flex-col p-1 items-center justify-end pb-4"
                      >
                        {level <= 2 && (
                          <span className="font-black text-5xl text-slate-400 opacity-60 block mb-1">
                            {char}
                          </span>
                        )}
                        {level === 1 && (
                          <span className="font-black text-2xl text-slate-400 opacity-60 block">
                            {index + 1}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* GUÍA INTERMEDIA (si es nivel < 3) */}
                {level < 3 && (
                  <div className="flex justify-center gap-2 border-t border-slate-200/50 pt-4">
                    {student.name.split('').map((char, index) => (
                      <div
                        key={`print-guide-${index}`}
                        className={`w-12 h-16 rounded-2xl border-4 font-black text-3xl flex items-center justify-center ${LEVEL_COLORS[index % LEVEL_COLORS.length]}`}
                      >
                        {char}
                      </div>
                    ))}
                  </div>
                )}

                {/* PIEZAS DISPONIBLES (SIEMPRE TODAS, para recortar) */}
                <div className="bg-[#cbd5e1]/40 p-6 rounded-3xl border border-slate-300 shadow-sm space-y-4">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-slate-300 pb-3">
                    <div className="flex items-center gap-2 text-indigo-900">
                      <span>💡</span>
                      <span className="font-black text-lg">Piezas para recortar:</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 justify-center">
                    {student.name.split('').map((char, index) => {
                      const total = student.name.length;
                      const bgOffset = (index / (total - 1 || 1)) * 100;
                      return (
                        <div
                          key={`print-piece-${index}`}
                          className="relative w-24 sm:w-28 bg-white rounded-2xl border-2 border-slate-300 flex flex-col p-2 shadow-md"
                        >
                          {level < 3 && (
                            <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-[#5c5cff] text-white font-black flex items-center justify-center text-lg z-10 shadow-md">
                              {index + 1}
                            </div>
                          )}
                          <div className="w-full aspect-square relative rounded-lg overflow-hidden mb-2 border border-slate-200 shadow-inner">
                            <div
                              className="absolute inset-0 w-full h-full"
                              style={{
                                backgroundImage: `url(${image})`,
                                backgroundSize: `${total * 100}% 100%`,
                                backgroundPosition: `${bgOffset}% 0%`,
                                backgroundRepeat: 'no-repeat'
                              }}
                            />
                          </div>
                          <div className="w-full bg-[#e2e8f0] text-[#1e293b] rounded-lg py-1.5 flex items-center justify-center">
                            <span className="font-black text-2xl">{char}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* VISTA 4: MÓDULO 2 */}
        {activeTab === 'mod2' && (
          <div className="space-y-6">
            <div className={`print:hidden flex flex-col md:flex-row justify-between items-center gap-4 p-6 rounded-3xl border-4 ${darkMode ? 'bg-emerald-900 border-emerald-700' : 'bg-emerald-50 border-emerald-100'}`}>
              <div>
                <h2 className="text-3xl font-black text-emerald-500 mb-1">2. Recortar y Pegar</h2>
                <p className="opacity-80 font-medium">Forma tus datos personales arrastrando las letras o números.</p>
              </div>
              <div className="flex flex-wrap gap-3 w-full md:w-auto">
                <select
                  value={mod2TargetKey}
                  onChange={(e) => initModule2(e.target.value)}
                  className={`px-4 py-3 border-2 rounded-2xl font-black outline-none shadow-sm flex-1 md:flex-none ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-emerald-200 text-emerald-900'}`}
                >
                  <option value="name">Nombre ({student.name})</option>
                  <option value="last_name">Apellido ({student.last_name})</option>
                  <option value="father">Papá ({student.father})</option>
                  <option value="mother">Mamá ({student.mother})</option>
                  <option value="id">Cédula ({student.id})</option>
                  <option value="address">Dirección ({student.address})</option>
                </select>
                <button onClick={() => initModule2(mod2TargetKey)} className="px-4 py-3 bg-white border rounded-2xl shadow">
                  <Icons.Refresh />
                </button>
                <button onClick={handlePrint} className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-md transition">
                  <Icons.Print /> Exportar PDF
                </button>
              </div>
            </div>

            <div className={`p-8 rounded-3xl shadow-sm border-2 ${isWon ? 'border-emerald-400 bg-emerald-50' : cardClasses} print:hidden`}>
              {isWon && (
                <div className="text-center mb-8 animate-bounce">
                  <h2 className="text-5xl font-black text-emerald-500 mb-2">¡LO LOGRASTE! 🎉</h2>
                </div>
              )}

              <div className="mb-12">
                <h3 className="font-black opacity-40 mb-6 tracking-widest uppercase">Casilleros</h3>
                <div className="flex flex-wrap justify-center gap-3">
                  {mod2Slots.map((slot, idx) => {
                    if (slot.isSpace) return <div key={slot.id} className="w-8" />;
                    return (
                      <div
                        key={slot.id}
                        onClick={() => handleSlotSelect(idx)}
                        onDoubleClick={() => removePiece(idx)}
                        className={`relative w-16 h-20 md:w-20 md:h-28 rounded-2xl border-4 flex items-center justify-center cursor-pointer transition-all ${slot.placedPiece
                          ? `${slot.placedPiece.colorClass} border-solid shadow-md`
                          : `border-dashed ${darkMode ? 'border-slate-600 bg-slate-800' : 'border-slate-300 bg-slate-50'}`
                          }`}
                      >
                        {!slot.placedPiece && level <= 2 && (
                          <div className="absolute -top-4 -right-3 w-8 h-8 bg-slate-800 text-white rounded-full flex items-center justify-center font-bold text-xs">
                            {idx + 1}
                          </div>
                        )}
                        {!slot.placedPiece && level === 1 && (
                          <span className="text-4xl opacity-20">{slot.correctChar}</span>
                        )}
                        {slot.placedPiece && <span className="text-4xl font-black">{slot.placedPiece.char}</span>}
                      </div>
                    )
                  })}
                </div>
              </div>

              {!isWon && (
                <div className="pt-10 border-t-4 border-dashed border-slate-200">
                  <h3 className="font-black opacity-40 mb-6 tracking-widest uppercase">Letras Recortadas</h3>
                  <div className="flex flex-wrap justify-center gap-3">
                    {mod2Pieces.map((piece, idx) => {
                      if (!piece) return <div key={`empty-${idx}`} className="w-16 h-20 md:w-20 md:h-28" />;
                      const isSelected = selectedPieceIdx === idx;
                      return (
                        <div
                          key={piece.id}
                          onClick={() => handlePieceSelect(idx)}
                          className={`w-16 h-20 md:w-20 md:h-28 rounded-2xl border-4 flex items-center justify-center cursor-pointer transition-all ${piece.colorClass} ${isSelected ? 'ring-8 ring-sky-400 scale-105' : ''}`}
                        >
                          <span className="text-4xl font-black">{piece.char}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* FICHA IMPRIMIBLE DE MODULO 2 (SOLO VISIBLE AL IMPRIMIR) */}
            <div className="hidden print:block w-full text-black">
              <div className="space-y-12 bg-white p-6">

                {/* CASILLEROS */}
                <div className="space-y-6">
                  <h3 className="text-2xl font-black opacity-60 tracking-widest uppercase border-b-4 border-slate-200 pb-2">
                    Casilleros
                  </h3>
                  <div className="flex flex-wrap justify-center gap-4">
                    {mod2Slots.map((slot, idx) => {
                      if (slot.isSpace) return <div key={`print-mod2-space-${idx}`} className="w-12" />;
                      return (
                        <div
                          key={`print-mod2-slot-${idx}`}
                          className="relative w-24 h-32 sm:w-28 sm:h-36 border-4 border-dashed border-slate-400 bg-slate-50 rounded-2xl flex flex-col items-center justify-end pb-4"
                        >
                          {level <= 2 && (
                            <div className="absolute -top-4 -right-3 w-8 h-8 bg-slate-800 text-white rounded-full flex items-center justify-center font-bold text-xs">
                              {idx + 1}
                            </div>
                          )}
                          {level === 1 && (
                            <span className="text-5xl font-black text-slate-400 opacity-60">{slot.correctChar}</span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* LINEA DIVISORIA PUNTEADA */}
                <div className="border-t-4 border-dashed border-slate-300 my-8" />

                {/* LETRAS RECORTADAS */}
                <div className="space-y-6">
                  <h3 className="text-2xl font-black opacity-60 tracking-widest uppercase border-b-2 border-slate-200 pb-2">
                    Letras para recortar
                  </h3>
                  <div className="flex flex-wrap justify-center gap-6">
                    {mod2Slots.filter(s => !s.isSpace).map((slot, idx) => {
                      const colorClass = LEVEL_COLORS[idx % LEVEL_COLORS.length];
                      const borderColor = colorClass.split(' ')[2] || 'border-slate-500';
                      const textColor = colorClass.split(' ')[0].replace('bg-', 'text-').replace('400', '600') || 'text-slate-600';

                      return (
                        <div
                          key={`print-mod2-piece-${idx}`}
                          className={`w-24 h-32 sm:w-28 sm:h-36 rounded-3xl border-4 flex items-center justify-center bg-white shadow-md ${borderColor} ${textColor}`}
                        >
                          <span className="text-6xl font-black">{slot.correctChar}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

      </main>
    </div>
  );
}

const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(<App />);
