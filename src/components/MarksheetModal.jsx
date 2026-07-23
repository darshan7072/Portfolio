import "../styles/MarksheetModal.css";

function MarksheetModal({ isOpen, onClose, pdf, title }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>

        <div className="modal-header">
          <h2>{title}</h2>

          <button onClick={onClose}>✕</button>
        </div>

        <iframe
          src={pdf}
          title={title}
          width="100%"
          height="600px"
        ></iframe>

        <a href={pdf} download className="download-btn">
          Download PDF
        </a>

      </div>
    </div>
  );
}

export default MarksheetModal;