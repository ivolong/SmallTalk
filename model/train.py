from collections import defaultdict
import json


TRAINING_TEXT_FILE = "model/input.txt"
MODEL_OUTPUT_FILE = "lib/model.json"


def tokenize(text):
    return text.lower().split()


def build_model(tokens):
    model = defaultdict(lambda: defaultdict(list))

    for i in range(len(tokens) - 2):
        [word1, word2, word3] = tokens[i : i + 3]

        model[word1][word2].append(word3)

    return model


def main():
    with open(TRAINING_TEXT_FILE, "r", encoding="utf-8") as f:
        text = f.read()

    tokens = tokenize(text)
    model = build_model(tokens)

    with open(MODEL_OUTPUT_FILE, "w", encoding="utf-8") as f:
        json.dump(model, f)

    print("Model generated")


if __name__ == "__main__":
    main()
