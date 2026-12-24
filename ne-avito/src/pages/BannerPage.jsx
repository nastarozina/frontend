import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import HorizontalPhotoGallery from "../components/HorizontalPhotoGallery";
import "./styles/BannerPage.css";
import { BANNER_API } from "../constants";
import { useAuth } from "react-oidc-context";

export default function BannerPage() {
    const auth = useAuth();
    const isAuthenticated = auth.isAuthenticated;

    const { bannerId } = useParams();
    const navigate = useNavigate();
    const [banner, setBanner] = useState(null);
    const [isNotFound, setIsNotFound] = useState(false);

    useEffect(() => {
      setBanner(null);
      setIsNotFound(false);
      fetch(`${BANNER_API}/${bannerId}`)
        .then((response) => {
          if (response.status == 404) {
            setIsNotFound(true);
            return null;
          }
          return response.json();
        })
        .then((data) => {
          setBanner(data);
        })
        .catch((error) => console.error("Ошибка загрузки:", error));
    }, [bannerId]);

    if (isNotFound) {
      return <h1>Страница не найдена (404)</h1>;
    }

    if (!banner) {
        return <div>Загрузка...</div>;
    }

    // Функция для перехода в чат
    const handleOpenChat = () => {
        const params = new URLSearchParams();
        params.set("userId", banner.ownerId);
        navigate(`/chats?${params.toString()}`);
    };

    const handleOpenEditPage = () => {
        navigate(`/editBanner/${banner.id}`);
    };

    return (
      <div className="banner-page">
        <div className="path">
          <Link to={`/`}>Главная</Link>
          {banner.categories.map((category) => (
            <div key={category.id}>
              <span> {` > `} </span>
              <Link to={`/?categoryId=${category.id}`}>{category.name}</Link>
            </div>
          ))}
        </div>
        <div className="banner-block">
          <HorizontalPhotoGallery photos={banner.images} />
          <div className="text-block">
            <h2>{banner.name}</h2>

            {isAuthenticated &&
              (auth.user?.profile?.sub !== banner.ownerId ? (
                <button className="btn-style-1" onClick={handleOpenChat}>
                  Написать пользователю
                </button>
              ) : (
                <button className="btn-style-1" onClick={handleOpenEditPage}>
                  Редактировать объявление
                </button>
              ))}

            <h3>Описание</h3>
            <p>{banner.description}</p>
          </div>
        </div>
      </div>
    );
}