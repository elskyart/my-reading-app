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
        {step === 10 && <StepRead speak={speak} />}
        {step === 11 && <StepReadBlack speak={speak} />}
        {step === 12 && <StepMemory />}
        {step === 13 && <StepReadRed speak={speak} />}
        {step === 14 && <StepHiddenLetter />}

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

/* ================= ШАГ 1: Звук А ================= */
function StepSound({ speak }) {
  const words = [
    { word: 'АРБУЗ', emoji: '🍉', audio: 'arbuz' },
    { word: 'АВТОБУС', emoji: '🚌', audio: 'avtobus' },
    { word: 'АКУЛА', emoji: '🦈', audio: 'akula' },
    { word: 'АНАНАС', emoji: '🍍', audio: 'ananas' },
    { word: 'АПЕЛЬСИН', emoji: '🍊', audio: 'apelsin' },
    { word: 'АНТЕННА', emoji: '📡', audio: 'antenna' },
  ];

  return (
    <div className="w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        Какой звук слышим в начале слов?
      </h2>
      
      {/* Делим экран на 2 колонки */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-12">
        
        {/* ЛЕВАЯ КОЛОНКА: Буквы А */}
        <div 
          onClick={() => speak('a')}
          className="flex flex-col items-center cursor-pointer active:scale-95 transition hover:scale-105 bg-white p-6 rounded-3xl shadow-md border-4 border-red-100"
        >
          <div className="text-9xl font-bold text-red-600 leading-none mb-2">А</div>
          <div className="text-7xl font-bold text-red-600 leading-none">а</div>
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
            onClick={() => speak('a')}
            className="bg-yellow-300 hover:bg-yellow-400 p-4 px-8 rounded-full shadow-md active:scale-95 transition"
          >
            <p className="text-2xl font-bold text-yellow-900">🔊 Звук А!</p>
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
        Букву А мы читаем [А]
      </h2>
      
      <div className="flex justify-center items-center gap-12 mb-8">
        <div
          onClick={() => speak('a')}
          className="cursor-pointer bg-red-50 w-48 h-48 rounded-3xl flex items-center justify-center shadow-lg active:scale-95 transition hover:bg-red-100 border-4 border-red-200"
        >
          <span className="text-9xl font-bold text-red-600">А</span>
        </div>
        <div
          onClick={() => speak('a')}
          className="cursor-pointer bg-red-50 w-32 h-32 rounded-3xl flex items-center justify-center shadow-lg active:scale-95 transition hover:bg-red-100 border-4 border-red-200"
        >
          <span className="text-7xl font-bold text-red-600">а</span>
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
    <div className="text-center">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Открываем широко рот и поторяем за мной
      </h2>
      
      <div className="bg-white p-8 rounded-3xl shadow-md max-w-lg mx-auto mb-8 flex flex-col items-center">
        
        {/* Картинка рта */}
        <img 
          src="/mouth.jfif" 
          alt="Открытый рот" 
          className="w-48 h-48 object-cover rounded-2xl mb-6 shadow-sm border-2 border-gray-100"
        />
        
        <div className="text-5xl font-bold text-blue-600 mb-8">А А А!</div>
        
        <div className="space-y-4 text-xl text-gray-700 w-full">
          {/* Фраза 1 */}
          <button
            onClick={() => speak('anyagladilakota')}
            className="w-full bg-yellow-50 hover:bg-yellow-100 border-2 border-yellow-200 p-4 rounded-2xl transition active:scale-95 flex items-center justify-between"
          >
            <span>Аня гладила кота 🐱</span>
            <span className="text-2xl">🔊</span>
          </button>
          
          {/* Фраза 2 */}
          <button
            onClick={() => speak('kotikprositmoloka')}
            className="w-full bg-yellow-50 hover:bg-yellow-100 border-2 border-yellow-200 p-4 rounded-2xl transition active:scale-95 flex items-center justify-between"
          >
            <span>Котик просит молока 🥛</span>
            <span className="text-2xl">🔊</span>
          </button>
        </div>
      </div>
      
      {/* Большая кнопка прослушать звук А */}
      <button
        onClick={() => speak('a')}
        className="bg-blue-500 text-white text-2xl px-8 py-4 rounded-full shadow-md active:scale-95 transition"
      >
        🔊 Прослушать «А»
      </button>
    </div>
  );
}

/* ================= ШАГ 4: Найди букву А ================= */
function StepFindLetter() {
  const [found, setFound] = useState([]);
  const letters = [
    'А', 'О', 'У', 'а', 'И', 'Ы', 'А', 'Э', 'О', 'А',
    'У', 'А', 'а', 'Ы', 'А', 'Э', 'О', 'У', 'а', 'И'
  ];

  const handleClick = (index) => {
    if ((letters[index] === 'А'|| letters[index] === 'а') && !found.includes(index)) {
      setFound([...found, index]);
    }
  };

  const correctCount = letters.filter(l => l === 'А'||l === 'а' ).length;

  return (
    <div className="text-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">
        Найди все буквы А, а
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
            <span className="text-7xl text-gray-300 font-bold">А А А А А</span>
          </div>
        </div>
        
        <div className="bg-white rounded-3xl shadow-lg p-6 w-full max-w-md">
          <div className="border-b-2 border-dashed border-gray-300 pb-2 mb-2">
            <span className="text-6xl text-gray-300">а а а а а</span>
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
        Пальчиковая гимнастика. Повторяем за котиком
      </h2>
      
      <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
        
        {/* Упражнение 1 */}
        <div className="bg-white p-6 rounded-3xl shadow-md max-w-sm w-full flex flex-col items-center">
          <div className="text-2xl font-bold text-blue-600 mb-4">
            1. Сжимаем кулачки
          </div>
          <img 
            src="/gim1.gif" 
            alt="Сжимаем кулачки" 
            className="w-full rounded-2xl border-2 border-gray-100 object-cover" 
          />
        </div>

        {/* Упражнение 2 */}
        <div className="bg-white p-6 rounded-3xl shadow-md max-w-sm w-full flex flex-col items-center">
          <div className="text-2xl font-bold text-blue-600 mb-4">
            2. Моем руки
          </div>
          <img 
            src="/gim2.gif" 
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
  // Сетка для чтения букв
  const gridLetters = [
    'А', 'а', 'А', 'а', 'А',
    'а', 'А', 'а', 'А', 'а',
    'А', 'а', 'А', 'а', 'А'
  ];

  return (
    <div className="text-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Читаем, показывая пальчиком
      </h2>
      
      <div className="bg-white p-8 rounded-3xl shadow-md max-w-2xl mx-auto mb-8">
        <p className="text-lg text-gray-500 mb-6">Нажимай на буквы и слушай:</p>
        <div className="grid grid-cols-5 gap-4 justify-items-center">
          {gridLetters.map((letter, index) => (
            <button
              key={index}
              onClick={() => speak('a')}
              className={`w-16 h-16 flex items-center justify-center text-4xl font-bold rounded-2xl shadow-sm transition active:scale-90 ${
                letter === 'А' 
                  ? 'bg-blue-50 text-blue-600 hover:bg-blue-100' 
                  : 'bg-pink-50 text-pink-600 hover:bg-pink-100'
              }`}
            >
              {letter}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}


/* ================= ШАГ 8: Найди отличия ================= */
function StepDifferences() {
  return (
    <div className="text-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Найди отличия
      </h2>
      <p className="text-lg text-gray-600 mb-6">
        Внимательно посмотри на две картинки. Чем они отличаются?
      </p>
      
      {/* Контейнер для картинок: на телефоне они будут друг под другом, на компьютере — рядом */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-8">
        
        {/* Картинка 1 */}
        <div className="bg-white p-4 rounded-3xl shadow-md border-4 border-gray-100 max-w-sm w-full">
          <img 
            src="/diff1.jfif" 
            alt="Картинка 1" 
            className="w-full h-auto rounded-2xl object-cover"
          />
        </div>

        {/* Картинка 2 */}
        <div className="bg-white p-4 rounded-3xl shadow-md border-4 border-gray-100 max-w-sm w-full">
          <img 
            src="/diff2.jfif" 
            alt="Картинка 2" 
            className="w-full h-auto rounded-2xl object-cover"
          />
        </div>

      </div>
    </div>
  );
}

/* ================= ШАГ 9: Чтение со знаками ================= */
function StepReadSigns({ speak }) {
  const sentences = [
    { text: 'А.', audio: 'a_tochka', color: 'bg-blue-100 text-blue-700 border-blue-300', hint: 'Точка — читаем спокойно.' },
    { text: 'А?', audio: 'a_vopros', color: 'bg-orange-100 text-orange-700 border-orange-300', hint: 'Вопрос — спрашиваем.' },
    { text: 'А!', audio: 'a_vosklik', color: 'bg-green-100 text-green-700 border-green-300', hint: 'Восклицание — радуемся!' },
  ];

  return (
    <div className="text-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Читаем с разными знаками
      </h2>
      
      <div className="bg-white p-8 rounded-3xl shadow-md max-w-2xl mx-auto">
        <p className="text-lg text-gray-500 mb-6">Прочитай с нужной интонацией:</p>
        
        <div className="flex flex-col md:flex-row justify-center gap-6">
          {sentences.map((item) => (
            <div key={item.text} className="flex flex-col items-center">
              <button
                onClick={() => speak(item.audio)}
                className={`w-24 h-24 flex items-center justify-center text-6xl font-bold rounded-3xl border-4 shadow-sm transition active:scale-90 mb-3 ${item.color}`}
              >
                {item.text}
              </button>
              <span className="text-sm font-semibold text-gray-600 w-32 text-center">
                {item.hint}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= ШАГ 11: Чтение (чёрные буквы и знаки) ================= */
function StepReadBlack({ speak }) {
  // Список для чтения: просто буквы и буквы со знаками
  const items = ['А', 'а', 'А.', 'а?', 'А!'];

  return (
    <div className="text-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Читаем как в книге
      </h2>
      
      <div className="bg-white p-8 rounded-3xl shadow-md max-w-2xl mx-auto">
        <p className="text-lg text-gray-500 mb-6">Нажимай на буквы и слушай. Прочитай:</p>
        
        {/* Сетка с черными буквами */}
        <div className="flex flex-wrap justify-center gap-6">
          {items.map((item, index) => (
            <button
              key={index}
              // Передаем в функцию speak либо 'a', либо название аудиофайла
              onClick={() => speak(item.includes('.') ? 'a_tochka' : item.includes('?') ? 'a_vopros' : item.includes('!') ? 'a_vosklik' : 'a')}
              className="w-24 h-24 flex items-center justify-center text-5xl font-bold rounded-2xl shadow-sm border-2 border-gray-100 text-black hover:bg-gray-50 transition active:scale-90"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= ШАГ 12: Зрительная память ================= */
function StepMemory() {
  const [show, setShow] = useState(true);

  return (
    <div className="text-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Запомни предметы
      </h2>
      
      {show ? (
        <div className="flex flex-col items-center">
          <p className="text-xl text-gray-600 mb-6">
            Внимательно посмотри, какие предметы стоят в шкафу
          </p>
          {/* Ваша картинка */}
          <div className="bg-white p-4 rounded-3xl shadow-md mb-8 max-w-lg">
            <img 
              src="/memory.jfif" 
              alt="Шкаф с предметами" 
              className="w-full h-auto rounded-2xl"
            />
          </div>
          <button
            onClick={() => setShow(false)}
            className="bg-blue-500 hover:bg-blue-600 text-white text-2xl px-10 py-4 rounded-full shadow-md active:scale-95 transition"
          >
            Я всё запомнил!
          </button>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-3xl shadow-md inline-block max-w-lg">
          <p className="text-xl text-gray-600 mb-6">
            Закрой глазки и назови все предметы, которые ты видел.
          </p>
          <div className="text-8xl mb-6">🤔</div>
          <button
            onClick={() => setShow(true)}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 text-lg px-6 py-3 rounded-full active:scale-95 transition"
          >
            Посмотреть снова
          </button>
        </div>
      )}
    </div>
  );
}

/* ================= ШАГ 13: Чтение (красные буквы 4х4) ================= */
function StepReadRed({ speak }) {
  // Сетка 4 на 4 (16 букв), чередуем большие и маленькие
  const gridLetters = [
    'А', 'а', 'А', 'а',
    'а', 'А', 'а', 'А',
    'А', 'а', 'А', 'а',
    'а', 'А', 'а', 'А'
  ];

  return (
    <div className="text-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Читаем красные буквы
      </h2>
      
      <div className="bg-white p-8 rounded-3xl shadow-md max-w-md mx-auto">
        <p className="text-lg text-gray-500 mb-6">Нажимай и читай:</p>
        
        {/* Сетка 4 на 4 */}
        <div className="grid grid-cols-4 gap-4 justify-items-center">
          {gridLetters.map((letter, index) => (
            <button
              key={index}
              onClick={() => speak('a')}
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

/* ================= ШАГ 14: Спрятанная буква ================= */
function StepHiddenLetter() {
  return (
    <div className="text-center w-full">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Найди спрятанную букву А
      </h2>
      <p className="text-lg text-gray-600 mb-6">
        Среди игрушек спрятались 7 букв А. Помоги их найти!
      </p>
      
      <div className="bg-white p-6 rounded-3xl shadow-md inline-block max-w-2xl">
        {/* hidden.jfif */}
        <img 
          src="/hidden.jfif" 
          alt="Найди букву А" 
          className="w-full h-auto rounded-2xl"
        />
      </div>
    </div>
  );
}