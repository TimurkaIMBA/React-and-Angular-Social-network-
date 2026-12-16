import { useState } from "react";
import Post from "../components/Post";
import { usePosts } from "../context/PostsContext";

function Home() {
    const { posts, toggleFavorite } = usePosts();
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    const filteredPosts = posts.filter(post => {
        const matchesSearch =
            post.title.toLowerCase().includes(search.toLowerCase()) ||
            post.text.toLowerCase().includes(search.toLowerCase()) ||
            post.author.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "all" || (filter === "favorite" && post.favorite);

        return matchesSearch && matchesFilter;
    });

    return (
        <section>
            <h1>Главная страница</h1>

            <div className="feed">
                <div className="feed-header">
                    <h2>Лента</h2>
                    <div className="feed-controls">
                        <input
                            className="search-input"
                            type="text"
                            placeholder="Поиск постов..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                        <div className="filter-buttons">
                            <button
                                className={`filter-btn ${filter === "all" ? "active" : ""}`}
                                onClick={() => setFilter("all")}
                            >
                                Все
                            </button>
                            <button
                                className={`filter-btn ${filter === "favorite" ? "active" : ""}`}
                                onClick={() => setFilter("favorite")}
                            >
                                ★ Избранные
                            </button>
                        </div>
                    </div>
                </div>

                {filteredPosts.length > 0 ? (
                    filteredPosts.map(post => (
                        <Post
                            key={post.id}
                            id={post.id}
                            author={post.author}
                            title={post.title}
                            text={post.text}
                            image={post.image}
                            favorite={post.favorite}
                            onToggleFavorite={toggleFavorite}
                        />
                    ))
                ) : (
                    <p className="empty-message">
                        {search || filter === "favorite"
                            ? "Ничего не найдено"
                            : "Пока нет публикаций"}
                    </p>
                )}
            </div>
        </section>
    );
}

export default Home;