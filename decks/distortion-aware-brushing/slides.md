---
theme: ../visualization-autocomplete/theme
layout: brushing-cover
info: false
routerMode: hash
fonts:
  sans: Arial
  local: Arial
download: false
transition: none
title: Distortion-aware Brushing
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
lineNumbers: false
selectable: true
themeConfig:
  cover-header-size: 18px
  cover-header-gap: 3px
  cover-header-letter-spacing: -0.012em
  cover-title-size: 42px
  cover-subtitle-size: 28px
  cover-title-gap: -10px
  cover-author-size: 14px
  cover-author-gap: 18px
  authorProfiles:
    layout: row
    columns: 7
    imageSize: 88px
    cardWidth: 110px
    gap: 8px
    marginTop: 28px
    outerAlign: left
    innerAlign: center
    nameSize: 12px
    affiliationSize: 10px
---

## IEEE TVCG

# Distortion-aware Brushing

for Reliable Cluster Analysis in Multidimensional Projections

<AuthorProfiles
  :authors="[
    {
      image: '/figs/authors/hj.png',
      name: '<b>Hyeon Jeon</b>',
      affiliation: 'Aarhus University',
    },
    {
      image: '/figs/authors/dab-michael-aupetit.png',
      name: 'Michaël Aupetit',
      affiliation: 'EPITA',
    },
    {
      image: '/figs/authors/dab-soohyun-lee.png',
      name: 'Soohyun Lee',
      affiliation: 'Seoul National University',
    },
    {
      image: '/figs/authors/dab-kwon-ko.png',
      name: 'Kwon Ko',
      affiliation: 'Stanford University',
    },
    {
      image: '/figs/authors/dab-youngtaek-kim.png',
      name: 'Youngtaek Kim',
      affiliation: 'Samsung Electronics',
    },
    {
      image: '/figs/authors/dab-ghulam-quadri.png',
      name: 'Ghulam Jilani Quadri',
      affiliation: 'University of Oklahoma',
    },
    {
      image: '/figs/authors/dab-jinwook-seo.png',
      name: 'Jinwook Seo',
      affiliation: 'Seoul National University',
    },
  ]"
/>

<!--
Hi, everyone, this is Hyeon. I'm a postdoctoral researcher at Aarhus University.

Today, I'll present our TVCG paper Distortion-aware brushing, which I wrote when I was a Ph.D. student, co-authored by many colleagues and my Ph.D. advisor, Jinwook Seo.

So, the talk is about a new brushing technique that overcomes the limitations of conventional brushing and works well across multidimensional data. So, Let's start.
-->

---
layout: source
title: DimensionalityReductionFocus
clicks: 0
sourceSlide: 18
---

<SnuSlide :source-page="18" />

<!--
and here, I'm quite certain that you'll be curious about what multidimensional data is and what the challenge is.

So, for a brief description of multidimensional data, think of a dataset describing people: we need their height, weight, education level, and other attributes. Each attribute is a column, or dimension, so a dataset describing a group of people becomes multidimensional.

But the problem is that, our display only has just two axes: x and y. 
Thus, we need to do something to visualize multidimensional data.

A widely used approach is dimensionality reduction. The purpose of dimensionality reduction here is to map multidimensional data into a 2D screen, where the original structure of the multidimensional data is maintained in the projection.
-->

---
layout: source
title: InformationLossIntroduction
clicks: 0
sourceSlide: 19
---

<SnuSlide :source-page="19" />

<!--
But the problem here is that, in dimensionality reduction, we cannot totally avoid information loss.

So this globe example can help. There is a 3D globe, and there exists many ways to project this globe in 2D. Here, you can see that even this three-dimensional surface can't be flattened into a map while preserving all of its geometry. So what happens for multidimensional data, where we have hundreds or thousands of dimensions?

The information loss is inevitable and avoiding it is impossible.
So throughout past years, I proposed technical solutions to mitigate this information loss.
-->

---
layout: source
title: WhyOverreliance
clicks: 0
sourceSlide: 20
---

<SnuSlide :source-page="20" />

<!--
For example, I improve existing dimensionality reudction techniques to make it better preserve the original multidimensional data,
-->

---
layout: source
title: WhyCherryPicking
clicks: 0
sourceSlide: 21
---

<SnuSlide :source-page="21" />

<!--
and also accelerate the process of optimizng hyperparameters, thereby making it eaiser for analysts to obtain projections that well depicts the original data in short amount of time. 

However, despite all these technical solutions,
-->

---
layout: source
title: InevitableInformationLoss
clicks: 0
sourceSlide: 23
---

<SnuSlide :source-page="23" />

<!--
there exists one fundamental problem.

the problem is that novice analysts are actually not aware of these inevitable information loss in multidimensional data visualization. 

For reliable analysis, people need to account for that distortion, or information loss, but actually people do not care about it, and it makes the analysis with dimensionality reduction projections unreliable.
-->

---
layout: source
title: IntelligentBrushingMitigatesLoss
clicks: 0
sourceSlide: 24
---

<SnuSlide :source-page="24" />

<!--
So, my approach here to mitigate this problem was to make an interaction with the multidimensional visualization more intelligent, so that even in cases where people are not aware of information loss, the system can instead be aware of it and fix it. 

So let's see what I did.
-->

---
layout: source
title: SemanticBrushingQuestion
clicks: 0
sourceSlide: 25
---

<SnuSlide :source-page="25" />

