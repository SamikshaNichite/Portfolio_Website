import './EmailSidebar.css';

export default function EmailSidebar() {
  return (
    <div className="email-sidebar">
      <a href="mailto:abdulmomin@example.com" className="email-link">
        abdulmomin@example.com
      </a>
      <div className="sidebar-line" />
    </div>
  );
}
