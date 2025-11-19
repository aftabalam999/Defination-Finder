const API_KEY = "AIzaSyAoJ24Y26lLoULbGgP2-HAEbG3Khw6prG4";
const GEMINI_API_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

const userInput = document.querySelector("#user-input");
const searchBtn = document.querySelector("#search-btn");
// const outputSection = document.querySelector(".output-section");

const displayItems = {
  firstPara: document.querySelector('.f-output'),
  answerBox: document.querySelector('#answer-box')
}

searchBtn.addEventListener("click", () => {
  const searchValue = userInput.value.trim();
  if (!searchValue) return;
  // const prompt = `Give me the clear and efficient defination in short of ${searchValue}`;
  const prompt = `Provide a clear and comprehensive definition of the term "${searchValue}". 
        
Include:
1. Main definition
2. Etymology or origin (if applicable)
3. Common usage examples
4. Related concepts
`;
  callGeminiAPI(prompt);
  // displayOutput();
});

const callGeminiAPI = async (prompt) => {
  const url = `${GEMINI_API_ENDPOINT}?key=${API_KEY}`;
  showDisplay(true);

  // Package the question
  const payload = {
    contents: [
      {
        parts: [{ text: prompt }],
      },
    ],
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const error = await response.text().catch(() => '[no body]');
      console.error(`API Error ${error}`);

      throw new Error(`API ERROR: ${response.status}`);
    }
    const data = await response.json();
    console.log(data);

    const answer = data.candidates[0].content.parts[0].text || ""

    displayOutput(displayItems.firstPara, displayItems.answerBox, answer)
    // displayOutput();


  } catch (error) {
    console.log(error);
    outputSection.innerHTML = `<p>Something went wrong please try again.</p>`;
  }

};

const showDisplay = (show)=>{
  if (show) {
    displayItems.firstPara.classList.remove('hidden');
    displayItems.firstPara.classList.add('show');
    displayItems.answerBox.classList.remove('active');
    displayItems.answerBox.classList.add('hidden');
    displayItems.firstPara.innerHTML = `<p>Wait your answer is on the way ...</p>`
  }
}

const displayOutput = (para, outputBox, answer) => {
  if(!displayItems) return;
  if (para) para.classList.add('hidden');

  if (outputBox) {

    outputBox.classList.remove('hidden');
    outputBox.classList.add('active');
    outputBox.innerHTML = `<p>${answer}</p>`;
  }
  userInput.value = '';
}