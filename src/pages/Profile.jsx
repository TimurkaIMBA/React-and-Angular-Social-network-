import { useState, useRef } from "react";
import ProfileCard from "../components/ProfileCard";
import Post from "../components/Post";
import { usePosts } from "../context/PostsContext";
import { useUser } from "../context/UserContext";

function Profile() {
    const { posts, setPosts, toggleFavorite } = usePosts();
    const [title, setTitle] = useState('');
    const [text, setText] = useState("");
    const [image, setImage] = useState("");
    const [error, setError] = useState("");
    const { userName } = useUser();
    const fileInputRef = useRef();

    function handleImageChange(event) {
        const file = event.target.files[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Выберите файл изображения");
            event.target.value = "";
            return;
        }
        if (file.size > 2 * 1024 * 1024) {
            setError("Размер изображения не должен превышать 2 МБ");
            event.target.value = "";
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            setImage(reader.result);
            setError("");
        };
        reader.onerror = () => {
            setError("Не удалось прочитать изображение");
        };
        reader.readAsDataURL(file);
    }

    function removeImage() {
        setImage("");
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }

    function addPost(event) {
        event.preventDefault();
        if (!title.trim() || !text.trim()) {
            setError("Заполните заголовок и текст");
            return;
        }

        const newPost = {
            id: Date.now(),
            title: title,
            text: text,
            author: userName,
            favorite: false,
            image: image || "",
            comments: []
        };

        setPosts([...posts, newPost]);
        setTitle("");
        setText("");
        setImage("");
        setError("");
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }

    function deletePost(id) {
        setPosts(posts.filter(post => post.id !== id));
    }

    function clearPosts() {
        setPosts([]);
    }

    return (
        <section>
            <h1>Мой профиль</h1>
            <ProfileCard />
            <div className="feed">
                <div className="feed-header">
                    <h2>Мои публикации</h2>
                    <button className="clear-button" onClick={clearPosts}>
                        Удалить все посты
                    </button>
                </div>

                <form className="post-form" onSubmit={addPost}>
                    {error && <p className="form-error">{error}</p>}
                    <div className="post-form-fields">
                        <input
                            id="post-input"
                            type="text"
                            placeholder="Заголовок"
                            value={title}
                            onChange={event => setTitle(event.target.value)}
                        />
                        <textarea
                            id="post-textarea"
                            placeholder="текст для поста"
                            value={text}
                            onChange={event => setText(event.target.value)}
                        />

                        <div className="image-upload">
                            <label className="image-upload-label" htmlFor="post-image">
                                🖼 Прикрепить картинку
                            </label>
                            <input
                                id="post-image"
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="image-upload-input"
                            />
                            {image && (
                                <div className="image-preview-box">
                                    <img src={image} alt="preview" className="image-preview" />
                                    <button
                                        type="button"
                                        className="remove-image-btn"
                                        onClick={removeImage}
                                    >
                                        ✕
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                    <button id="post-button" type="submit">
                        Опубликовать
                    </button>
                </form>

                {posts.length > 0 ? (
                    posts.map(post => (
                        <Post
                            key={post.id}
                            id={post.id}
                            author={post.author}
                            title={post.title}
                            text={post.text}
                            image={post.image}
                            favorite={post.favorite}
                            onToggleFavorite={toggleFavorite}
                            onDelete={deletePost}
                        />
                    ))
                ) : (
                    <p className="empty-message">Опубликуйте первый пост</p>
                )}
            </div>
        </section>
    );
}

export default Profile;