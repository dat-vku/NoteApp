import React from 'react';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem } from '@ionic/react';
import { useHistory } from 'react-router-dom';

const subjects = ['Toán', 'Lý', 'Anh', 'CNTT'];

const Home: React.FC = () => {
  const history = useHistory();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Danh sách môn học</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonList>
          {subjects.map((subject, index) => (
            <IonItem key={index} button onClick={() => history.push(`/notes/${subject}`)}>
              {subject}
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Home;
