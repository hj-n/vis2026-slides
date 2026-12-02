---
theme: ../visualization-autocomplete/theme
layout: umato-cover
info: false
routerMode: hash
fonts:
  sans: Arial
  local: Arial
download: false
transition: none
title: UMATO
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
    columns: 8
    imageSize: 80px
    cardWidth: 110px
    gap: 8px
    marginTop: 28px
    outerAlign: left
    innerAlign: center
    nameSize: 14px
    affiliationSize: 10px
---

## IEEE TVCG

# UMATO

Bridging Local and Global Structures for Reliable Visual Analytics with Dimensionality Reduction

<AuthorProfiles
  :authors='[
    {
        "image": "/figs/authors/hj.png",
        "name": "<b>Hyeon Jeon</b>",
        "affiliation": ["Aarhus", "University"]
    },
    {
        "image": "/figs/authors/kwon-ko.png",
        "name": "Kwon Ko",
        "affiliation": ["Stanford", "University"]
    },
    {
        "image": "/figs/authors/soohyun-lee.png",
        "name": "Soohyun Lee",
        "affiliation": ["Seoul National", "University"]
    },
    {
        "image": "/figs/authors/jake-hyun.png",
        "name": "Jake Hyun",
        "affiliation": ["Cornell", "University"]
    },
    {
        "image": "/figs/authors/taehyun-yang.png",
        "name": "Taehyun Yang",
        "affiliation": ["University of", "Maryland,", "College Park"]
    },
    {
        "image": "/figs/authors/gyehun-go.png",
        "name": "Gyehun Go",
        "affiliation": "KAIST"
    },
    {
        "image": "/figs/authors/jaemin-jo.png",
        "name": "Jaemin Jo",
        "affiliation": ["Sungkyunkwan", "University"]
    },
    {
        "image": "/figs/authors/jinwook-seo.png",
        "name": "Jinwook Seo",
        "affiliation": ["Seoul National", "University"]
    }
]'
/>

<!--
Hi, this is Hyeon; I'm currently a postdoc in Aarhus University. Thanks you for having me here.
Today, I'll present our TVCG paper, which is about a new dimensionality reduction technique called UMATO, and is authored by me, many other authors from different universities, and my Ph.D. advisor, Jinwook Seo.
-->

---
layout: source
title: This work was initiated in 2020.
clicks: 0
---

<ProjectOrigins />

<!--
So before we start with the algorithm, I would also like to briefly introduce the history of this work.

This work was actually initiated in 2020, when I was a master's student. So now I recently received my Ph.D., so it was a long time ago. 

And actually, although I'm the first author of this paper, the project was not initiated by me. It was initiated by Kwon Ko, now a Ph.D. student at Stanford University. After he worked on this project for a while, he became more interested in other areas of HCI and visualization, so I volunteered to lead this project instead of him.
-->

---
layout: source
title: My first in-person conference presentation
clicks: 0
---

<FirstPresentation />

<!--
and we worked together hard, making UMATO to be a short paper at IEEE VIS 2022. 

So I presented UMATO in Oklahoma, and actually that was my very first in-person conference presentation. I still remember the time that I was very nervoused, sweating in front of people presenting this work.
-->

---
layout: source
title: Why present this work again four years later?
clicks: 0
---

<FirstPresentation revisiting />

<!--
and now, four years has passed, and a first-year Ph.D. student now holds a Ph.D., became a postdoc, and seeking for a faculty position. 

And here, you may ask: Okay, this project has been presented in IEEE VIS four years ago, and why it should be presented once again?
-->

---
layout: source
title: UMATO — From research prototype to practice
clicks: 0
---

<UmatoEvolution />

<!--
So from now on, to answer that question, I'll explain what have been happened throuhgout last four years, and why this project, UMATO, worths to be a TVCG paper and the second chance for VIS presentation. 

My point is that, while UMATO in 2022 is a research prototype, UMATO in 2026 is now a product that is ready for practical use and also being used in practice.
-->

---
layout: source
title: Why UMATO?
clicks: 0
---

<WhyUmato />

<!--
Okay, so, finally, what is UMATO?

UMATO is tha abbreviation of uniform manifold approximation with two-phase optimization. And this is a variant of a famous dimensionality reduction called UMAP, which is also known as uniform manifold approximation and projection. 

Here, I do not want to say that UMATO is an improvement of UMAP, because UMATO improves UMAP in some aspects, but also sacrifices something to make that improvement.

What UMATO does it, if provides an alternative persepctive of analyzing high-dimensional data. 

While UMAP focus on preserving the local, neighborhood structure of data, UMATO aims to both preserve local structure and their global arrangement. So it outperforms UMAP in terms of preserving cluster density or their arrangment, but falls short in preserving neighbhor structure.
-->

---
layout: source
title: Why UMATO? — Pipeline comparison
clicks: 0
---

<WhyUmato diagram />

<!--
And this shows why such difference exists.

