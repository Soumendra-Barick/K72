import { Link } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="font-[font2] flex items-center justify-center gap-4">
      <p className="absolute lg:w-[20vw] w-64 lg:right-10 right-0 lg:bottom-40 bottom-25 font-[font1] lg:text-sm text-sm lg:leading-relaxed leading-tight">
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; K72 est une agence qui pense chaque action pour nourrir la marque.
        Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée
        l’étincelle pour générer de l’émotion. Pour assurer une relation
        honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui
        doit être fait.
      </p>
      <Link
        className="text-[6vw] hover:border-[#D3FD50] hover:text-[#D3FD50] leading-[6vw] border-2 border-white rounded-full px-5 pt-3 uppercase"
        to="/projects"
      >
        Projects
      </Link>
      <Link
        className="text-[6vw] hover:border-[#D3FD50] hover:text-[#D3FD50] leading-[6vw] border-2 border-white rounded-full px-5 pt-3 uppercase"
        to="/agence"
      >
        Agence
      </Link>
    </div>
  );
};

export default HomeBottomText;
