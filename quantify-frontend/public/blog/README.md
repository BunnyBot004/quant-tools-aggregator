# Developer Blog

This folder contains markdown files for the Quantify developer blog.

## How to Add a New Blog Post

### Step 1: Create a markdown file

Create a new `.md` file in this folder:

```
/public/blog/your-post-name.md
```

### Step 2: Write your post

Use standard markdown syntax:

```markdown
# Your Post Title

Your content here...

## Subheading

- Bullet points
- Work great

### Code examples
\```javascript
    const example = "code blocks work too!";
\```

[Links work](https://example.com)

> Blockquotes also work
```

### Step 3: Register the post
Open `src/components/DevBlog.tsx` and add your post to the `BLOG_POSTS` array:

```typescript
const BLOG_POSTS: BlogPost[] = [
  {
    id: '2', // Increment the ID
    title: 'Your Post Title',
    date: '2026-01-15', // YYYY-MM-DD format
    filename: 'your-post-name.md',
  },
  // ... existing posts
];
```

### Step 4: Refresh the page

The blog will automatically load and display your new post!

## Markdown Features Supported

- **Headers** (`#`, `##`, `###`)
- **Bold** (`**text**`)
- *Italic* (`*text*`)
- [Links](#) (`[text](url)`)
- Lists (ordered and unordered)
- Code blocks (with syntax highlighting)
- Blockquotes
- Tables
- And more! (GitHub Flavored Markdown)

## Tips

- Keep posts concise and scannable
- Use headers to organize content
- Add code examples for technical posts
- Link to relevant resources
- Use dates in YYYY-MM-DD format for sorting
