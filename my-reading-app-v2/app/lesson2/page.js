'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Lesson() {
  const [step, setStep] = useState(1);
  const totalSteps = 14;

  const nextStep = () => setStep(s => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const speak = (text) => {
    const audio = new Audio(`/audio/${text}.mp4`);
    audio.play().catch(() => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ru-RU';
        utterance.rate = 0.8;
        window.speechSynthesis.speak(utterance);
      }
    });
  };

  return (
    <main className="min-h-screen bg-yellow-50 flex flex-col items-center p-6 relative">
      <div className="w-full max-w-3xl flex justify-between items-center mb-8">
        <Link href="/" className="text-gray-500 hover:text-gray-800 text-lg">
          ← Главная
        </Link>
      <button
          onClick={() => speak(step.toString())}
          className="bg-blue-100 hover:bg-blue-200 text-blue-700 px-4 py-2 rounded-full font-bold flex items-center gap-2 transition active:scale-95 shadow-sm"
        >
          🔊 <span>Задание</span>
        </button>
        <div className="w-20"></div>
      </div>

      <div className="w-full max-w-3xl h-3 bg-gray-200 rounded-full mb-10 overflow-hidden">
        <div
          className="h-full bg-blue-500 transition-all duration-500"
          style={{ width: `${(step / totalSteps) * 100}%` }}
        ></div>
      </div>

      <div className="flex-1 w-full max-w-3xl flex flex-col items-center justify-center">
      {step === 1 && <StepSound speak={speak} />}
        {step === 2 && <StepLetter speak={speak} />}
        {step === 3 && <StepArticulation speak={speak} />}
        {step === 4 && <StepFindLetter />}
        {step === 5 && <StepWrite speak={speak} />}
        {step === 6 && <StepFingerGym />}
        {step === 7 && <StepRead speak={speak} />}
        {step === 8 && <StepDifferences />}
        {step === 9 && <StepReadSigns speak={speak} />}
        {step === 10 && <StepSortWords />}
        {step === 11 && <StepReadRedMix speak={speak} />}
        {step === 12 && <StepMaze />}
        {step === 13 && <StepReadRedMix speak={speak} />}
        {step === 14 && <StepFindU />}

            </div>

      <div className="w-full max-w-3xl flex justify-between mt-10">
        <button
          onClick={prevStep}
          disabled={step === 1}
          className="px-8 py-3 rounded-full bg-gray-300 text-gray-700 font-bold disabled:opacity-30 active:scale-95 transition"
        >
          ← Назад
        </button>
        <button
          onClick={nextStep}
          disabled={step === totalSteps}
          className="px-10 py-3 rounded-full bg-blue-500 text-white font-bold text-lg shadow-md disabled:opacity-30 active:scale-95 transition"
        >
          Дальше →
        </button>
      </div>
    </main>
  );
}

