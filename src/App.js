import { useState } from "react";
import "./App.css";
import StudentProfile from "./components/studentProfile";
import FriendList from "./components/FriendList";
import studentProfile from "./data/student";
import friendsData from "./data/friends";

function App() {
  const [isOnline, setIsOnline] = useState(studentProfile.isOnline);
  const [friends, setFriends] = useState(friendsData);

  const toggleStatus = () => {
    setIsOnline((currentStatus) => {
      const nextStatus = !currentStatus;

      console.log(`Student status: ${nextStatus ? "Online" : "Offline"}`);
      return nextStatus;
    });
  };

  const toggleFollow = (friendId) => {
    setFriends((currentFriends) =>
      currentFriends.map((friend) => {
        if (friend.id === friendId) {
          return { ...friend, isFollowing: !friend.isFollowing };
        }

        return friend;
      })
    );
  };

  return (
    <main className="app-shell">
      <section className="content" aria-label="Student profile">
        <StudentProfile
          student={studentProfile}
          isOnline={isOnline}
          onToggleStatus={toggleStatus}
        />

        <FriendList friends={friends} onToggleFollow={toggleFollow} />
      </section>
    </main>
  );
}

export default App;
