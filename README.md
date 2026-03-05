# Anki Card Builder with AI answer generated
This is a Node.js application which based on text files and questions in it, asks ChatGPT for an answer and create an XML file for [Anki card](https://www.algoapp.ai/) (I have AlgoApp). So please check if the file type/structure is aligned with original Anki.

## Installation
Please make sure you have [NodeJS@23+](https://nodejs.org/) installed on your machine.
firstly you need to install packages by:
```bash
npm install
```
Then you need to create `.env` file in the root by running in your terminal:
```bash
touch .env
```
Add the following Environment Variable and replace the valye by your API key from ChatGPT.
```sh
# .env
OPENAI_API_KEY="value"
```
At last, change the `source.txt` file in the root with the same format. 
## Usage
Then run the file with:
```bash
npm run start
``` 

## Contributing

1. Fork it!
2. Create your feature branch: `git checkout -b my-new-feature`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin my-new-feature`
5. Submit a pull request

## Credit
Developer  - Nima Kazerouni(@xnimax) 

## License
The MIT License (MIT)

Copyright (c) 2026 Nima Kazerouni

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.