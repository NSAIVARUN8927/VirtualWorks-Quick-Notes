# Quick Notes — VirtualWorks Full Stack Development Task 1

A responsive note-taking web application built with **Python, Flask, SQLite, HTML, CSS and vanilla JavaScript**. Notes are stored in a local SQLite database and displayed newest first. Saving uses the Fetch API, so the page does not reload.

## Features

- Create and save notes (up to 1,000 characters).
- Reject empty, whitespace-only, invalid and over-length note submissions.
- Persist notes in SQLite across server restarts.
- Display newest notes first.
- Show clear success and error messages without a page reload.
- Render note content safely with `textContent` (not `innerHTML`).
- Use parameterised SQL statements to prevent SQL injection.
- Responsive layout for desktop and mobile screens.

## Requirements

- Python 3.10 or newer
- pip
- Flask 3.0 or newer (installed from `starter/requirements.txt`)

## Setup and run (Windows CMD)

Open CMD in the project root (the folder containing `check_notes.py`) and run:

```bat
run.bat
```

The script creates a virtual environment, installs Flask, and starts the server. Alternatively, use the manual commands below:

```bat
python -m venv .venv
.venv\Scripts\python -m pip install -r starter\requirements.txt
cd starter
..\.venv\Scripts\python app.py
```

Open **http://127.0.0.1:5000** in your browser. Keep this terminal open while using the app.

If you do not want a virtual environment, install Flask with `python -m pip install -r starter\requirements.txt`, then run `python app.py` from the `starter` folder.

## API contract

| Method | Endpoint | Success response | Purpose |
|---|---|---|---|
| GET | `/notes` | `200 OK`, JSON array | Return all notes newest first |
| POST | `/notes` | `201 Created`, JSON note | Save a note from `{"text":"..."}` |

Error responses from POST:

| Situation | Status | Error |
|---|---:|---|
| Body is not valid JSON or not an object / text field missing or not a string | 400 | `Send JSON like {"text": "..."}` |
| Text is empty or only whitespace | 400 | `Write something before saving.` |
| Text is longer than 1,000 characters | 400 | `Notes can be at most 1000 characters.` |

Each note contains `id`, `text` and `created_at`. SQLite's `CURRENT_TIMESTAMP` is UTC; the UI labels the displayed timestamp as UTC.

## Testing

Start the Flask server as described above. Open a **second CMD window** in the project root (the folder containing `check_notes.py`) and run:

```bat
test.bat
```

Or run `python check_notes.py` directly if Flask is installed and the server is already running.

The checker covers GET, empty and whitespace-only input, missing text, successful saves, newest-first order and the expected response structure. It also runs additional best-practice checks for numeric and non-JSON input.

For the persistence test:

1. Stop the server with `Ctrl+C`.
2. Start it again using the run command above.
3. From the project root, run:

```bat
python check_notes.py --after-restart
```

The checker creates test notes beginning with `check-`. These can be deleted by removing `starter\notes.db` while the server is stopped; doing so deletes all saved notes.

## Manual API checks (PowerShell)

```powershell
Invoke-RestMethod http://127.0.0.1:5000/notes
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:5000/notes -ContentType "application/json" -Body '{"text":"My first note"}'
```

A whitespace-only note should return HTTP 400:

```powershell
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:5000/notes -ContentType "application/json" -Body '{"text":"   "}'
```

## Project structure

```text
virtualworks-full-stack-development-task-1/
├── README.md
├── README.txt
├── api_contract.md
├── check_notes.py
├── curl_tests.md
├── request_flow.png
├── sqlite_guide.md
└── starter/
    ├── app.py
    ├── requirements.txt
    └── static/
        ├── app.js
        ├── index.html
        └── style.css
```

## Screenshot

After running the app locally, capture the page in your browser and save it as `screenshot.png` in the project root. Include the screenshot in your submission repository. (A real application screenshot must be captured after the server is running.)

## Learning outcomes

- Flask routes and JSON request/response handling
- SQLite schema creation, persistence and parameterised queries
- HTTP status codes and input validation
- Asynchronous browser requests using Fetch
- Safe rendering of user-provided content
- Running a test checker and verifying persistence after restart

## Credits

Task brief, starter materials and checker supplied by VirtualWorks. The application implementation and interface are completed as this task's solution.
