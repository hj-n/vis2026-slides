---
theme: ./theme
layout: cover
info: false
routerMode: hash
fonts:
  sans: Arial
  local: Arial
download: false
transition: none
title: Visualization Autocomplete
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
lineNumbers: false
selectable: true

# 표지 디자인 — 여기 숫자만 바꾸면 됩니다.
themeConfig:
  h2-size: 30px
  h3-size: 18px
  h3-weight: 400
  quote-size: 27px
  slide-padding-x: 50px
  slide-padding-top: 20px
  slide-padding-bottom: 44px
  list-indent: 0.5em
  list-marker-gap: 0.15em
  cover-header-size: 18px
  cover-header-gap: 3px
  cover-header-letter-spacing: -0.012em
  cover-title-size: 50px
  cover-subtitle-size: 24px
  cover-title-gap: -10px
  cover-author-size: 14px
  cover-author-gap: 18px

  # AuthorProfiles 기본값 — 컴포넌트에서 개별 지정하면 그 값이 우선합니다.
  authorProfiles:
    layout: row
    columns: 3
    imageSize: 120px
    cardWidth: 135px
    gap: 20px
    marginTop: 20px
    outerAlign: left
    innerAlign: center
    nameSize: 16px
    affiliationSize: 11px
---

<!--
저자 프로필 예시:

<AuthorProfiles
  :authors="[
    { image: '/authors/name.jpg', name: 'Name', affiliation: 'Affiliation' },
  ]"
/>
-->

<!--
페이지별 마진: 해당 슬라이드 frontmatter에 아래처럼 필요한 값만 추가하세요.
marginX: 70px
marginTop: 30px
marginBottom: 50px

지원 값: margin, marginX, marginY, marginTop, marginRight, marginBottom, marginLeft
숫자는 px로 처리되며, 4rem 같은 CSS 단위 문자열도 사용할 수 있습니다.
-->

## IEEE TVCG (Proc. VIS 2026)

# Visualization Autocomplete

Visualization Authoring via Stepwise Design Recommendations

<AuthorProfiles
  :authors="[
    {
      image: '/figs/authors/hj.png',
      name: '<b>Hyeon Jeon</b>',
      affiliation: 'Aarhus University',
    },
    {
      image: '/figs/authors/sbshin.jpg',
      name: 'Sungbok Shin',
      affiliation: 'Sogang University',
    },
		{
		  image: '/figs/authors/elm.jpg',
			name: 'Niklas Elmqvist',
			affiliation: 'Aarhus University'
		}
  ]"
/>

<!--
Hello, this is Hyeon, thanks for having me here. 

In this presentation, I'll share our research "visualization autocomplete", which is done by me, Sungbok Shin from Sogang University, and my advisor Niklas Elmqvist. 

The purpose of this presentation is to share the new paradigm of chart authoring, which we call, of course, "Visualization Autocomplete". Okay, so let's start.
-->

---
layout: source
title: ChartAuthoringTools
clicks: 1
sourceSlide: 39
---

<Source39 />

<!--
So let's first think about available tools to design charts.

There is Excel, there are business intelligence tools like Tableau, charting libraries like matplotlib and ggplot, and also ChatGPT. 

[클릭]

Here, my question is that, despite the existence of all these tools, is it actually easy for people to create the visualization they want?
-->

---
layout: source
title: OfficeWorkersChartAuthoring
clicks: 1
sourceSlide: 40
---

<Source40 />

<!--
And actually the answer is no, and this example shows why.
So, this chart is actually made by my wife in her daily work. I anonymized the chart to just not to reveal data from her company. She's seating somewhere in this room, watching this presentation, so I have to be very be careful about saying something about this chart. 

So, anyway, the charts looks really good, right? I'm not saying because the chart is made by my wife. The charts has many visual elements, annotaions, labels, and highlights. so its quite a fancy chart.

But here's how it was made. [클릭]These elements were positioned by hand manually in PowerPoint. Click, drag, move something a little, and adjust it again. Etc.
And that's a lot of labor to make a single chart.

But my wife, anyway, made the chart the way she wanted. And that tells us something about what people really need.
-->

---
layout: source
title: OfficeWorkersLessons
clicks: 0
sourceSlide: 41
---

<Source41 />

