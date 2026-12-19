import Profile from "./components/Profile/Profile.jsx";
import FriendList from "./components/FriendList/FriendList.jsx";
import TransactionHistory from "./components/TransactionHistory/TransactionHistory.jsx";
import userData from "./userData.json";
import friends from "./friends.json";
import transactions from "./transactions.json";
import styles from "./App.module.css";

export default function App() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <span className={styles.eyebrow}>REACT · MODULE 1</span>
        <h1 className={styles.heading}>Components &amp; Styling</h1>
        <p className={styles.subtitle}>
          Three reusable React components. One simple dashboard.
        </p>
      </header>

      <div className={styles.layout}>
        <section
          className={styles.profileSection}
          aria-labelledby="profile-title"
        >
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNumber}>01</span>
            <h2 id="profile-title">Social profile</h2>
          </div>
          <Profile
            name={userData.username}
            tag={userData.tag}
            location={userData.location}
            image={userData.avatar}
            stats={userData.stats}
          />
        </section>

        <section
          className={styles.friendsSection}
          aria-labelledby="friends-title"
        >
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNumber}>02</span>
            <h2 id="friends-title">Friends</h2>
            <span className={styles.count}>{friends.length} friends</span>
          </div>
          <FriendList friends={friends} />
        </section>

        <section
          className={styles.transactionsSection}
          aria-labelledby="transactions-title"
        >
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNumber}>03</span>
            <h2 id="transactions-title">Transaction history</h2>
            <span className={styles.count}>
              {transactions.length} transactions
            </span>
          </div>
          <TransactionHistory items={transactions} />
        </section>
      </div>
      <footer className={styles.footer}>
        Built with React · Vite · CSS Modules
      </footer>
    </main>
  );
}