/* ================= ШАГ 1: Звук У ================= */
function StepSound({ speak }) {
  const words = [
    { word: 'УТКА', emoji: '🦆', audio: 'utka' },
    { word: 'УДОЧКА', emoji: '🎣', audio: 'avtobus' },
    { word: 'УХО', emoji: '👂', audio: 'ananas' },
    { word: 'УЛИТКА', emoji: '🐌', audio: 'apelsin' },
   
  ];

  return (
    <div className="w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        Какой звук слышим в начале слов?
      </h2>
      
      {/* Делим экран на 2 колонки */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-12">
        
        {/* ЛЕВАЯ КОЛОНКА: Буквы У */}
        <div 
          onClick={() => speak('у')}
          className="flex flex-col items-center cursor-pointer active:scale-95 transition hover:scale-105 bg-white p-6 rounded-3xl shadow-md border-4 border-red-100"
        >
          <div className="text-9xl font-bold text-red-600 leading-none mb-2">У</div>
          <div className="text-7xl font-bold text-red-600 leading-none">у</div>
          <p className="text-gray-500 mt-4 font-semibold">Нажми, чтобы услышать</p>
        </div>

        {/* ПРАВАЯ КОЛОНКА: Сетка картинок и кнопка */}
        <div className="flex flex-col items-center">
          <p className="text-xl text-gray-600 mb-4">Послушай и повтори:</p>
          
          <div className="grid grid-cols-3 gap-4 mb-8">
            {words.map((item) => (
              <button
                key={item.word}
                onClick={() => speak(item.audio)}
                className="bg-white p-3 w-32 rounded-3xl shadow-sm border-2 border-transparent hover:border-blue-300 active:scale-95 transition flex flex-col items-center"
              >
                <div className="text-5xl mb-1">{item.emoji}</div>
                <div className="text-sm font-bold text-gray-700">{item.word}</div>
              </button>
            ))}
          </div>
          
          <button
            onClick={() => speak('у')}
            className="bg-yellow-300 hover:bg-yellow-400 p-4 px-8 rounded-full shadow-md active:scale-95 transition"
          >
            <p className="text-2xl font-bold text-yellow-900">🔊 Звук У!</p>
          </button>
        </div>

      </div>
    </div>
  );
}

/* ================= ШАГ 2: Буква А ================= */
function StepLetter({ speak }) {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Букву У мы читаем [У]
      </h2>
      
      <div className="flex justify-center items-center gap-12 mb-8">
        <div
          onClick={() => speak('у')}
          className="cursor-pointer bg-red-50 w-48 h-48 rounded-3xl flex items-center justify-center shadow-lg active:scale-95 transition hover:bg-red-100 border-4 border-red-200"
        >
          <span className="text-9xl font-bold text-red-600">У</span>
        </div>
        <div
          onClick={() => speak('у')}
          className="cursor-pointer bg-red-50 w-32 h-32 rounded-3xl flex items-center justify-center shadow-lg active:scale-95 transition hover:bg-red-100 border-4 border-red-200"
        >
          <span className="text-7xl font-bold text-red-600">у</span>
        </div>
      </div>
      
      <div className="flex justify-center gap-20 text-gray-600 text-xl font-semibold">
        <span>Большая</span>
        <span>Маленькая</span>
      </div>
    </div>
  );
}

