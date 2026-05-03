import json


TRAINING_TEXT_FILE = "model/on-studies-by-samuel-johnson.txt"
MODEL_OUTPUT_FILE = "lib/model.json"


def tokenize(text):
    return text.lower().split()


def build_model(tokens):
    model = {}

    for i in range(len(tokens) - 1):
        word = tokens[i]
        next_word = tokens[i + 1]

        if word not in model:
            model[word] = []

        model[word].append(next_word)

    return model


def main():
    with open(TRAINING_TEXT_FILE, "r", encoding="utf-8") as f:
        text = f.read()

    tokens = tokenize(text)
    model = build_model(tokens)

    with open(MODEL_OUTPUT_FILE, "w") as f:
        json.dump(model, f)

    print("Model generated")


if __name__ == "__main__":
    main()
