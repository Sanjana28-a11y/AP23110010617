function NotificationList({ notifications, deleteNotification }) {
  return (
    <ul>
      {notifications.map((n) => (
        <li key={n.id}>
          {n.text}
          <button onClick={() => deleteNotification(n.id)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default NotificationList;