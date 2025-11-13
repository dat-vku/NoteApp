import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonButton, IonInput, IonLabel, IonModal } from '@ionic/react';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Storage } from '@capacitor/storage';

interface Note {
  id: number;
  content: string;
}

const Notes: React.FC = () => {
  const { subject } = useParams<{ subject: string }>();
  const [notes, setNotes] = useState<Note[]>([]);
  const [newNote, setNewNote] = useState('');
  const [editNoteId, setEditNoteId] = useState<number | null>(null);
  const [editContent, setEditContent] = useState('');

  // Load notes from Storage
  const loadNotes = async () => {
    const res = await Storage.get({ key: subject });
    if (res.value) {
      setNotes(JSON.parse(res.value));
    } else {
      setNotes([]);
    }
  };

  useEffect(() => {
    loadNotes();
  }, [subject]);

  // Save notes to Storage
  const saveNotes = async (notes: Note[]) => {
    await Storage.set({ key: subject, value: JSON.stringify(notes) });
    setNotes(notes);
  };

  // Thêm ghi chú mới
  const addNote = () => {
    if (!newNote.trim()) return;
    const note: Note = { id: Date.now(), content: newNote };
    const updated = [...notes, note];
    saveNotes(updated);
    setNewNote('');
  };

  // Xóa ghi chú
  const deleteNote = (id: number) => {
    const updated = notes.filter(n => n.id !== id);
    saveNotes(updated);
  };

  // Chỉnh sửa ghi chú
  const startEdit = (note: Note) => {
    setEditNoteId(note.id);
    setEditContent(note.content);
  };

  const saveEdit = () => {
    if (editNoteId === null) return;
    const updated = notes.map(n => n.id === editNoteId ? { ...n, content: editContent } : n);
    saveNotes(updated);
    setEditNoteId(null);
    setEditContent('');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Ghi chú: {subject}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonList>
          {notes.map(note => (
            <IonItem key={note.id}>
              <IonLabel>{note.content}</IonLabel>
              <IonButton onClick={() => startEdit(note)}>Sửa</IonButton>
              <IonButton color="danger" onClick={() => deleteNote(note.id)}>Xóa</IonButton>
            </IonItem>
          ))}
        </IonList>

        <IonInput
          placeholder="Nhập ghi chú mới"
          value={newNote}
          onIonChange={e => setNewNote(e.detail.value!)}
        />
        <IonButton expand="block" onClick={addNote}>Thêm ghi chú</IonButton>

        <IonModal isOpen={editNoteId !== null}>
          <IonContent>
            <IonInput
              value={editContent}
              onIonChange={e => setEditContent(e.detail.value!)}
            />
            <IonButton expand="block" onClick={saveEdit}>Lưu</IonButton>
            <IonButton expand="block" color="medium" onClick={() => setEditNoteId(null)}>Hủy</IonButton>
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default Notes;
