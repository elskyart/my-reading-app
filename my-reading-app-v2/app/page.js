import Link from 'next/link';

export default function Home() {
  const lessons = [
    { id: 1, title: 'Буква А', description: 'Звук, буквы, чтение и логика' },
    { id: 2, title: 'Буква У', description: 'Учимся читать и играть' },
  ];

  return (
    <main className="min-h-screen bg-yellow-50 p-8 flex flex-col items-center">
      <h1 className="text-5xl font-bold text-blue-600 mb-4 text-center mt-10">
        Учимся читать 🐣
      </h1>
      <p className="text-xl text-gray-600 mb-12 text-center">
        Выбери урок, чтобы начать заниматься
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl w-full">
        {lessons.map((lesson) => (
          <Link 
            key={lesson.id}           
            href={lesson.id === 1 ? "/lesson" : "/lesson2"}
            className="bg-white p-6 rounded-3xl shadow-md hover:shadow-lg transition active:scale-95 border-4 border-transparent hover:border-blue-200 flex flex-col items-center"
          >
            <div className="text-4xl font-bold text-blue-500 mb-2">Урок {lesson.id}</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{lesson.title}</h2>
            <p className="text-gray-500 text-center">{lesson.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}