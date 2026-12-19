import styles from "./FriendListItem.module.css";

export default function FriendListItem({ avatar, name, isOnline }) {
  return (
    <div className={styles.card}>
      <img className={styles.avatar} src={avatar} alt="Avatar" width="48" height="48" />
      <p className={`${styles.status} ${isOnline ? styles.online : styles.offline}`}>
        <span className={styles.dot} aria-hidden="true" />
        {isOnline ? "Online" : "Offline"}
      </p>
      <p className={styles.name}>{name}</p>
    </div>
  );
}
