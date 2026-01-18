/**
 * DevBlog Component
 * Displays developer blog posts from markdown files
 */

import React, { useState, useEffect } from 'react';
import { Box, Typography, Divider } from '@mui/material';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface BlogPost {
  id: string;
  title: string;
  date: string;
  filename: string;
  content?: string;
}

// List your blog posts here
// Add new posts by creating .md files in /public/blog/ and adding them to this array
const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Welcome to Quantify',
    date: '2026-01-06',
    filename: 'welcome.md',
  },
  // Add more blog posts here as you create .md files
];

export default function DevBlog() {
  const [posts, setPosts] = useState<BlogPost[]>(BLOG_POSTS);
  const [loadedPosts, setLoadedPosts] = useState<Map<string, string>>(new Map());

  // Load markdown content for each post
  useEffect(() => {
    posts.forEach(async (post) => {
      if (!loadedPosts.has(post.id)) {
        try {
          const response = await fetch(`/blog/${post.filename}`);
          const content = await response.text();
          setLoadedPosts((prev) => new Map(prev).set(post.id, content));
        } catch (error) {
          console.error(`Failed to load blog post: ${post.filename}`, error);
          setLoadedPosts((prev) => new Map(prev).set(post.id, `*Failed to load post*`));
        }
      }
    });
  }, [posts]);

  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        p: { xs: 3, md: 5 },
      }}
    >
      {/* Header */}
      <Typography
        variant="h4"
        sx={{
          color: '#eee',
          fontWeight: 700,
          mb: 1,
        }}
      >
        Developer Blog
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: '#888',
          mb: 4,
        }}
      >
        Updates, insights, and technical notes
      </Typography>

      {/* Blog Posts */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {posts.map((post) => {
          const content = loadedPosts.get(post.id);

          return (
            <Box key={post.id}>
              {/* Post Header */}
              <Typography
                variant="h5"
                sx={{
                  color: '#00bfff',
                  fontWeight: 600,
                  mb: 0.5,
                }}
              >
                {post.title}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: '#666',
                  display: 'block',
                  mb: 2,
                }}
              >
                {new Date(post.date).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </Typography>

              {/* Post Content (Markdown) */}
              {content ? (
                <Box
                  sx={{
                    color: '#ccc',
                    maxWidth: '100%',
                    '& p': {
                      mb: 2,
                      lineHeight: 1.7,
                    },
                    '& h1, & h2, & h3': {
                      color: '#eee',
                      mt: 3,
                      mb: 1.5,
                    },
                    '& h1': { fontSize: '1.75rem' },
                    '& h2': { fontSize: '1.5rem' },
                    '& h3': { fontSize: '1.25rem' },
                    '& ul, & ol': {
                      pl: 2.5,
                      mb: 2,
                    },
                    '& li': {
                      mb: 0.5,
                    },
                    '& code': {
                      backgroundColor: '#1a1a1a',
                      color: '#00bfff',
                      px: 0.75,
                      py: 0.25,
                      borderRadius: 0.5,
                      fontSize: '0.9em',
                    },
                    '& pre': {
                      backgroundColor: '#1a1a1a',
                      p: 2,
                      borderRadius: 1,
                      overflow: 'auto',
                      mb: 2,
                    },
                    '& pre code': {
                      backgroundColor: 'transparent',
                      px: 0,
                      py: 0,
                    },
                    '& a': {
                      color: '#00bfff',
                      textDecoration: 'none',
                      '&:hover': {
                        textDecoration: 'underline',
                      },
                    },
                    '& blockquote': {
                      borderLeft: '3px solid #00bfff',
                      pl: 2,
                      ml: 0,
                      color: '#aaa',
                      fontStyle: 'italic',
                    },
                  }}
                >
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {content}
                  </ReactMarkdown>
                </Box>
              ) : (
                <Typography variant="body2" sx={{ color: '#666' }}>
                  Loading...
                </Typography>
              )}

              <Divider sx={{ mt: 4, borderColor: '#333' }} />
            </Box>
          );
        })}
      </Box>

      {/* Footer */}
      <Typography
        variant="caption"
        sx={{
          display: 'block',
          mt: 4,
          pt: 2,
          borderTop: '1px solid #333',
          color: '#555',
          textAlign: 'center',
        }}
      >
        Add new posts by editing src/components/DevBlog.tsx
      </Typography>
    </Box>
  );
}
