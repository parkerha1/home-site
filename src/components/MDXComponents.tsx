import { ComponentPropsWithoutRef } from 'react';

export const MDXComponents = {
    h1: (props: ComponentPropsWithoutRef<'h1'>) => (
        <h1 className="text-4xl font-bold mt-8 mb-4 text-gray-900 dark:text-white" {...props} />
    ),
    h2: (props: ComponentPropsWithoutRef<'h2'>) => (
        <h2 className="text-3xl font-bold mt-8 mb-4 text-gray-900 dark:text-white" {...props} />
    ),
    h3: (props: ComponentPropsWithoutRef<'h3'>) => (
        <h3 className="text-2xl font-semibold mt-6 mb-3 text-gray-900 dark:text-white" {...props} />
    ),
    p: (props: ComponentPropsWithoutRef<'p'>) => (
        <p className="mb-4 leading-7 text-gray-700 dark:text-gray-300" {...props} />
    ),
    a: (props: ComponentPropsWithoutRef<'a'>) => (
        <a
            className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
            target={props.href?.startsWith('http') ? '_blank' : undefined}
            rel={props.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
            {...props}
        />
    ),
    ul: (props: ComponentPropsWithoutRef<'ul'>) => (
        <ul className="list-disc list-inside mb-4 space-y-2 text-gray-700 dark:text-gray-300" {...props} />
    ),
    ol: (props: ComponentPropsWithoutRef<'ol'>) => (
        <ol className="list-decimal list-inside mb-4 space-y-2 text-gray-700 dark:text-gray-300" {...props} />
    ),
    li: (props: ComponentPropsWithoutRef<'li'>) => (
        <li className="leading-7" {...props} />
    ),
    code: (props: ComponentPropsWithoutRef<'code'>) => {
        const { className, ...rest } = props;
        const isInline = !className;

        if (isInline) {
            return (
                <code
                    className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-1.5 py-0.5 rounded text-sm font-mono"
                    {...rest}
                />
            );
        }

        return (
            <code
                className={`block bg-gray-900 dark:bg-gray-950 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm font-mono my-4 ${className}`}
                {...rest}
            />
        );
    },
    pre: (props: ComponentPropsWithoutRef<'pre'>) => (
        <pre className="bg-gray-900 dark:bg-gray-950 text-gray-100 p-4 rounded-lg overflow-x-auto my-4" {...props} />
    ),
    blockquote: (props: ComponentPropsWithoutRef<'blockquote'>) => (
        <blockquote
            className="border-l-4 border-gray-300 dark:border-gray-600 pl-4 italic my-4 text-gray-600 dark:text-gray-400"
            {...props}
        />
    ),
    hr: (props: ComponentPropsWithoutRef<'hr'>) => (
        <hr className="my-8 border-gray-300 dark:border-gray-700" {...props} />
    ),
    strong: (props: ComponentPropsWithoutRef<'strong'>) => (
        <strong className="font-semibold text-gray-900 dark:text-white" {...props} />
    ),
};

