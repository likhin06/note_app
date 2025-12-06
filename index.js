const btnEl = document.getElementById("btn");
const appEl = document.getElementById("app");

// Load saved notes
getNotes().forEach((note)=> {
    const noteEl = createnoteEl(note.id, note.content);
    appEl.insertBefore(noteEl, btnEl);
});

function createnoteEl(id, content){
    const element = document.createElement("textarea");
    element.classList.add("note");
    element.placeholder = "Empty Note";
    element.value = content;

    // delete note
    element.addEventListener("dblclick", () =>{
        const warning = confirm("Do you want to delete this note?");
        if(warning){
            deleteNote(id, element);
        }
    });

    // update note
    element.addEventListener("input", () =>{
        updateNote(id, element.value);
    });

    return element;
}

// FIXED delete function
function deleteNote(id, element){
    const notes = getNotes().filter((note)=> note.id !== id);
    saveNotes(notes);

    appEl.removeChild(element);  // remove textarea from UI
}

// FIXED update function
function updateNote(id, content){
    const notes = getNotes();
    const target = notes.find((note)=> note.id === id);

    target.content = content;
    saveNotes(notes);
}

// Add note
function addNote(){
    const notes = getNotes();
    const noteObj = {
        id: Math.floor(Math.random() * 10000),
        content: "",
    };

    const noteEl = createnoteEl(noteObj.id, noteObj.content);
    appEl.insertBefore(noteEl, btnEl);

    notes.push(noteObj);
    saveNotes(notes);
}

// FIXED save function name
function saveNotes(notes){
    localStorage.setItem("note-app", JSON.stringify(notes));
}

// Load notes
function getNotes(){
    return JSON.parse(localStorage.getItem("note-app") || "[]");
}

btnEl.addEventListener("click", addNote);
