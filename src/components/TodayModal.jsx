import "./TodayModal.scss";
import smileIcon from "../assets/smiling-face-with-halo-svgrepo-com.svg";
import anxiousIcon from "../assets/anxious-face-with-sweat-svgrepo-com.svg";
import thinkingIcon from "../assets/thinking-face-svgrepo-com.svg";

export default function TodayModal({ isOpen, onClose, onSelect }) {
  if (!isOpen) return null;

  const handleSelect = (status) => {
    onSelect(status);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>¿Has ido hoy al baño?</h2>

        <div className="modal-buttons">
          <button
            className="btn-green"
            onClick={() => handleSelect(true)}
            aria-label="Sí"
            title="Sí"
          >
            <img src={smileIcon} alt="Sí" />
          </button>

          <button
            className="btn-orange"
            onClick={() => handleSelect("partial")}
            aria-label="No del todo"
            title="No del todo"
          >
            <img src={thinkingIcon} alt="No del todo" />
          </button>

          <button
            className="btn-red"
            onClick={() => handleSelect(false)}
            aria-label="No"
            title="No"
          >
            <img src={anxiousIcon} alt="No" />
          </button>
        </div>

        <div className="modal-buttons-2">
          <button
            className="btn-clear"
            onClick={() => handleSelect(null)}
          >
            Limpiar selección
          </button>

          <button className="btn-close" onClick={onClose}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}