<!--
As we can see in the title, the interaction that I've focused on is brushing, which is one of the most fundamental interactions in visual analytics. 
But here, conventional brushing is not good for multidimensional data analysis.  

So here, we have housing data from California. The map shows location, while the other views show multidimensional attributes such as income and house value.

Suppose I want to find a group of places with similar characteristics across these attributes, which means that I aim to find multidimensional clusters, and see how these clusters are distributed across the map.

With this ordinary brush, I can select points that are close together on the map. But being geographically close doesn't necessarily mean being similar in multidimensional space. 
So I can select a group that is geographically clustered in two dimensions, but I cannot find a group that is well clustered and meaningful in the original multidimensional space.
-->

---
layout: source
title: IntelligentBrushingSolution
clicks: 0
sourceSlide: 26
---

<SnuSlide :source-page="26" />

<!--
and to address this problem, I propose Distortion-aware Brushing.

In distortion-aware brushing,  as users starts brushing, the system continuously analyzes the underlying multidimensional data instead of the user and recommends which points to select next to form a multidimensional cluster.

The user can then just accept the recommendations that match their intent. And Here's how it works.
-->

---
layout: source
title: BrushingInspectProjection
clicks: 0
sourceSlide: 27
---

<SnuSlide :source-page="27" />

<!--
First, the user looks at the visualization and identifies a region they want to investigate.

Then,
-->

---
layout: source
title: BrushingFindStart
clicks: 0
sourceSlide: 28
---

<SnuSlide :source-page="28" />

<!--
They move the brush to that region, hovering over some points.

Now you can see that the points are highlighted based on their similarity to the hovered points; if they are closer in the multidimensional space, they will have high opacity.
-->

---
layout: source
title: BrushingConstructLens
clicks: 0
sourceSlide: 29
---

<SnuSlide :source-page="29" />

<!--
Then, the system now constructs a lens around the starting points.

This is something like a magic lens that allows us to see multidimensional relationships. After the lens is constructed,
-->

---
layout: source
title: BrushingRelocatePoints
clicks: 0
sourceSlide: 30
---

<SnuSlide :source-page="30" />

<!--
points that are similar to the hovered points in the multidimensional space comes closer, and points that are dissimilar are kicked out. This allows users to have multidimensional clusters also clustered in the 2D space. 

And remaining things is easy.
-->

---
layout: source
title: BrushingStartSelection
clicks: 0
sourceSlide: 31
---

<SnuSlide :source-page="31" />

<!--
The user can now press the mouse button and start brushing, and as they proceed the brushing,
-->

---
layout: source
title: BrushingUpdateLens
clicks: 0
sourceSlide: 32
---

<SnuSlide :source-page="32" />

<!--
the system updates the lens accordingly, so that
-->

---
layout: source
title: BrushingContinueSelection
clicks: 0
sourceSlide: 33
---

<SnuSlide :source-page="33" />

<!--
users can build up a cluster that stays together in the multidimensional data, even if it wasn't apparent in the original view, and
-->

---
layout: source
title: BrushingConfirmCluster
clicks: 0
sourceSlide: 34
---

<SnuSlide :source-page="34" />

<!--
Finally, they can release the mouse button to confirm the selection.

That's the whole interaction, and let me show you the effectiveness of the system.
-->

---
layout: source
title: MnistUserStudy
clicks: 0
sourceSlide: 36
---

<SnuSlide :source-page="36" />

<!--
I evaluated whether Distortion-aware brushing actually helps people select multidimensional clusters more accurately.

We compared it against existing brushing techniques, where the task was to extract multidimensional clusters from the projection with distortions or information loss. and the results were quite interesting.
-->

---
layout: source
title: DistortionBrushingResults
clicks: 1
sourceSlide: 37
---

<SnuSlide :source-page="37" />

<!--
When distortion was low, which means that there is a small amount of information loss, all the techniques performed similarly good. 

But when distortion was high, which means that the projection has a large amount of information loss, the other techniques lost accuracy, while Distortion-aware Brushing remained to be most accurate.
-->


---
layout: source
title: CaliforniaDabDemo
clicks: 0
sourceSlide: 35
---

<SnuSlide :source-page="35" />

<!--
So let's see how distortion-aware brushing truly helps multidimensional data analysis, again with the California housing dataset.

Let's start around San Francisco and San Jose. Suppose I'm interested in places with urban housing characteristics.

When I move the brush here, notice that some points from around Los Angeles come closer. They're far away geographically, but similar across the attributes we're using.

I can include those points in the same group.
Now let's start another brush in a more rural area.

We get a different group. We can compare the distributions: for example, the income and house values in the first group are higher than in this second group.

So we're identifying and comparing groups across multiple attributes, rather than just drawing a boundary around neighboring places on the map.
-->

---
layout: source
title: Use Distortion-aware Brushing in your projects
clicks: 0
---

<DabProject />

<!--
And the good news here is that Distortion-aware brushing is available online as an open-source. 

Please feel free to add Distortion-aware brushing in your projects, and I'd like to provide any help doing that.
-->

---
layout: source
title: My talks at VIS 2026
clicks: 0
---

<VisClosing />

<!--
Okay, so, this is the end of the presentation, and again, the good news is that, if you liked my presentation, there is still three more chances for you to watch it again. I have four full paper presentations this year, and this is just the beginning.

and another thing I'd like to mention is that, I'm currently on the job market and looking for a faculty position worldwide. Please feel free to reach out to me if you have any opportunities.
-->
