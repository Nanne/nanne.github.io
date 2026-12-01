---
layout: page
title: Teaching
permalink: /teaching/
---

<ul class="course-list">
{%- for c in site.data.teaching.courses %}
  <li>
    <div class="course-name">{% if c.url %}<a href="{{ c.url }}">{{ c.name }}</a>{% else %}{{ c.name }}{% endif %}</div>
    <div class="course-meta">{{ c.programme }}, {{ c.institution }} ({{ c.years }})</div>
  </li>
{%- endfor %}
</ul>

## Thesis supervision

I supervise BSc and MSc theses on topics related to my research. Below are some directions I'm particularly interested in; your own ideas in this space are welcome too. See [working with me](/join/) for how to get in touch.

<ul class="topic-list">
{%- for t in site.data.teaching.thesis_topics %}
  <li>
    <div class="topic-title">{{ t.title }}{% if t.level %}<span class="topic-level">{{ t.level }}</span>{% endif %}</div>
    <div class="topic-desc">{{ t.description | markdownify }}</div>
  </li>
{%- endfor %}
</ul>
