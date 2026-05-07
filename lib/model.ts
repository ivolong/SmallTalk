import model from "@/lib/model.json"

type Model = Record<string, Record<string, string[]>>

const MODEL = model as Model

function pickRandom<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)]
}

function randomKey(model: object) {
  return pickRandom(Object.keys(model))
}

function randomSequentialWordPair(model: Model) {
  const word1 = randomKey(model)
  const word2 = randomKey(model[word1])

  return [word1, word2]
}

export function processPrompt(prompt: string) {
  const promptWords = prompt.toLowerCase().split(" ")

  let [word1, word2] = randomSequentialWordPair(MODEL)

  if (promptWords.length >= 2) {
    const promptWord1 = promptWords[promptWords.length - 2]
    const promptWord2 = promptWords[promptWords.length - 1]

    if (MODEL[promptWord1]?.[promptWord2]) {
      word1 = promptWord1
      word2 = promptWord2
    }
  }

  const response: string[] = []

  for (let i = 0; i < 30; i++) {
    const options = MODEL[word1]?.[word2]

    if (!options || options.length === 0) {
      const [nextWord1, nextWord2] = randomSequentialWordPair(MODEL)
      word1 = nextWord1
      word2 = nextWord2
    }

    const nextWord = pickRandom(options)

    response.push(nextWord)

    word1 = word2
    word2 = nextWord
  }

  return response.join(" ")
}
