'use client';

import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

interface LikeButtonProps {
    slug: string;
}

export function LikeButton({ slug }: LikeButtonProps) {
    const [likes, setLikes] = useState<number>(0);
    const [hasLiked, setHasLiked] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        // Fetch current likes
        fetch(`/api/likes?slug=${slug}`)
            .then((res) => res.json())
            .then((data) => {
                setLikes(data.likes || 0);
            })
            .catch((error) => {
                console.error('Error fetching likes:', error);
            });

        // Check if user has already liked this post
        const likedPosts = JSON.parse(localStorage.getItem('likedPosts') || '[]');
        setHasLiked(likedPosts.includes(slug));
    }, [slug]);

    const handleLike = async () => {
        if (hasLiked || isLoading) return;

        setIsLoading(true);

        try {
            const response = await fetch('/api/likes', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ slug }),
            });

            if (response.ok) {
                const data = await response.json();
                setLikes(data.likes);
                setHasLiked(true);

                // Store in localStorage
                const likedPosts = JSON.parse(localStorage.getItem('likedPosts') || '[]');
                likedPosts.push(slug);
                localStorage.setItem('likedPosts', JSON.stringify(likedPosts));
            }
        } catch (error) {
            console.error('Error liking post:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <button
            onClick={handleLike}
            disabled={hasLiked || isLoading}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors ${hasLiked
                    ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 cursor-default'
                    : 'bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
        >
            <Heart
                className={`h-5 w-5 ${hasLiked ? 'fill-current' : ''}`}
            />
            <span className="font-medium">{likes}</span>
        </button>
    );
}

