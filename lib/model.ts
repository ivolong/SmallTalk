import model from "@/lib/model.json"

const MODEL = model as Record<string, string[]>

function pickRandom(array: string[]) {
  return array[Math.floor(Math.random() * array.length)]
}

function randomKey(model: object) {
  const keys = Object.keys(model)
  return pickRandom(keys)
}

export function processPrompt(prompt: string) {
  let words = prompt.toLowerCase().split(" ")

  let current = words[words.length - 1]

  if (!MODEL[current]) {
    current = randomKey(MODEL)
    words = [current]
  }

  for (let i = 0; i < 20; i++) {
    const options = MODEL[current]

    if (!options || options.length === 0) {
      current = randomKey(model)
      words.push(current)
      continue
    }

    const nextWord = pickRandom(options)
    words.push(nextWord)
    current = nextWord
  }

  return words.join(" ")
}
