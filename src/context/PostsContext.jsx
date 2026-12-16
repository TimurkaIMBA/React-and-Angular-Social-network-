import { createContext, useContext, useEffect, useState } from "react";

const PostsContext = createContext();

export function PostsProvider({ children }) {
    const [posts, setPosts] = useState(() => {
        const savedPosts = localStorage.getItem("posts");
        if (savedPosts) {
            return JSON.parse(savedPosts);
        }
        return [
            {
                id: 1,
                author: 'Timur',
                title: 'Study React for frontend',
                text: "какой-то осмысленный текст",
                favorite: false,
                image: "",
                comments: []
            },
        ];
    });

    useEffect(() => {
        localStorage.setItem("posts", JSON.stringify(posts));
    }, [posts]);

    function toggleFavorite(id) {
        setPosts(posts.map(post =>
            post.id === id ? { ...post, favorite: !post.favorite } : post
        ));
    }

    function addComment(postId, author, text) {
        setPosts(posts.map(post =>
            post.id === postId
                ? {
                    ...post,
                    comments: [
                        ...(post.comments || []),
                        {
                            id: Date.now(),
                            author,
                            text,
                            date: new Date().toISOString()
                        }
                    ]
                }
                : post
        ));
    }

    function deleteComment(postId, commentId) {
        setPosts(posts.map(post =>
            post.id === postId
                ? {
                    ...post,
                    comments: (post.comments || []).filter(
                        comment => comment.id !== commentId
                    )
                }
                : post
        ));
    }

    return (
        <PostsContext.Provider value={{
            posts,
            setPosts,
            toggleFavorite,
            addComment,
            deleteComment
        }}>
            {children}
        </PostsContext.Provider>
    );
}

export function usePosts() {
    return useContext(PostsContext);
}