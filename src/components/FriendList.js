import FriendItem from "./FriendItem";

function FriendList({ friends, onToggleFollow }) {
  return (
    <section className="friends-section">
      <div className="section-heading">
        <h2>My friends</h2>
        <span className="friend-count">{friends.length} friends</span>
      </div>

      <div className="friend-list">
        {friends.map((friend) => (
          <FriendItem
            key={friend.id}
            friend={friend}
            onToggleFollow={onToggleFollow}
          />
        ))}
      </div>
    </section>
  );
}

export default FriendList;
