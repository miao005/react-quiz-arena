export const initialState = {
  questions: [],
  status: 'loading', 
  index: 0,
  isFiftyFiftyUsed: false,
  hiddenOptions: [],
}

export function shuffle(array) {
  const copy = [...array]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function quizReducer(state, action) {
  switch (action.type) {
    case 'loaded':
      return { ...state, questions: action.questions, status: 'ready' }
    case 'failed':
      return { ...state, status: 'error' }
    case 'start':
      return { 
        ...state, 
        status: 'active', 
        index: 0, 
        questions: action.questions,
        isFiftyFiftyUsed: false,
        hiddenOptions: []
      }
    case 'answer':
      return { ...state, answer: action.option }
    case 'fifty-fifty':
      return { ...state, isFiftyFiftyUsed: true, hiddenOptions: action.hidden }
    case 'next':
      return { 
        ...state, 
        index: state.index + 1, 
        answer: null, 
        hiddenOptions: [] 
      }
    case 'tick':
      return { ...state, secondsLeft: Math.max(state.secondsLeft - 1, 0) }
    case 'finish':
      return { ...state, status: 'finished' }
    default:
      throw new Error('Unknown action: ' + action.type)
  }
}