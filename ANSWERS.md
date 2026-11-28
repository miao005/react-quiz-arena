# React Quiz Arena: Answers

Name: Kimjie D. Miao
GitHub username: miao005

## Part B · Predict, then run
Write each answer BEFORE you run the code. Do not change an answer after you run it:
a wrong prediction with a correct explanation of what really happened still earns 1 point.

P1: B, because <App /> is wrapped in <StrictMode> in src/main.jsx, and StrictMode double-invokes effects in development, so the useEffect that fetches /questions.json runs twice on mount.
Actually: 2 requests for questions.json appeared in the Network tab (both 200), confirming StrictMode's double-invoke.

P2: B, because Vite's dev server serves index.html as a fallback for missing files, returning HTML with a 200 status. res.ok is true, so it doesn't throw; instead res.json() tries to parse the HTML and throws a SyntaxError. The catch block catches it and sets the status to 'error', rendering the error message.
Actually: 2 requests appeared for question.json . The console showed a SyntaxError, and the page displayed "Could not load the questions."

P3: C, because the reducer's default case throws an Error when it receives an unknown action. Dispatching 'strat' falls through to default, which throws 'Unknown action: strat'. This unhandled error during dispatch causes React to unmount the component tree, leaving a blank page and logging the error to the console.
Actually: I clicked Start, the page went completely blank, and the Console showed a red "Uncaught Error: Unknown action: strat".

P4: A, because the selected answer is incorrect. In the optionClass function, the correct index hits the first condition (i === correct) and turns green. The selected wrong index hits the second condition (i === answer) and turns red. The remaining options hit the final return statement and fade out. The score updates to 0.
Actually: The score went to 0 / 120. The HTML option turned red, the correct option turned green, and the other two faded out.

P5:P5: B, because state updates are asynchronous. When dispatch runs, React schedules a re-render but doesn't finish drawing the Next button immediately. The next line calls nextRef.current.focus(), but at that exact moment, nextRef.current is still null because the button hasn't been mounted yet. Calling focus() on null throws a TypeError in the console. The Next button still appears because the dispatch succeeded.
Actually: I clicked an option. The Next button appeared, but it wasn't focused. The console showed a red error: "Cannot read properties of null (reading 'focus')".

P6: B, because when the status changes to finished, App stops rendering the <Timer> component. React unmounts it, which triggers the useEffect cleanup function, running clearInterval and stopping the timer.
Actually: When I answered the final question, the timer disappeared from the screen and the intervals stopped completely, confirming that unmounting the Timer component triggered the cleanup function.

P7: B, because StrictMode double-invokes the effect in development. Because the cleanup function was removed, the first interval is never cleared. When the effect runs the second time, a second interval starts. Both intervals dispatch 'tick' every second, so the timer counts down twice as fast (2 seconds per real second).
Actually: I watched the timer count down, and it dropped by 2 seconds for every 1 real second. 

P8: B, because useLocalStorage is a custom hook, and each component that calls it gets its own isolated state via useState. Updating the state in one component does not automatically notify or update the state in the other component.
Actually: Adding a score in one component updated its own view, but the other component's view stayed exactly the same. The second component only showed the new score after I refreshed the page.

P9: C, because typing "Ana" triggers 3 state updates (one for each letter). Each state update causes FinishScreen and its child Leaderboard to re-render. Since StrictMode double-renders components in development, each keystroke produces 2 logs. 3 keystrokes × 2 renders = 6 times.
Actually: I cleared the console and typed "Ana" (3 keystrokes), and exactly 6 "sorting" logs appeared.

P10:P10: B, because <Header /> was moved outside the <SettingsContext> provider. When Header calls useContext, it receives the default value from createContext (which is null). When it tries to read the `difficulty` property from null, it throws a TypeError and crashes the React render tree, resulting in a blank page.
Actually: The page went completely blank, and the Console showed a red "Uncaught TypeError: Cannot read properties of null (reading 'difficulty')".

## Part C · Bug hunt
For each bug: what you saw, why it happened, and how you fixed it.

Bug 1: I saw a blank page and the Console showed a "Too many re-renders" error. This happened because onClick={giveBonus()} called the function immediately during render, causing an infinite loop. I fixed it by removing the parentheses so it passes the function reference instead: onClick={giveBonus}.


Bug 2: The name box lost focus after typing every single letter. This happened because NameField was defined inside PlayerCard, so every re-render created a brand new component and React destroyed the old input. I fixed it by moving NameField outside PlayerCard and passing name and setName as props.


Bug 3: Clicking the bonus button only added 1 XP instead of 5. This is the React snapshot trap: xp was the same stale value for all 5 loop iterations. I fixed it by using an updater function: setXp((prevXp) => prevXp + 1), so each call gets the newest value.


Bug 4: Badges didn't appear on screen until I clicked somewhere else. This happened because .push() mutates the existing array in place, so React saw the exact same array reference and skipped the re-render. I fixed it by creating a new array with the spread operator: setBadges([...badges, ...]).


Bug 5: A random 0 appeared on the screen before I earned any badges. In JavaScript, 0 && anything evaluates to 0, and React renders the number 0. I fixed it by making the left side a strict boolean comparison: badges.length > 0.