/* ================= ШАГ 3: Артикуляция ================= */
function StepArticulation({ speak }) {
  return (
    <div className="text-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Повторяем за мной
      </h2>
      
      {/* Две колонки: слева картинка рта, справа котик */}
      <div className="flex flex-col md:flex-row justify-center gap-8 mb-8">
        
        {/* ЛЕВАЯ КОЛОНКА */}
        <div className="bg-white p-6 rounded-3xl shadow-md w-full max-w-sm flex flex-col items-center">
          <img 
            src="/mouth.jfif" 
            alt="Открытый рот" 
            className="w-48 h-48 object-cover rounded-2xl mb-6 shadow-sm border-2 border-gray-100"
          />
          
          <div className="text-5xl font-bold text-blue-600 mb-6">А А А!</div>
          
          <div className="space-y-3 text-lg text-gray-700 w-full">
            <button
              onClick={() => speak('anyagladilakota')}
              className="w-full bg-yellow-50 hover:bg-yellow-100 border-2 border-yellow-200 p-3 rounded-2xl transition active:scale-95 flex items-center justify-between text-left"
            >
              <span>Аня гладила кота 🐱</span>
              <span className="text-xl">🔊</span>
            </button>
            
            <button
              onClick={() => speak('kotikprositmoloka')}
              className="w-full bg-yellow-50 hover:bg-yellow-100 border-2 border-yellow-200 p-3 rounded-2xl transition active:scale-95 flex items-center justify-between text-left"
            >
              <span>Котик просит молока 🥛</span>
              <span className="text-xl">🔊</span>
            </button>
          </div>
        </div>

        {/* ПРАВАЯ КОЛОНКА (Котик и чистоговорки) */}
        <div className="bg-white p-6 rounded-3xl shadow-md w-full max-w-sm flex flex-col items-center">
          <img 
            src="/cat2.jpg" 
            alt="Котик" 
            className="w-48 h-48 object-cover rounded-2xl mb-6 shadow-sm border-2 border-gray-100"
          />
          
          <div className="text-5xl font-bold text-blue-600 mb-6">У У У!</div>
          
          <div className="space-y-3 text-lg text-gray-700 w-full">
            <button
              onClick={() => speak('utka_plavaet')}
              className="w-full bg-blue-50 hover:bg-blue-100 border-2 border-blue-200 p-3 rounded-2xl transition active:scale-95 flex items-center justify-between text-left"
            >
              <span>Утка плавает в пруду 🦆</span>
              <span className="text-xl">🔊</span>
            </button>
            
            <button
              onClick={() => speak('duyu_v_trubu')}
              className="w-full bg-blue-50 hover:bg-blue-100 border-2 border-blue-200 p-3 rounded-2xl transition active:scale-95 flex items-center justify-between text-left"
            >
              <span>Дую, дую я в трубу 🎺</span>
              <span className="text-xl">🔊</span>
            </button>
          </div>
        </div>
      </div>

      {/* ================= НОВЫЙ БЛОК: Упражнения для язычка ================= */}
      <div className="bg-white p-6 rounded-3xl shadow-md max-w-3xl mx-auto mb-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          Артикуляционная гимнастика для язычка
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Упражнение 1: Носик и подбородок */}
          <div className="bg-gray-50 p-4 rounded-2xl flex flex-col items-center text-center">
            <div className="flex gap-2 mb-4">
              <img src="/nosik.jpeg" alt="Носик" className="w-24 h-24 object-cover rounded-xl shadow-sm" />
              <img src="/podborodok.jpg" alt="Подбородок" className="w-24 h-24 object-cover rounded-xl shadow-sm" />
            </div>
            <p className="text-lg font-bold text-gray-800 mb-2">1. Носик и подбородок</p>
            <p className="text-gray-600 text-sm">
              Достань кончиком язычка до носика и подбородка.
            </p>
          </div>

          {/* Упражнение 2: Часики */}
          <div className="bg-gray-50 p-4 rounded-2xl flex flex-col items-center text-center">
            <div className="flex gap-2 mb-4">
              <img src="/chasiki1.jpeg" alt="Часики влево" className="w-24 h-24 object-cover rounded-xl shadow-sm" />
              <img src="/chasiki2.jpeg" alt="Часики вправо" className="w-24 h-24 object-cover rounded-xl shadow-sm" />
            </div>
            <p className="text-lg font-bold text-gray-800 mb-2">2. Часики</p>
            <p className="text-gray-600 text-sm">
              Улыбнись и достань кончиком язычка до уголков губ, вправо и влево.
            </p>
          </div>

        </div>
      </div>
      {/* ================= КОНЕЦ НОВОГО БЛОКА ================= */}
      
      <button
        onClick={() => speak('u')}
        className="bg-blue-500 text-white text-2xl px-8 py-4 rounded-full shadow-md active:scale-95 transition"
      >
        🔊 Прослушать «У»
      </button>
    </div>
  );
}

/* ================= ШАГ 4: Найди букву У ================= */
function StepFindLetter() {
  const [found, setFound] = useState([]);
  const letters = [
    'А', 'О', 'У', 'а', 'И', 'Ы', 'А', 'Э', 'О', 'У',
    'У', 'У', 'а', 'Ы', 'А', 'Э', 'у', 'У', 'а', 'И'
  ];

  const handleClick = (index) => {
    if ((letters[index] === 'У'|| letters[index] === 'у') && !found.includes(index)) {
      setFound([...found, index]);
    }
  };

  const correctCount = letters.filter(l => l === 'У'||l === 'у' ).length;

  return (
    <div className="text-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">
        Найди все буквы У, у
      </h2>
      <p className="text-xl text-gray-600 mb-6">
        Найдено: {found.length} из {correctCount}
      </p>
      
      <div className="grid grid-cols-5 gap-3 max-w-lg mx-auto">
        {letters.map((letter, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            className={`h-16 rounded-2xl text-2xl font-bold transition ${
              found.includes(index)
                ? 'bg-green-400 text-white'
                : 'bg-white text-gray-700 shadow-md hover:bg-gray-50'
            }`}
          >
            {letter}
          </button>
        ))}
      </div>
      
      {found.length === correctCount && (
        <div className="mt-8 text-2xl font-bold text-green-600">
          🎉 Молодец! Все буквы найдены!
        </div>
      )}
    </div>
  );
}

