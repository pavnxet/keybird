'use client';
import { Header } from '@/components/Header';

export default function Help() {
  return (
    <div className="min-h-screen bg-black text-gray-200 font-sans">
      <Header />

      <main className="max-w-4xl mx-auto px-6 pb-20">
        <h1 className="text-4xl font-bold mb-8 text-white tracking-tight">How to Learn Touch Typing</h1>

        <p className="text-xl text-gray-400 mb-12 leading-relaxed">
          This web application will help you to learn touch typing, which means typing through muscle memory without using your eyesight to find the keys on the keyboard. It can improve your typing speed and accuracy dramatically. The opposite is "hunt-and-peck" typing, a method where you look at the keyboard instead of the screen.
        </p>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm">1</span>
            The Teaching Method
          </h2>
          <p className="text-gray-300 mb-4 leading-relaxed">
            This application uses a unique approach. It employs statistics and smart algorithms to automatically create typing lessons that match your current skill level. It works by repeating the following cycle:
          </p>
          <ol className="list-decimal pl-6 space-y-4 mt-4 text-gray-400">
            <li className="pl-2">The algorithm generates a list of random words based on your typing skills. Your skill level is measured using the typing statistics collected so far.</li>
            <li className="pl-2">You type the given words, trying to make as few mistakes as possible.</li>
            <li className="pl-2">As you type, the algorithm collects your typing statistics, such as the time-to-type metric for each individual key. At the end, these statistics are used to generate the next list of words.</li>
          </ol>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm">2</span>
            The Word Generating Algorithm
          </h2>
          <p className="text-gray-300 mb-6 leading-relaxed">
            This application generates random but readable and pronounceable words, using the phonetic rules of your native language. These words look almost natural, and often are. Typing sensible text is much easier than repeating random letters, and it helps you remember frequent key combinations.
          </p>
          <div className="bg-gray-900 p-6 rounded-xl border-l-4 border-blue-500 my-6">
            <p className="italic text-gray-400">
              "For example, it's almost impossible for the letter 'h' to follow the 'z' in English, and you will never type such a combination in this application. Instead, you will type more common words, such as 'the', 'that', 'with', and so on. Soon you will learn how to type the 'th' combo really fast."
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm">3</span>
            Indicator Color Coding
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="bg-gray-900 p-4 rounded-xl flex items-center gap-4 border border-gray-800">
               <div className="w-12 h-12 rounded bg-gray-800 border border-gray-700 flex-shrink-0"></div>
               <div>
                  <div className="text-white font-bold">Locked / Unknown</div>
                  <div className="text-sm text-gray-500">A non-calibrated key. You haven't practiced this enough yet.</div>
               </div>
             </div>
             <div className="bg-gray-900 p-4 rounded-xl flex items-center gap-4 border border-gray-800">
               <div className="w-12 h-12 rounded bg-yellow-500 border border-yellow-700 text-black flex items-center justify-center font-bold text-xl flex-shrink-0">K</div>
               <div>
                  <div className="text-white font-bold">Learning (Yellow)</div>
                  <div className="text-sm text-gray-500">A calibrated key with low confidence. The algorithm targets these.</div>
               </div>
             </div>
             <div className="bg-gray-900 p-4 rounded-xl flex items-center gap-4 border border-gray-800">
               <div className="w-12 h-12 rounded bg-green-600 border border-green-800 text-white flex items-center justify-center font-bold text-xl flex-shrink-0">K</div>
               <div>
                  <div className="text-white font-bold">Mastered (Green)</div>
                  <div className="text-sm text-gray-500">A calibrated key with high confidence level and speed.</div>
               </div>
             </div>
             <div className="bg-gray-900 p-4 rounded-xl flex items-center gap-4 border border-gray-800">
               <div className="w-12 h-12 rounded bg-red-500 border border-red-700 text-white flex items-center justify-center font-bold text-xl flex-shrink-0">K</div>
               <div>
                  <div className="text-white font-bold">Error (Red)</div>
                  <div className="text-sm text-gray-500">You just made a mistake on this key.</div>
               </div>
             </div>
          </div>
        </section>

        <section className="mb-12">
           <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
             <span className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm">4</span>
             Proper Finger Placement
           </h2>
           <p className="text-gray-300 leading-relaxed">
             Put all your fingers on the <strong>Home Row</strong>: the one containing the Caps Lock key. There are small bumps on the keys 'F' and 'J'; put your index fingers on the bumps. Each finger is responsible for its own set of keys.
           </p>
        </section>

      </main>
    </div>
  );
}
