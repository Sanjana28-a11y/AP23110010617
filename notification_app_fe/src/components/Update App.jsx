import { useState } from "react";
import AddNotification from "./components/AddNotification";
import NotificationList from "./components/NotificationList";

function App() {
  const [notifications, setNotifications] = useState([]);

  const addNotification = (text) => {
    setNotifications([...notifications, { id: Date.now(), text }]);
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  return (
    <div>
      <h1>Notification System</h1>
      <AddNotification addNotification={addNotification} />
      <NotificationList
        notifications={notifications}
        deleteNotification={deleteNotification}
      />
    </div>
  );
}

export default App;