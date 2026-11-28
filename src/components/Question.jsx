import { shuffle } from '../quizReducer.js'

function optionClass(i, answer, correct) {
  if (answer === null)
    return 'cursor-pointer border-stone-300 hover:border-[#8B1C2C]'
  if (i === correct) return 'border-teal-600 bg-teal-50'
  if (i === answer) return 'border-red-500 bg-red-50'
  return 'border-stone-200 opacity-50'
}

function Question({ question, answer, dispatch, isFiftyFiftyUsed, hiddenOptions }) {
  
  function handleFiftyFifty() {
    const wrongIndices = question.options
      .map((_, i) => i)
      .filter((i) => i !== question.answer)
    
    const shuffled = shuffle(wrongIndices)
    dispatch({ type: 'fifty-fifty', hidden: shuffled.slice(0, 2) })
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-[#8B1C2C]">
        {question.topic}
      </p>
      <h2 className="mb-5 text-xl font-semibold">{question.question}</h2>
      <div className="flex flex-col gap-3">
        {question.options.map((option, i) => {
          
          if (hiddenOptions.includes(i)) return null

          return (
            <button
              key={option}
              type="button"
              disabled={answer !== null}
              onClick={() => dispatch({ type: 'answer', option: i })}
              className={
                'rounded-lg border-2 px-4 py-3 text-left ' +
                optionClass(i, answer, question.answer)
              }
            >
              <span className="mr-3 font-bold text-stone-400">{i + 1}.</span>
              {option}
            </button>
          )
        })}
      </div>
      
      {answer === null && !isFiftyFiftyUsed && (
        <button
          type="button"
          onClick={handleFiftyFifty}
          className="mt-4 cursor-pointer rounded-lg border-2 border-stone-300 px-4 py-2 font-semibold text-stone-600 hover:bg-stone-100"
        >
          Use 50/50
        </button>
      )}
    </div>
  )
}

export default Question