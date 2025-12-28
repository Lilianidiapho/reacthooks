"use client"
import { useState } from "react";

export default function () {

  // declare states
  //     variable controller  initializer
  const [popUp, setPopUp] = useState(false);
  const [notes, setNotes] = useState ([])
  const [newNote, setNewNote] = useState ("")  // responsible for retrieving the text

  //functions to show or hide pop up
  function showPopUp() {
    setPopUp(true);
  }
  function hidePopUp() {
    setPopUp(false);
  }

  //function to get note text
  function getNoteText (e) {    //(e) means event 
    setNewNote(e.target.value);    // for the text you input 
  }

  //function to add new text
  //... spread operator is used when you want to add it to an array 
  function addNote() {
    setNotes ([...notes, newNote]);  // setNotes is the controller to add new notes for the lists of notes 
    setNewNote ("");                  //clears the text in the input after adding new note  
    setPopUp(false);              //after adding the notes it clears the popup
  }

  function deleteNote(noteIndex){
    setNotes (notes.filter((_ ,index) => {
      return index != noteIndex;       //if the index of the note is 4 that is the position of the selected note you want to delete 

    }
    ));
    
  }

  return(
    <main className="bg-purple-800 h-screen text-white">
      <nav className="shadow-xl py-4 px-40 flex items-center justify-between">
        <p className="font-extrabold text-4xl"> Note App </p>
        <button
       
        onClick={showPopUp}
        className="shadow-xl px-3 py-1 bg-purple-600 rounded-full hover:scale-102"
       >
       New note
       </button>
      </nav>

      <div className="grid grid-cols-3 justify-center p-20 overflow-y-scroll h-[80vh] gap-4">
        {notes.map((note, index) => {
       return (
        <div
         key= {index} 
         className="border-4 border-white/40 shadow-2xl w-100 h-50 p-4 rounded-2xl text-2xl flex flex-col"
         >

        <button
        onClick={() => deleteNote(index)}
        className="underline text-red-500 self-end text-sm"
        >
          Delete
        </button>
        <p>{note}</p>
        </div>
       );
      })}
      </div>

      {popUp &&(
        <div className="w-full h-screen flex justify-center items-center bg-black/60 fixed left-0 top-0">
         <div className="bg-white w-150 h-80 rounded-xl shadow-xl flex flex-col gap-4 p-8">
        <button
        onClick={hidePopUp}
        className="self-end underline text-red-500"
        >
          close
        </button>
      
        <textarea
        onChange= {getNoteText}
        value= {newNote}
         placeholder="Your secrets are safe here"
         className="text-black placeholder:text-black border p-4"
         rows= {6} 
         />
         <button
         onClick= {addNote}
          className="font-bold p-4 bg-purple-600 rounded-2xl">
          Add Note
         </button>
      </div>
      </div>
      )}
    </main>
  );
}