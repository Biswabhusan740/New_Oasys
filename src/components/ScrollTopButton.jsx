export default function ScrollTopButton({ show, onClick }) {
  return (
    <button
      id="scrollTopBtn"
      aria-label="Scroll to top"
      className={show ? "show" : ""}
      onClick={onClick}
    >
      <i className="fas fa-angle-double-up"></i>
    </button>
  );
}
