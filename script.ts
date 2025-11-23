// Load the summarization pipeline
let summarizer;

async function loadModel() {
    document.getElementById("result").innerText = "Loading AI model...";

    summarizer = await window.transformers.pipeline(
        "summarization",
        "Xenova/ai-summarizer-small"
    );

    document.getElementById("result").innerText = "Model loaded! Paste text and summarize.";
}

loadModel();

// Summarize text on button click
document.getElementById("summarizeBtn").addEventListener("click", async () => {
    const text = document.getElementById("inputText").value;

    if (!text.trim()) {
        document.getElementById("result").innerText = "Please paste some text first!";
        return;
    }

    document.getElementById("result").innerText = "Summarizing...";

    const output = await summarizer(text, {
        max_length: 80,
        min_length: 30,
    });

    document.getElementById("result").innerText = output[0].summary_text;
});
