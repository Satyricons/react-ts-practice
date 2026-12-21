import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function NotFoundPage() {
  const navigate = useNavigate();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="not-found">
      <div className="not-found__stars" />
      <div className="not-found__content">
        <div
          className="not-found__glitch-wrapper"
          style={{
            transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
          }}
        >
          <h1 className="not-found__code" data-text="404">
            404
          </h1>
        </div>

        <div className="not-found__astronaut">
          <div className="not-found__planet" />
          <div className="not-found__orbit">
            <div className="not-found__satellite" />
          </div>
        </div>

        <h2 className="not-found__title">Страница потерялась в космосе</h2>
        <p className="not-found__subtitle">
          Похоже, вы свернули не туда. Эта страница либо удалена, либо никогда не существовала.
        </p>

        <div className="not-found__actions">
          <Link to="/?page=1" className="not-found__btn not-found__btn--primary">
            <span>🏠</span> На главную
          </Link>
          <button
            type="button"
            className="not-found__btn not-found__btn--ghost"
            onClick={() => navigate(-1)}
          >
            <span>←</span> Назад
          </button>
        </div>

        <div className="not-found__footer">
          <span className="not-found__hint">
            Код ошибки: <code>ERR_PAGE_NOT_FOUND</code>
          </span>
        </div>
      </div>
    </div>
  );
}
