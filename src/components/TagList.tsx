'use client';

interface TagListProps {
    tags: string[];
    selectedTag: string | null;
    onTagSelect: (tag: string | null) => void;
}

export function TagList({ tags, selectedTag, onTagSelect }: TagListProps) {
    return (
        <div className="flex flex-wrap gap-2">
            <button
                onClick={() => onTagSelect(null)}
                className={`px-3 py-1 text-sm font-medium rounded-full transition-colors ${selectedTag === null
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
            >
                All
            </button>
            {tags.map((tag) => (
                <button
                    key={tag}
                    onClick={() => onTagSelect(tag)}
                    className={`px-3 py-1 text-sm font-medium rounded-full transition-colors ${selectedTag === tag
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                >
                    {tag}
                </button>
            ))}
        </div>
    );
}

