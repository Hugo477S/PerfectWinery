import "./Bouton.css";

function Bouton({ children, forme = "rectangle", onClick }) { // Valeur par défaut pour la forme
  return (
    <button className={`bouton bouton-${forme}`} onClick={onClick}>
      {children}
    </button>
  );
}

export default Bouton;