/* ================= ШАГ 5: Прописываем ================= */
function StepWrite() {
  return (
    <div className="text-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Пропиши букву
      </h2>
      <p className="text-lg text-gray-600 mb-8">
        Нарисуй пальчиком на экране или в тетради
      </p>

      <div className="flex flex-col gap-6 items-center">
        <div className="bg-white rounded-3xl shadow-lg p-6 w-full max-w-md">
          <div className="border-b-2 border-dashed border-gray-300 pb-2 mb-2">
            <span className="text-7xl text-gray-300 font-bold">У У У У У</span>
          </div>
        </div>
        
        <div className="bg-white rounded-3xl shadow-lg p-6 w-full max-w-md">
          <div className="border-b-2 border-dashed border-gray-300 pb-2 mb-2">
            <span className="text-6xl text-gray-300">у у у у у</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==/* ================= ШАГ 6: Пальчиковая гимнастика ================= */
function StepFingerGym() {
  return (
    <div className="text-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Пальчиковая гимнастика.
      </h2>
      
      <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
        
        {/* Упражнение 1 */}
        <div className="bg-white p-6 rounded-3xl shadow-md max-w-sm w-full flex flex-col items-center">
          <div className="text-2xl font-bold text-blue-600 mb-4">
            1. Постукиваем пальчиками, будто играем на пианино
          </div>
          <img 
            src="/pianino.gif" 
            alt="пианино" 
            className="w-full rounded-2xl border-2 border-gray-100 object-cover" 
          />
        </div>

        {/* Упражнение 2 */}
        <div className="bg-white p-6 rounded-3xl shadow-md max-w-sm w-full flex flex-col items-center">
          <div className="text-2xl font-bold text-blue-600 mb-4">
            2. Посади лягушку на листик, повтори упражнение и с другой рукой.
          </div>
          <img 
            src="/lyagushka.gif" 
            alt="Моем руки" 
            className="w-full rounded-2xl border-2 border-gray-100 object-cover" 
          />
        </div>

      </div>
    </div>
  );
}

/* ================= ШАГ 7: Чтение ================= */
function StepRead({ speak }) {
  // Сетка для чтения букв (чередуем большие и маленькие)
  const gridLetters = [
    'У', 'у', 'У', 'у', 'У',
    'У', 'У', 'у', 'у', 'у',
    'у', 'у', 'У', 'у', 'У'
  ];

  return (
    <div className="text-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Читаем, показывая пальчиком
      </h2>
      
      <div className="bg-white p-8 rounded-3xl shadow-md max-w-2xl mx-auto mb-8">
        <p className="text-lg text-gray-500 mb-6">Нажимай на буквы и слушай:</p>
        
        {/* Сетка букв */}
        <div className="grid grid-cols-5 gap-4 justify-items-center">
          {gridLetters.map((letter, index) => (
            <button
              key={index}
              // Вызываем звук 'u' (ваш файл u.mp4)
              onClick={() => speak('u')}
              // Классы для красных букв
              className="w-16 h-16 flex items-center justify-center text-4xl font-bold rounded-2xl shadow-sm transition active:scale-90 text-red-600 border-2 border-red-100 hover:bg-red-50"
            >
              {letter}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= ШАГ 8: Найди изменения (Память) ================= */
function StepDifferences() {
  // Состояние: 0 - первая пара (1 и 2), 1 - вторая пара (3 и 4)
  const [pair, setPair] = useState(0); 
  // Состояние: true - показываем "оригинал", false - показываем "измененную"
  const [showOriginal, setShowOriginal] = useState(true); 

  const images = [
    { original: '/1.jpg', changed: '/2.jpg' },
    { original: '/3.jpg', changed: '/4.jpg' }
  ];

  const handleNextPair = () => {
    if (pair < images.length - 1) {
      setPair(pair + 1);
      setShowOriginal(true);
    }
  };

  return (
    <div className="text-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        {showOriginal ? 'Рассмотри и запомни' : 'Что изменилось?'}
      </h2>
      
      <div className="bg-white p-6 rounded-3xl shadow-md inline-block max-w-2xl w-full">
        
        {/* Показываем картинку: либо оригинал, либо измененную */}
        <img 
          src={showOriginal ? images[pair].original : images[pair].changed} 
          alt={showOriginal ? "Запомни картинку" : "Найди отличия"} 
          className="w-full h-auto rounded-2xl object-cover mb-6"
        />

        {/* Кнопки управления */}
        {showOriginal ? (
          <button
            onClick={() => setShowOriginal(false)}
            className="bg-blue-500 hover:bg-blue-600 text-white text-2xl px-10 py-4 rounded-full shadow-md active:scale-95 transition"
          >
            Я запомнил!
          </button>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <p className="text-xl text-gray-600 font-semibold mb-2">
              Сравни с тем, что было. Что изменилось?
            </p>
            <button
              onClick={handleNextPair}
              disabled={pair === images.length - 1}
              className="bg-green-500 hover:bg-green-600 text-white text-xl px-8 py-3 rounded-full shadow-md active:scale-95 transition disabled:opacity-50"
            >
              {pair < images.length - 1 ? 'Следующая пара →' : 'Молодец! Все пары пройдены'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= ШАГ 9: Плавное чтение и сетка ================= */
function StepReadSigns({ speak }) {
  // Данные для первого упражнения (плавное чтение)
  const phrases = [
    { text: 'У-у.', audio: 'u_u', color: 'bg-blue-50 text-blue-700 border-blue-200' },
    { text: 'У-у-у.', audio: 'u_u_u', color: 'bg-blue-50 text-blue-700 border-blue-200' },
    { text: 'А-а.', audio: 'a_a', color: 'bg-orange-50 text-orange-700 border-orange-200' },
    { text: 'А-а-а.', audio: 'a_a_a', color: 'bg-orange-50 text-orange-700 border-orange-200' },
    { text: 'А-а?', audio: 'a_a_vopros', color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
    { text: 'У-у-у!', audio: 'u_u_u_vosklik', color: 'bg-green-50 text-green-700 border-green-200' },
  ];

  // Данные для второго упражнения (сетка вперемешку)
  const gridLetters = [
    'А', 'у', 'У', 'а', 'А',
    'у', 'А', 'а', 'У', 'у',
    'а', 'У', 'А', 'у', 'А',
    'У', 'а', 'у', 'А', 'У'
  ];

  return (
    <div className="text-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Читаем плавно и внимательно
      </h2>
      
      {/* ================= УПРАЖНЕНИЕ 1: Плавное чтение ================= */}
      <div className="bg-white p-6 rounded-3xl shadow-md max-w-2xl mx-auto mb-8">
        <h3 className="text-xl font-bold text-gray-700 mb-4 text-left">
          1. Прочитай плавно, показывая пальчиком:
        </h3>
        
        <div className="flex flex-wrap justify-center gap-4">
          {phrases.map((item) => (
            <button
              key={item.text}
              onClick={() => speak(item.audio)}
              className={`px-6 py-3 text-3xl font-bold rounded-2xl border-2 shadow-sm transition active:scale-90 ${item.color}`}
            >
              {item.text}
            </button>
          ))}
        </div>
      </div>

      {/* ================= УПРАЖНЕНИЕ 2: Сетка вперемешку ================= */}
      <div className="bg-white p-8 rounded-3xl shadow-md max-w-2xl mx-auto">
        <h3 className="text-xl font-bold text-gray-700 mb-4 text-left">
          2. Прочти в строчку и в столбик (нажимай на буквы):
        </h3>
        
        {/* Сетка 5 на 4 (20 букв) */}
        <div className="grid grid-cols-5 gap-3 justify-items-center">
          {gridLetters.map((letter, index) => (
            <button
              key={index}
              // Передаем 'a' для маленькой, и 'u' для большой (замените, если аудио называются иначе)
              onClick={() => speak(letter === 'А' || letter === 'а' ? 'a' : 'u')}
              className="w-14 h-14 flex items-center justify-center text-3xl font-bold rounded-xl shadow-sm border-2 border-gray-100 text-black hover:bg-gray-50 transition active:scale-90"
            >
              {letter}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= ШАГ 10: Сортировка слов ================= */
function StepSortWords() {
  const [selectedWord, setSelectedWord] = useState(null);
  const [solved, setSolved] = useState([]);
  const [wrongBox, setWrongBox] = useState(null);

  const words = [
    { id: 'aist', img: '/aist.jpg', letter: 'А' },
    { id: 'avtobus', img: '/avtobus.jpg', letter: 'А' },
    { id: 'ananas', img: '/ananas.jpg', letter: 'А' },
    { id: 'udochka', img: '/udochka.jpg', letter: 'У' },
    { id: 'utka', img: '/utka.jpg', letter: 'У' },
    { id: 'ulitka', img: '/ulitka.jpg', letter: 'У' },
  ];

  const handleBoxClick = (boxLetter) => {
    if (!selectedWord) return; // Если картинка не выбрана, ничего не делаем

    if (selectedWord.letter === boxLetter) {
      // Правильно!
      setSolved([...solved, selectedWord.id]);
      setSelectedWord(null);
    } else {
      // Ошибка — показываем красную рамку на секунду
      setWrongBox(boxLetter);
      setTimeout(() => setWrongBox(null), 500);
    }
  };

  return (
    <div className="text-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Сложи картинки в правильные коробки
      </h2>
      
      {/* Две коробки */}
      <div className="flex justify-center gap-8 mb-10">
        <div 
          onClick={() => handleBoxClick('А')}
          className={`w-32 h-32 rounded-2xl border-4 flex items-center justify-center text-6xl font-bold cursor-pointer transition ${
            wrongBox === 'А' ? 'bg-red-200 border-red-500 shake' : 'bg-blue-100 border-blue-400 hover:bg-blue-200'
          }`}
        >
          А
        </div>
        <div 
          onClick={() => handleBoxClick('У')}
          className={`w-32 h-32 rounded-2xl border-4 flex items-center justify-center text-6xl font-bold cursor-pointer transition ${
            wrongBox === 'У' ? 'bg-red-200 border-red-500 shake' : 'bg-green-100 border-green-400 hover:bg-green-200'
          }`}
        >
          У
        </div>
      </div>

      {/* Картинки */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
        {words.map((item) => {
          // Если картинка уже в коробке, не показываем её
          if (solved.includes(item.id)) return null; 
          
          return (
            <div 
              key={item.id}
              onClick={() => setSelectedWord(item)}
              className={`bg-white p-3 rounded-2xl shadow-md cursor-pointer transition ${
                selectedWord?.id === item.id ? 'ring-4 ring-yellow-400 scale-105' : 'hover:scale-105'
              }`}
            >
              <img src={item.img} alt="word" className="w-full h-32 object-cover rounded-xl mb-2" />
            </div>
          );
        })}
      </div>

      {solved.length === words.length && (
        <div className="mt-8 text-2xl font-bold text-green-600">
          🎉 Отлично! Все слова в своих коробках!
        </div>
      )}
    </div>
  );
}

/* ================= ШАГ 11: Чтение (красные буквы А, У) ================= */
function StepReadRedMix({ speak }) {
  // Сетка 4 на 4 (16 букв), буквы А и У вперемешку
  const gridLetters = [
    'А', 'У', 'а', 'у',
    'у', 'а', 'У', 'А',
    'А', 'у', 'У', 'а',
    'У', 'А', 'у', 'а'
  ];

  return (
    <div className="text-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Читаем буквы в строчку и столбиком
      </h2>
      
      <div className="bg-white p-8 rounded-3xl shadow-md max-w-md mx-auto">
        <p className="text-lg text-gray-500 mb-6">Нажимай и читай:</p>
        
        {/* Сетка 4 на 4 */}
        <div className="grid grid-cols-4 gap-4 justify-items-center">
          {gridLetters.map((letter, index) => (
            <button
              key={index}
              // Выбираем звук в зависимости от буквы: 'a' или 'u'
              onClick={() => speak(letter === 'А' || letter === 'а' ? 'a' : 'u')}
              className="w-16 h-16 flex items-center justify-center text-4xl font-bold rounded-xl shadow-sm border-2 border-gray-100 text-red-600 hover:bg-red-50 transition active:scale-90"
            >
              {letter}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= ШАГ 12: Лабиринт ================= */
function StepMaze() {
  return (
    <div className="text-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Помоги маме-утке добраться до своего малыша
      </h2>
      <p className="text-lg text-gray-600 mb-6">
        Веди пальчиком по дорожке от утки к утёнку.
      </p>
      
      <div className="bg-white p-6 rounded-3xl shadow-md inline-block max-w-2xl w-full">
        <img 
          src="/labirint.jpeg" 
          alt="Лабиринт с уткой" 
          className="w-full h-auto rounded-2xl object-contain"
        />
      </div>
    </div>
  );
}

/* ================= ШАГ 14: Найди буквы У ================= */
function StepFindU() {
  // Здесь мы храним индексы найденных букв
  const [found, setFound] = useState([]);

  // Координаты кнопок (в процентах от размера картинки)
  // ВАМ НУЖНО БУДЕТ ИХ НАСТРОИТЬ ПОД ВАШУ КАРТИНКУ (см. инструкцию ниже)
  const hotspots = [
    { id: 1, top: '20%', left: '20%' },
    { id: 2, top: '10%', left: '30%' },
    { id: 3, top: '82%', left: '19%' },
    { id: 4, top: '43%', left: '22%' },
    { id: 5, top: '12%', left: '85%' },
    { id: 6, top: '47%', left: '60%' },
    { id: 7, top: '71%', left: '51%' },
    { id: 8, top: '82%', left: '37%' },
    { id: 9, top: '61%', left: '88%' },
    { id: 10, top: '77%', left: '75%' },
  ];

  const handleFind = (id) => {
    if (!found.includes(id)) {
      setFound([...found, id]);
    }
  };

  return (
    <div className="text-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Найди все буквы У
      </h2>
      <p className="text-xl text-gray-600 mb-6">
        Найдено: {found.length} из {hotspots.length}
      </p>
      
      {/* Контейнер для картинки */}
      <div className="relative inline-block max-w-2xl w-full">
        <img 
          src="/naidiu.jpeg" 
          alt="Найди букву У" 
          className="w-full h-auto rounded-2xl shadow-md"
        />

        {/* Невидимые кнопки поверх картинки */}
        {hotspots.map((spot) => (
          <button
            key={spot.id}
            onClick={() => handleFind(spot.id)}
            style={{ top: spot.top, left: spot.left }}
            className="absolute w-12 h-12 -ml-6 -mt-6 rounded-full flex items-center justify-center transition-all duration-300 z-10 hover:bg-yellow-200/50"
          >
            {/* Если буква найдена, показываем сердечко */}
            {found.includes(spot.id) && (
              <span className="text-4xl animate-bounce">❤️</span>
            )}
          </button>
        ))}
      </div>

      {found.length === hotspots.length && (
        <div className="mt-8 text-2xl font-bold text-green-600">
          🎉 Ура! Все буквы У найдены!
        </div>
      )}
    </div>
  );
}