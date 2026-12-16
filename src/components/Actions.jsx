import { useState, useEffect } from "react";

function Actions({ postId, favorite, onToggleFavorite }) {
    const [liked, setLiked] = useState(() => {
        return localStorage.getItem(`liked_${postId}`) === "true";
    });

    const [reposted, setReposted] = useState(() => {
        return localStorage.getItem(`reposted_${postId}`) === "true";
    });

    useEffect(() => {
        localStorage.setItem(`liked_${postId}`, liked);
    }, [liked, postId]);

    useEffect(() => {
        localStorage.setItem(`reposted_${postId}`, reposted);
    }, [reposted, postId]);

    function handleLike() {
        if (liked) return;
        setLiked(true);
    }

    function handleRepost() {
        if (reposted) return;
        setReposted(true);
    }

    return (
        <div className="actions">
            <button
                className={`action-btn like-btn ${liked ? "active" : ""}`}
                onClick={handleLike}
                disabled={liked}
                title={liked ? "Вы уже поставили лайк" : "Поставить лайк"}
            >
                {liked ? "❤️" : "🤍"} {liked ? 1 : 0}
            </button>

            <button
                className={`action-btn repost-btn ${reposted ? "active" : ""}`}
                onClick={handleRepost}
                disabled={reposted}
                title={reposted ? "Вы уже сделали репост" : "Сделать репост"}
            >
                🔁 {reposted ? 1 : 0}
            </button>

            <button
                className={`action-btn fav-btn ${favorite ? "active" : ""}`}
                onClick={() => onToggleFavorite(postId)}
                title={favorite ? "Убрать из избранного" : "Добавить в избранное"}
            >
                {favorite ? "★" : "☆"}
            </button>
        </div>
    );
}

export default Actions;