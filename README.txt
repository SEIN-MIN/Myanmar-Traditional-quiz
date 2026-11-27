# Myanmar Culture Quiz Website

## How to run
1. Extract the ZIP file.
2. Open the `myanmar-culture-quiz` folder.
3. Double-click `index.html` to open it in Chrome, Edge, Safari or Firefox.
4. For a presentation, press the ⛶ button or press `F` for fullscreen.

## How to edit questions
Open `questions.js`.
- `japanese`: Japanese question
- `burmese`: Burmese question
- `options`: answer choices (2–4 choices)
- `correctIndex`: correct answer position, starting from 0
  - 0 = first option
  - 1 = second option
  - 2 = third option
  - 3 = fourth option
- `explanation`: explanation shown after revealing the answer

To add a question, copy one question object and edit its text/options. Separate question objects with commas.

## How to replace the background
Replace `assets/background.jpeg` with your own image, keeping the same filename.
For question photos, tell me what image you want for each question and I can add them to the layout.

## Keyboard controls
- `1` to `4`: choose an answer
- `Enter`: start / go to next after answer is revealed
- `F`: fullscreen

This is a front-end starter project. It does not need a database or internet connection for quiz logic. Google Fonts will load only when internet is available.

Update (2026-11-28): Added 7 user-submitted Myanmar quiz questions (capital,
Kayah/Kayan-neck-ring tradition, Thingyan, U Bein Bridge, Thanaka, Longyi,
and Bagan) with supplied images where available. Total quiz questions: 12.
Question images are stored in the assets folder and shown automatically.
