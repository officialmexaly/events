import React, { useEffect, useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Expand, Minimize2 } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Button } from '../components/ui/Button';
type MagazinePage = {
  kicker: string;
  title: string;
  copy: string;
  image: string;
  alt: string;
  caption: string;
  layout: 'cover' | 'feature' | 'essay' | 'closing';
};
const pages: MagazinePage[] = [
{
  kicker: 'Issue 04 · The arrival issue',
  title: 'THE ROOMS WE REMEMBER',
  copy: 'A field guide to the music, ideas, food, and late-night conversations that made this season feel larger than itself.',
  image:
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1800&q=90',
  alt: 'Large crowd celebrating at a nighttime festival',
  caption: 'Lagos, 11 : 48 PM ââðŸ’ª the encore nobody wanted to end',
  layout: 'cover'
},
{
  kicker: 'On the floor',
  title: 'When the lights find everyone.',
  copy: 'There is a moment at every great live set when the room stops being a collection of people and becomes one shared rhythm. We followed that feeling through the city.',
  image:
  'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1500&q=85',
  alt: 'Singer performing on a lit stage',
  caption: 'Sunday Sounds · a chorus carried by the whole park.',
  layout: 'feature'
},
{
  kicker: 'The table',
  title: 'A city tells you what it loves by what it eats.',
  copy: 'At Market After Dark, chef stories moved between plates and strangers became tablemates. The menu was just the beginning.',
  image:
  'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1500&q=85',
  alt: 'Friends sharing a meal around a table',
  caption: 'Market After Dark · pass the story, then the plate.',
  layout: 'essay'
},
{
  kicker: 'The studio',
  title: 'Make something. Let someone see it.',
  copy: 'Creative Week was packed with the kind of work that starts as a sketch, becomes a question, and ends up making a whole room lean closer.',
  image:
  'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1500&q=85',
  alt: 'People looking at colourful contemporary art',
  caption: 'Lagos Creative Week · no small ideas allowed.',
  layout: 'feature'
},
{
  kicker: 'The next page',
  title: 'See you in the room.',
  copy: 'The calendar keeps moving. The question is not whether something is happening. It is where you will decide to show up.',
  image:
  'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1500&q=85',
  alt: 'Audience with hands raised at a concert',
  caption: 'Gatherly Journal · keep the good pages coming.',
  layout: 'closing'
}];

export function GalleryPage() {
  const readerRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const reduceMotion = useReducedMotion();
  const current = pages[page];
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'ArrowRight')
      setPage((value) => Math.min(value + 1, pages.length - 1));
      if (event.key === 'ArrowLeft') setPage((value) => Math.max(value - 1, 0));
      if (event.key === 'Escape' && document.fullscreenElement)
      document.exitFullscreen();
    }
    function onFullscreen() {
      setFullscreen(Boolean(document.fullscreenElement));
    }
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', onFullscreen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onFullscreen);
    };
  }, []);
  async function toggleFullscreen() {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    await readerRef.current?.requestFullscreen();
  }
  return (
    <main className="bg-[#ede8dc] py-8 sm:py-14">
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="border-y border-slate-950 py-5 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.28em]">
            Gatherly Journal · Issue 04 · 2026
          </p>
          <h1 className="mt-2 text-5xl font-semibold tracking-[-0.06em] sm:text-7xl">
            THE GATHERLY
          </h1>
          <p className="mt-2 font-serif text-lg italic">
            A magazine for people who go.
          </p>
        </div>
      </section>
      <section
        ref={readerRef}
        className={`${fullscreen ? 'h-full overflow-auto bg-[#ede8dc] p-4 sm:p-10' : 'mx-auto mt-8 max-w-6xl px-4 sm:px-6'}`}>
        
        <div className="mb-4 flex items-center justify-between text-xs font-medium uppercase tracking-widest text-slate-600">
          <span>
            Page {page + 1} / {pages.length}
          </span>
          <Button size="sm" variant="outline" onClick={toggleFullscreen}>
            {fullscreen ?
            <>
                <Minimize2 size={15} /> Exit fullscreen
              </> :

            <>
                <Expand size={15} /> Open fullscreen reader
              </>
            }
          </Button>
        </div>
        <div className="overflow-hidden border border-slate-950 bg-[#fdfbf5] shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.article
              key={page}
              initial={
              reduceMotion ?
              false :
              {
                opacity: 0,
                x: 24
              }
              }
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={
              reduceMotion ?
              undefined :
              {
                opacity: 0,
                x: -24
              }
              }
              transition={{
                duration: 0.32,
                ease: [0.25, 1, 0.5, 1]
              }}
              className={`grid min-h-[620px] ${current.layout === 'cover' || current.layout === 'closing' ? 'lg:grid-cols-[1.1fr_0.9fr]' : 'lg:grid-cols-[0.85fr_1.15fr]'}`}>
              
              <div
                className={`relative ${current.layout === 'cover' ? 'order-2 lg:order-1' : ''}`}>
                
                <img
                  src={current.image}
                  alt={current.alt}
                  className="h-full min-h-72 w-full object-cover" />
                
                <p className="absolute bottom-0 left-0 right-0 bg-slate-950/80 p-4 text-xs leading-5 text-white">
                  {current.caption}
                </p>
              </div>
              <div className="flex flex-col justify-between p-7 sm:p-12">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange-700">
                    {current.kicker}
                  </p>
                  <h2
                    className={`mt-7 font-serif font-semibold leading-[0.9] tracking-[-0.055em] ${current.layout === 'cover' ? 'text-5xl sm:text-7xl' : 'text-4xl sm:text-6xl'}`}>
                    
                    {current.title}
                  </h2>
                  <div className="my-8 h-px w-16 bg-slate-950" />
                  <p className="max-w-md font-serif text-xl leading-8 text-slate-700">
                    {current.copy}
                  </p>
                </div>
                <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  Gatherly Journal / Printed digitally for curious people
                </p>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
        <nav
          className="mt-5 flex items-center justify-between"
          aria-label="Magazine page navigation">
          
          <Button
            variant="outline"
            disabled={page === 0}
            onClick={() => setPage((value) => value - 1)}>
            
            <ChevronLeft size={17} /> Back
          </Button>
          <div className="flex gap-1">
            {pages.map((_, index) =>
            <button
              key={index}
              type="button"
              onClick={() => setPage(index)}
              className={`size-2 rounded-full ${index === page ? 'bg-slate-950' : 'bg-slate-300'}`}
              aria-label={`Go to magazine page ${index + 1}`}
              aria-current={index === page ? 'page' : undefined} />

            )}
          </div>
          <Button
            variant="outline"
            disabled={page === pages.length - 1}
            onClick={() => setPage((value) => value + 1)}>
            
            Next <ChevronRight size={17} />
          </Button>
        </nav>
        <p className="mt-6 text-center text-xs text-slate-500">
          Use the Back and Next buttons or your keyboard arrow keys to turn the
          pages.
        </p>
      </section>
    </main>);

}