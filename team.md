---
layout: page
title: Team
permalink: /team/
---

<p class="callout">Interested in joining? Please read <a href="/join/">working with me</a> before getting in touch.</p>

{% assign sections = "postdocs:Postdocs,phd:PhD students,visiting:Visiting PhD students,alumni:Alumni" | split: "," %}
{% for s in sections %}
{% assign kv = s | split: ":" %}{% assign key = kv[0] %}{% assign label = kv[1] %}
{% assign members = site.data.team[key] %}
{% if members.size > 0 %}
<h2>{{ label }}</h2>
<ul class="pub-list {{ key }}">
  {%- for m in members %}
  {% include member.html member=m %}
  {%- endfor %}
</ul>
{% endif %}
{% endfor %}
