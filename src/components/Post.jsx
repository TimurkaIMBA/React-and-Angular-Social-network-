import { useState } from "react";
import Actions from "./Actions";
import { usePosts } from "../context/PostsContext";
import { useUser } from "../context/UserContext";

function Post({ author, title, text, onDelete, id, favorite, onToggleFavorite, image }) {
    const { addComment, deleteComment } = usePosts();
    const { userName } = useUser();
    const [commentText, setCommentText] = useState("");
    const comments = usePosts().posts.find(p => p.id === id)?.comments || [];

    function handleAddComment(e) {
        e.preventDefault();
        if (!commentText.trim()) return;
        addComment(id, userName, commentText.trim());
        setCommentText("");
    }

    return (
        <article className="post">
            <div className="post-head">
                <h2>{title}</h2>
                <span className="post-author">Автор: {author}</span>
            </div>

            <p className="post-text">{text}</p>

            {image && (
                <div className="post-image-box">
                    <img src={image} alt={title} className="post-image" />
                </div>
            )}

            <div className="post-footer">
                <Actions
                    postId={id}
                    favorite={favorite}
                    onToggleFavorite={onToggleFavorite}
                />
                {onDelete && (
                    <button
                        className="delete-button"
                        onClick={() => onDelete(id)}>
                        Удалить
                    </button>
                )}
            </div>

            <div className="comments-section">
                <h4 className="comments-title">
                    Комментарии ({comments.length})
                </h4>

                {comments.length > 0 && (
                    <div className="comments-list">
                        {comments.map(comment => (
                            <div className="comment" key={comment.id}>
                                <div className="comment-head">
                                    <strong>{comment.author}</strong>
                                    <span className="comment-date">
                                        {new Date(comment.date).toLocaleString("ru-RU")}
                                    </span>
                                </div>
                                <p className="comment-text">{comment.text}</p>
                                <button
                                    className="comment-delete-btn"
                                    onClick={() => deleteComment(id, comment.id)}
                                >
                                    Удалить
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                <form className="comment-form" onSubmit={handleAddComment}>
                    <input
                        type="text"
                        className="comment-input"
                        placeholder="Написать комментарий..."
                        value={commentText}
                        onChange={e => setCommentText(e.target.value)}
                    />
                    <button type="submit" className="comment-submit-btn">
                        Отправить
                    </button>
                </form>
            </div>
        </article>
    );
}

export default Post;