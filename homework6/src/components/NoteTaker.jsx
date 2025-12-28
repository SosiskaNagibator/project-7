import { useState, useEffect } from 'react';

function NoteTaker() {
  const [note, setNote] = useState(() => {
    const savedNote = localStorage.getItem('savedNote');
    return savedNote !== null && savedNote !== '' ? savedNote : '';
  });

  useEffect(() => {
    localStorage.setItem('savedNote', note);
  }, [note]);

  const handleChange = (event) => {
    setNote(event.target.value);
  }

  return (
    <div className="note-taker">
      <h1 className="note-taker-title">Заметки</h1>
      <textarea
        className="textarea"
        value={note}
        onChange={handleChange}
        placeholder="Начните писать вашу заметку..."
        rows="10"
      />
    </div>
  )
}

export default NoteTaker;