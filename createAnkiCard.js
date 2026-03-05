import fs from "node:fs";
import { askChatGPT } from "./callChatGPT.js";


const xmlFile = "./output.xml";
const sourceFile = "./source.txt";
fs.readFile(sourceFile, "utf8", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  const dataToArr = data.split("\n");
  const cleanedData = dataToArr
    .map((line) => line.replace(/\d+\.\s+/g, " ").trim())
    .filter((line) => line);

  const getAnswers = async () => {
    for (let i = 0; i < cleanedData.length; i++) {
      const question = cleanedData[i];
      const answer = await askChatGPT(question);
      console.log(`Question: ${question}`);
      console.log(`Answer: ${answer}`);
      const card = `<card>
			<text name='Speech'>${question}</text>
            <text name='Text'>${answer}</text>
            </card>
            `;
      if (!fs.existsSync(xmlFile)) {
        const xmlBeginning = `
          <deck name="Nima JS Interview" tags='Nima'>
          <fields>
          <text name='Speech' sides='11' lang='en-En'></text>
          <text name='Text' sides='01'></text>
          </fields>
          <cards>
          `;
        const content = `${xmlBeginning}${card}`;
        fs.writeFileSync(xmlFile, content, "utf8");

        console.log("File created and written.");
      } else {
        // File exists → append
        fs.appendFileSync(xmlFile, card, "utf8");
        console.log("File exists, content appended.");
      }

      if (i == cleanedData.length - 1) {
        const xmlEnd = `</cards>
        </deck>`;
        fs.appendFileSync(xmlFile, xmlEnd, "utf8");
      }
    }
  };
  getAnswers();
});
