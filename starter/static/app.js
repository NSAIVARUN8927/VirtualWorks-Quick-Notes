// Small API helper: network failures are returned as values, never uncaught exceptions.
async function api(method, url, body) {
  const options = { method, headers: { Accept: "application/json" } };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(url, options);
    let data = null;
    try {
      data = await response.json();
    } catch (_) {
      // Keep data null when the server does not return JSON.
    }
    return { ok: response.ok, status: response.status, data };
  } catch (_) {
    return {
      ok: false,
      status: 0,
      data: { error: "Cannot reach the server. Check that Quick Notes is running." },
    };
  }
}

function errorText(data) {
  if (data && typeof data.error === "string") return data.error;
  return "Something went wrong. Please try again.";
}

const form = document.getElementById("note-form");
const textBox = document.getElementById("note-text");
const saveButton = document.getElementById("save");
const message = document.getElementById("message");
const list = document.getElementById("notes");
const empty = document.getElementById("empty");
const counter = document.getElementById("character-count");

function showMessage(text, isError = false) {
  message.textContent = text;
  message.className = isError ? "message error" : "message success";
}

function updateCounter() {
  counter.textContent = `${textBox.value.length}/1000`;
}

function renderNotes(notes) {
  list.replaceChildren();
  empty.hidden = notes.length !== 0;

  for (const note of notes) {
    const item = document.createElement("li");
    item.className = "note-card";

    const noteText = document.createElement("p");
    noteText.className = "note-content";
    // textContent is intentional: note text is always displayed as text, never HTML.
    noteText.textContent = note.text;

    const timestamp = document.createElement("time");
    timestamp.className = "note-time";
    timestamp.dateTime = note.created_at.replace(" ", "T") + "Z";
    timestamp.textContent = `${note.created_at} UTC`;

    item.append(noteText, timestamp);
    list.append(item);
  }
}

async function loadNotes() {
  const result = await api("GET", "/notes");
  if (result.ok && Array.isArray(result.data)) {
    renderNotes(result.data);
  } else {
    showMessage(errorText(result.data), true);
  }
}

textBox.addEventListener("input", updateCounter);

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  saveButton.disabled = true;
  saveButton.textContent = "Saving…";
  showMessage("");

  try {
    const result = await api("POST", "/notes", { text: textBox.value });
    if (!result.ok) {
      showMessage(errorText(result.data), true);
      return;
    }

    textBox.value = "";
    updateCounter();
    await loadNotes();
    showMessage("Your note has been saved.");
    textBox.focus();
  } finally {
    saveButton.disabled = false;
    saveButton.textContent = "Save note";
  }
});

updateCounter();
loadNotes();
