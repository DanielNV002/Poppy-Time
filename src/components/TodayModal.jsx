import "./TodayModal.scss";
import smileIcon from "../assets/smiling-face-with-halo-svgrepo-com.svg";
import anxiousIcon from "../assets/anxious-face-with-sweat-svgrepo-com.svg";

export default function TodayModal({ isOpen, onClose, onSelect }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>¿Has ido hoy al baño?</h2>

        <div className="modal-buttons">
          <button
            className="btn-green"
            onClick={() => {
              onSelect(true);
              onClose();
            }}
          >
            <img src={smileIcon} alt="Sí" />
          </button>

          <button
            className="btn-red"
            onClick={() => {
              onSelect(false);
              onClose();
            }}
          >
            <img src={anxiousIcon} alt="No" />
          </button>
        </div>

        <div className="modal-buttons-2">
          <button
            className="btn-clear"
            onClick={() => {
              onSelect(null);
              onClose();
            }}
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
