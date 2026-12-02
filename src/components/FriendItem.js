function FriendItem({ friend, onToggleFollow }) {
  const buttonText = friend.isFollowing ? "Unfollow" : "Follow";
  const buttonClass = friend.isFollowing ? "follow-button following" : "follow-button";

  return (
    <article className="friend-item">
      <div className="friend-info">
        <h3>{friend.name}</h3>
        <p> - {friend.age} - {friend.address}</p>
      </div>

      <button
        type="button"
        className={buttonClass}
        onClick={() => onToggleFollow(friend.id)}
      >
        {buttonText}
      </button>
    </article>
  );
}

export default FriendItem;
