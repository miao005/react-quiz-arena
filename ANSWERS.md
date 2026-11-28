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

P6:
P7:
P8:
P9:
P10:

## Part C · Bug hunt
For each bug: what you saw, why it happened, and how you fixed it.

Bug 1:
Bug 2:
Bug 3:
Bug 4:
Bug 5:
