---
title: Our Blog
layout: list
---

# Latest Updates

Check out our latest articles below.

<div class="blog-list">
    {% for page in allPages %}
        {% if page.path.startsWith('blog/') %}
            <div class="blog-item">
                <h3><a href="{{ page.url }}">{{ page.title }}</a></h3>
                <small>{{ page.date }}</small>
            </div>
        {% endif %}
    {% endfor %}
</div>

<style>
.blog-list {
    margin-top: 2rem;
}
.blog-item {
    padding: 1.5rem;
    border-bottom: 1px solid var(--glass-border);
}
.blog-item a {
    color: var(--primary);
    text-decoration: none;
}
.blog-item small {
    color: var(--text-muted);
}
</style>
