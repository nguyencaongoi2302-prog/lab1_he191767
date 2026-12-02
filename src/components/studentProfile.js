function StudentProfile({ student, isOnline, onToggleStatus }) {
  const statusText = isOnline ? "Online" : "Offline";
  const nextStatusText = isOnline ? "Offline" : "Online";

  return (
    <article className="profile-card">
      <div className="profile-top">
        <div className="avatar-wrap">
          <img
            className="avatar"
            src={student.avatar}
            alt={`${student.fullName}'s avatar`}
          />
          <span className={`avatar-status ${isOnline ? "online" : "offline"}`}>
            {statusText}
          </span>
        </div>

        <div>
          <div className="status-row">
            <span className={`status-dot ${isOnline ? "online" : "offline"}`} />
            {statusText}
          </div>
          <h1>{student.fullName}</h1>
          <p className="profile-label">Student Profile Card</p>
          <p className="student-id">
            <strong>Student ID:</strong> {student.studentId}
          </p>
        </div>
      </div>

      <section className="information">
        <h2>Information</h2>
        <p>
          {student.fullName} ({student.studentId}) - Class {student.className}, Subject {student.subject}
        </p>
      </section>

      <div className="details-grid">
        <div><span>Class</span><strong>{student.className}</strong></div>
        <div><span>Subject</span><strong>{student.subject}</strong></div>
      </div>

      <section className="hobbies">
        <h2>Hobbies</h2>
        <div className="hobby-list">
          {student.hobbies.map((hobby) => (
            <span className="hobby" key={hobby}>{hobby}</span>
          ))}
        </div>
      </section>

      <section className="current-status">
        <h2>Current Student Status</h2>
        <p><strong>{statusText}</strong> - Student is {isOnline ? "available now." : "not available now."}</p>
      </section>

      <button className="status-button" type="button" onClick={onToggleStatus}>
        Switch to {nextStatusText}
      </button>
    </article>
  );
}

export default StudentProfile;
