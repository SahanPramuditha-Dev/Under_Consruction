import { PROJECTS, type Project } from './work';

/** More about the main projects, for the pages at /projects/<id>/. Taken from each project's own README. */
interface More {
  what: string;
  description: string;
  does: string[];
  /** Why it exists and how it got here. Name a customer, or give results, only when that customer has agreed. */
  story?: { heading: string; text: string[] }[];
}
const MORE: Record<string, More> = {
  istore: {
    what: 'Shop, stock and repair system for phone shops',
    description: 'E Store ERP by Sahan Pramuditha: billing, stock, repairs, returns and warranties for a mobile phone shop, in one Windows app with a customer portal.',
    does: ['Scan a barcode, search for a product, and split a payment between cash, card and bank transfer.', 'Follow stock as it changes, with a warning when something runs low.', 'Take in repairs, and let customers follow theirs.', 'Handle returns, exchanges, refunds and warranties.', 'Give each member of staff only the access they need, and keep a record of what was changed.', 'Run as a Windows app, on a shop’s own network, or in the cloud.'],
    story: [
      { heading: 'The problem', text: ['A phone shop does four jobs at one counter: it sells, it repairs, it takes things back and it stands behind its warranties. They all touch the same stock. A part used in a repair can’t be sold, and a returned phone is money out and stock in. Written down in separate books, the numbers slowly stop agreeing.', 'Phones make it harder. Each one has its own serial number, and customers come back months later with a question about one of them.'] },
      { heading: 'What I built', text: ['One system that follows each phone by its serial number, from the shelf to the customer. A return or a warranty claim leads back to the right sale, and the stock and the money change together.', 'A repair has its own path, from received to delivered, and the customer can follow it. The shop’s own computer can keep working when the internet is down.'] },
      { heading: 'Where it is now', text: ['The Windows app updates itself, and I still add to it. The separate customer portal is being tested. The code for both is public, so you can check all of this yourself.'] },
    ],
  },
  oracle: {
    what: 'A Windows assistant that can run its AI locally',
    description: 'Oracle by Sahan Pramuditha: a desktop assistant for Windows that can run its AI on the computer itself, with voice, camera recognition, maps and an Android app.',
    does: ['Answer with a model on the computer itself through Ollama, or with Google Gemini if you choose to.', 'Listen and speak.', 'Recognise objects and products through the camera.', 'Show maps and plan routes.', 'Connect to Google Calendar and Tasks, if you want it to.', 'Pair with an Android companion app.'],
  },
  cipherone: {
    what: 'Check suspicious files and links in your browser',
    description: 'CipherOne by Sahan Pramuditha: check suspicious files, take scam links apart and remove hidden location data from photos, without uploading them.',
    does: ['Take a suspicious link apart, and spot look-alike letters in its address.', 'Read the hidden details in a photo, and remove them.', 'Check that a file really is the type it claims to be.', 'Look for hidden scripts inside a PDF.', 'Hide a message inside a picture, and encrypt text.', 'Practise on made-up investigations.'],
  },
  sitelens: {
    what: 'A browser extension that inspects website security',
    description: 'SiteLens by Sahan Pramuditha: a Chromium extension that inspects a website with 58 documented security checks and shows the evidence for each result.',
    does: ['Run 58 documented checks on the website in front of you.', 'Show the evidence, the confidence and the limits of each result.', 'Look at security headers, cookies, forms and resources.', 'Say so when something could not be checked, instead of guessing.', 'Leave out a security score, because no tool like this can promise that a site is safe.'],
  },
  ipoint: {
    what: 'A phone shop’s website, in two designs',
    description: 'A website for iPoint, a mobile phone shop in Sri Lanka, designed twice by Sahan Pramuditha: one dark, one light. Open both and compare them.',
    does: ['Search for a phone, a part or a problem.', 'Collect phones, accessories and repairs in one request, pick a day and a time, and send it on WhatsApp.', 'Suggest a likely cause when you don’t know what is wrong with your phone, and what to do before you come.', 'Ask how a repair is going, with the number on your receipt.', 'Show if the shop is open now, its hours and the way there.'],
    story: [
      { heading: 'One shop, two designs', text: ['iPoint sells phones and accessories, and repairs phones on its own bench. Both designs answer the same questions for its customers: what is there, what can be fixed, and how to ask.', 'The dark one says “Bought here. Fixed here.” over a phone in low light, and lets you move a glass over an open phone. The light one says “Your next phone is here” and puts the phones first, on white with one strong blue.', 'The phones in both are samples until the shop adds its own stock.'] },
    ],
  },
  nexis: {
    what: 'Find out why your internet feels slow',
    description: 'Nexis by Sahan Pramuditha: measure internet speed, delay and how a connection behaves under load, and explore mobile coverage on a map.',
    does: ['Measure download and upload speed.', 'Compare the delay on a quiet connection with the delay on a busy one.', 'Work out how distance, walls and busy hours slow the Wi-Fi.', 'Show mobile coverage and cell towers on a map.', 'Keep the history of your tests on your own device.'],
  },
  armageddon: {
    what: 'A 3D naval battle in the browser',
    description: 'Armageddon by Sahan Pramuditha: a 3D naval simulation in the browser, with a real-time ocean, a fleet to fit out and a server that decides every shot.',
    does: ['Choose destroyers, cruisers, carriers and submarines, within a limit on weight and money.', 'Fit them out before they leave, because nothing can be reloaded at sea.', 'Answer an attack with interceptors, decoys, jamming or a hard turn.', 'Work with uncertain radar contacts, some of them false.', 'Fight an enemy that only knows what its own sensors tell it.'],
  },
  studyos: {
    what: 'A study workspace for students',
    description: 'StudyOS by Sahan Pramuditha: courses, assignments, grades, flashcards, a weekly planner and an AI study assistant in one workspace for students.',
    does: ['Keep courses, assignments and grades together.', 'Review flashcards at the moment they are about to be forgotten.', 'Plan the week, and connect it to Google Calendar.', 'Study from videos, with bookmarks, summaries and quizzes.', 'Time one task at a time, and see how the hours add up.', 'Ask Orion, the AI study assistant.'],
  },
  familytree: {
    what: 'A private family tree that finds how people are related',
    description: 'FamilyTree by Sahan Pramuditha: an interactive family tree that works out how two relatives are related and hides private details about anyone living.',
    does: ['Draw a family over many generations, and open or fold its branches.', 'Work out how any two relatives are related.', 'Show on a map where a family came from and moved to.', 'Keep photos, documents and stories with the people they belong to.', 'Invite relatives, and choose what each of them may change.', 'Hide private details about anyone living.'],
  },
};

/** Shown to people in a hurry. */
export const PICKS = ['istore', 'oracle', 'sitelens', 'studyos'];

export type MainProject = Project & More;

/** The projects with a page of their own, most important first. */
export const MAIN: MainProject[] = Object.entries(MORE).map(([id, more]) => ({ ...PROJECTS.find((p) => p.id === id)!, ...more }));
export const OTHERS = PROJECTS.filter((p) => !(p.id in MORE) && p.id !== 'city');
