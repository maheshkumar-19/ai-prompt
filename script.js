
// =========================
// SELECT HTML ELEMENTS
// =========================

const promptForm = document.getElementById("promptForm");

const roleInput = document.getElementById("role");
const taskInput = document.getElementById("task");
const contextInput = document.getElementById("context");
const constraintsInput = document.getElementById("constraints");
const outputFormatInput = document.getElementById("outputFormat");

const generatedPrompt = document.getElementById("generatedPrompt");
const emptyState = document.getElementById("emptyState");

const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");
const sampleBtn = document.getElementById("sampleBtn");

const copyMessage = document.getElementById("copyMessage");


// =========================
// GENERATE PROMPT
// =========================

promptForm.addEventListener("submit", function (event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get values from the form
    const role = roleInput.value.trim();
    const task = taskInput.value.trim();
    const context = contextInput.value.trim();
    const constraints = constraintsInput.value.trim();
    const outputFormat = outputFormatInput.value;

    // Build the prompt
    let prompt = `ROLE:\n${role}\n\n`;
    prompt += `TASK:\n${task}\n\n`;

    // Add context if provided
    if (context) {
        prompt += `CONTEXT:\n${context}\n\n`;
    }

    // Add constraints if provided
    if (constraints) {
        prompt += `CONSTRAINTS:\n${constraints}\n\n`;
    }

    // Add output format if selected
    if (outputFormat) {
        prompt += `OUTPUT FORMAT:\n${outputFormat}\n\n`;
    }

    // Add final instruction
    prompt +=
        "Please provide a clear, accurate, well-organized response " +
        "that is appropriate for a college student.";

    // Display the generated prompt
    generatedPrompt.textContent = prompt;

    // Hide empty state
    emptyState.hidden = true;

    // Show the output
    generatedPrompt.hidden = false;

    // Clear previous copy message
    copyMessage.textContent = "";

    // Scroll to output on smaller screens
    if (window.innerWidth <= 900) {
        document.querySelector(".output-card").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

});


// =========================
// COPY PROMPT
// =========================

copyBtn.addEventListener("click", async function () {

    const promptText = generatedPrompt.textContent.trim();

    // Check whether a prompt exists
    if (generatedPrompt.hidden || !promptText) {
        copyMessage.textContent = "Generate a prompt before copying.";
        return;
    }

    try {
        // Copy prompt to clipboard
        await navigator.clipboard.writeText(promptText);

        copyMessage.textContent = "✓ Prompt copied successfully!";

    } catch (error) {

        // Fallback for clipboard errors
        const textArea = document.createElement("textarea");

        textArea.value = promptText;
        document.body.appendChild(textArea);

        textArea.select();

        const copied = document.execCommand("copy");

        document.body.removeChild(textArea);

        copyMessage.textContent = copied
            ? "✓ Prompt copied successfully!"
            : "Unable to copy. Please select and copy manually.";
    }

});


// =========================
// CLEAR FORM
// =========================

clearBtn.addEventListener("click", function () {

    // Reset all form fields
    promptForm.reset();

    // Hide generated output
    generatedPrompt.textContent = "";
    generatedPrompt.hidden = true;

    // Show empty state
    emptyState.hidden = false;

    // Clear copy message
    copyMessage.textContent = "";

});


// =========================
// LOAD SAMPLE
// =========================

sampleBtn.addEventListener("click", function () {

    // Fill in sample details
    roleInput.value = "Act as an experienced computer science professor";

    taskInput.value =
        "Explain the concept of Artificial Intelligence " +
        "and its real-world applications for a college student.";

    contextInput.value =
        "I am a college student who wants to understand AI " +
        "for my academic studies and exams.";

    constraintsInput.value =
        "Include simple definitions, 5 practical examples, " +
        "advantages, disadvantages and a short conclusion. " +
        "Use easy-to-understand language.";

    outputFormatInput.value = "Structured bullet points";

    // Clear old output
    generatedPrompt.textContent = "";
    generatedPrompt.hidden = true;
    emptyState.hidden = false;
    copyMessage.textContent = "";

    // Scroll to form
    promptForm.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});