While UMAP optimizes every points simultaneouly, UMATO first optimizes only the representative points of the high-dimensional data, which we call as hub points. So here, we do not make any approximation, so that these hub points can well formulate the skeletal layout that well preserves global structure.

Then, we put remaining points into the projection and make local adjustments of points. By doing so, we preserve both local and global structures. Just for claification, exactly, preserves global structures well while sacrificing a little bit of ability to preserve local structure.
-->

---
layout: source
title: UMAP and UMATO optimization in action
clicks: 0
---

<OptimizationComparison />

<!--
so this example will help. You can see here that UMAP optimizes everything together, while UMATO first only deals with representative points, or hub points, and then project other points. So this is UMATO, and let's see how our research on UMATO has evolved through past few years.
-->

---
layout: source
title: From examples to broader evidence
clicks: 0
---

<BroaderEvidence />

<!--
The first thing that we did is to upgrade our evaluation.

What we did in 2022 is that, we show that UMATO is good at preserving gloabl structure of high-dimensional data while maintaining its accuracy in preserving local structure, but only with few examples. We only used four datasets, where one of them was synthetic, thus having some difficulty in generalizing our claim about the performance of UMATO. 

And in 2026, now we have an evaluation of UMATO againsts more than 10 widely used dimensionality reduction techniques over 20 datasets. and this comprehensive evaluation provides grounded evidence on the fact that UMATO actually shows a great performance in preserving global structure, while
-->

---
layout: source
title: Better global structure, with a trade-off in local accuracy
clicks: 0
---

<GlobalLocalTradeoff />

<!--
showing competitive performance in preserving local strcutrue, outperforming all other techniques focusing on global structures. 

So this is why I do not want to call UMATO as an improvement of UMAP; it sacrifices local accuracy to be the best in global, so it provides alternative view to investigate high-dimensional data.

and another thing I would like to mention,
-->

---
layout: source
title: From slower than UMAP to faster than UMAP
clicks: 0
---

<FasterUmato />

<!--
is the scalability of UMATO. 

The first version that we showcased at IEEE VIS 2022 was three times slower than UMAP. 

However, our team analyzed the code carefully and optimized it as possible, where an expert in code optimization and parallel computing helped us a lot. as a result, we make it actually, four times faster than UMAP. 

I'm not sure whether this result, which was measured two years ago, is still valid. After that, UMATO is also updated and accelerated with a little help from LLMs, and what I heard is that UMAP is also upgraded a lot. Still, this result shows that anyway the algorithm has improved a lot from 2022.
-->

---
layout: source
title: Practical guidelines for setting hyperparameters
clicks: 0
---

<HyperparameterGuidelines />

<!--
and finally, we also invested efforts to understand UMATO in more detail and provide guidance in using the algorithm. 

For example, we conduct experiments investigating the impact of hyperparameter settings, and propose a guideline to select hyperparameter value in practice.
-->

---
layout: source
title: Now UMATO is available for your projects
clicks: 0
---

<UmatoProject />

<!--
and here, one good news is that UMATO is available for your projects. It is available in GitHub, open-sourced, and thanks to GPT and Claude, now is much less buggy then its original version. 

Please refer to the code using the QR code, where I will give you 7 more seconds to scan it.

OKay! So this was all the explanations about algorithm, and how our research evolved over time. UMATO is truly an useful algorithm that provides alternative perspective to see high-dimensional data, and I would like to welcome everyone here to try it in your analysis or research, if you have a chance to deal with high-dimensional data.
-->

---
layout: source
title: UMATO and my Ph.D. journey
clicks: 4
---

<PhdReflection />

<!--
And before I finish, I would like to make some retrospect about this paper.
As I said in the beginning of the presentation, UMATO was my very-first in-person conference presentation as a Ph.D. student.

and here, now, at Boston, I'm again giving UMATO as my final talk about my Ph.D. research. 
So this work means a lot to me.

[클릭] This work was not originally developed from my idea,

[클릭] and also did not included in my dissertation, although the dissertation is about the practical use of dimensionality reduction.

[클릭] However, thie paper grew with me together alongside my Ph.D. journey, where it had recieved six rejections from many different venues but we never gave up.

[클릭] So, I would like to provide UMATO a big round of applaud.
-->

---
layout: source
title: My dissertation — Beyond algorithms
clicks: 0
---

<DissertationPromotion />

---
layout: source
title: My talks at VIS 2026
clicks: 0
---

<VisClosing />

<!--
and this is the end of my presentation!

Actually, this was my last conference presentation this year, where I already presented three other full papers before this one. So, all four papers are really good, so if you are interested in these new works, and also my old works, please visit my website.

And one more thing I would like to mention is that I'm current on the job market. I am seeking for a tenure-track faculty position worldwide, so if you are intrested with me and my work, feel free to reach out.

Thanks a lot for listening to my talk, and I'd welcome any questions.
-->