<!--
They want to keep control over the design. They don't just want any kind of chart; they want a chart that expresses what they have in mind.

and That's what I mean by agency here.

But tools that give them a lot of flexibility, like charting libraries, can be difficult to approach. They have low approachability, and it made people just manually fine-tune everything using PowerPoint.
-->

---
layout: source
title: AuthoringAgencyApproachability
clicks: 4
sourceSlide: 42
---

<Source42 />

<!--
Let's look at exisiting tools along those two dimensions: approachability and agency.

[클릭 1 Excel]

Excel is easy to get started with. You select your data and get a chart. But customizing it can become difficult.

[클릭 2 Charting libraries]

Charting libraries let you customize almost anything, but you need to learn their syntax and semantics.

[클릭 3 BI tools]

Tableau, and other BI tools, offers more interactive options, but also more features to learn.

[클릭 4 LLMs]

Language models let you ask for changes in your own words.

But there's a catch: you can customize only what you can describe. And describing exactly what you want is often the difficult part.
-->

---
layout: source
title: AuthoringAgencyGoal
clicks: 0
sourceSlide: 43
---

<Source43 />

<!--
And here, my goal, actually, the goal of visualization autocomplete, is to get both high agency and approahcability in building charts. 

So, before we explain how visualization autocomplete achieves this goal, let's revisit the common paradigm of authoring charts,
-->

---
layout: source
title: IntentTranslationAuthoring
clicks: 1
sourceSlide: 45
---

<Source45 />

<!--
which is mostly based on LLMs and natural language interface.

You may say, “I want a chart like this, with these variables, arranged in this way.” The model takes that intent and translates it into a visualization.

[클릭으로 intent 설명의 어려움 공개]

But as I said right before, even if you have something in mind, putting it into words can be difficult. You might have some sort of design in your head, but translating that intent into natural language is another problem.
-->

---
layout: source
title: VisualizationAutocompletionModel
clicks: 1
sourceSlide: 46
---

<Source46 />

<!--
So, to address this problem, we propose a new chart authoring paradigm called visualization autocomplete. 

Here, we change the role of the system.

Instead of waiting for the user to describe everything, the system looks at the current design and predicts what users might want to do next.

So the system analyze current design and recommends possible next actions.
[클릭]
The user only needs to select a recommendation that matches their intent.
-->

---
layout: source
title: AutocompletionSequence
clicks: 0
sourceSlide: 47
---

<Source47 />

<!--
and here's how it works. 
For each iteration, the system recommends action and the resulting chart design, and users only have to select one of them for each iteration. 


At each step, they a just ask, “Does this look like what I wanted?” And they keep going until they're happy with the chart.

Here, the rationale is simple: it's hard to design something from scratch, but much easier to look at a design and evaluate it.

And let's see whether this paradigm was really effective.
-->


---
layout: source
title: AutocompleteUserStudy
clicks: 0
sourceSlide: 51
---

<Source51 />

<!--
So what we did is that, we evaluated visualization autocomplete by asking novice designers to create charts, and again asking visualization experts to rate the quality of these charts.

We compare visualization autocomplete againsts tools like ChatGPT and Excel, and the result was quite interesting.
-->

---
layout: source
title: AutocompleteQualityResults
clicks: 2
sourceSlide: 52
---

<Source52 />

<!--
For simple charts, which means that the charts had two variables, Visualization Autocomplete and the language-model condition performed similarly.
[클릭 1 complex 결과 공개]

But for more complex charts, with four variables, the difference became more apparent.
[클릭 2 VisAuto와 LLM 차이 강조]

The charts people made with Visualization Autocomplete received higher ratings.

And we found that this is because of efficiency and iteration. 
When using LLMs, people had to wait one or two minutes to get the results, so people did not want to make iteration though it is importnat for high-quality charts.
-->

---
layout: source
title: Live Demo
clicks: 0
---

<AutocompleteDemo />

<!--
and now, instead of looking at my boring presentation, let's go into exciting demo. I'll also give you ten seconds to access to the link.
-->

---
layout: source
title: My talks at VIS 2026
clicks: 0
---

<VisClosing />

---
layout: source
title: Hyeon's website and ggaction
clicks: 0
---

<ProjectLinks />

<!--
Hyeon's website: https://hyeonjeon.com/
ggaction official website: https://ggaction.github.io/ggaction/
-->

