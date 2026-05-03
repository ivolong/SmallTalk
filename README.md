# SmallTalk

[![deploy](https://github.com/ivolong/SmallTalk/actions/workflows/nextjs.yml/badge.svg)](https://github.com/ivolong/SmallTalk/actions/workflows/nextjs.yml)
[![ci](https://github.com/ivolong/SmallTalk/actions/workflows/ci.yml/badge.svg)](https://github.com/ivolong/SmallTalk/actions/workflows/ci.yml)

"Tiny" language model chat interface.

## Usage

Running `docker compose up --build` trains a simple word-by-word prediction model and for the webapp to use.

The web app takes the model and some text input to generate a follow-on string of words.

The purpose of this app is to make the mysterious black box of LLMs seem a little less mysterious.
