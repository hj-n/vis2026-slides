---
theme: ../visualization-autocomplete/theme
layout: misuse-cover
info: false
routerMode: hash
fonts:
  sans: Arial
  local: Arial
download: false
transition: none
title: Stop Misusing t-SNE and UMAP
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
lineNumbers: false
selectable: true
themeConfig:
  cover-header-size: 18px
  cover-title-size: 42px
  cover-subtitle-size: 28px
  authorProfiles:
    layout: row
    columns: 4
    imageSize: 120px
    cardWidth: 145px
    gap: 35px
    marginTop: 36px
    outerAlign: left
    innerAlign: center
    nameSize: 16px
    affiliationSize: 11px
---

## IEEE VIS / TVCG

# Stop Misusing t-SNE and UMAP

for Visual Analytics

<AuthorProfiles
  :authors="[
    { image: '/figs/authors/hj.png', name: '<b>Hyeon Jeon</b>', affiliation: 'Aarhus University' },
    { image: '/figs/authors/jeongin-park.png', name: 'Jeongin Park', affiliation: 'Seoul National University' },
    { image: '/figs/authors/sbshin.jpg', name: 'Sungbok Shin', affiliation: 'Sogang University' },
    { image: '/figs/authors/jinwook-seo.png', name: 'Jinwook Seo', affiliation: 'Seoul National University' },
  ]"
/>

<!--
Hi everyone. This is Hyeon. I'm currently a postdoc at Aarhus University, and today, I'll present work with a very provocative title, "Stop Misusing t-SNE and UMAP for Visual Analytics", which is co-authored by me, Jeongin Park, Sungbok Shin from Sogang University, and my Ph.D. advisor, Jinwook Seo. 

So, the message of this paper is very clear. Let's stop the misuse of t-SNE and UMAP. and I think,
-->

---
layout: source
title: Misuse of DR technique
clicks: 0
---

<MisuseDefinition />

<!--
You'll be quite curious about what misuse is.

In our work, we say that a dimensionality reduction technique is misused when it is used for analytical tasks that investigate the structure of high-dimensional data that the technique does not aim to preserve. For example,
-->

---
layout: source
title: Example of DR misuse
clicks: 0
---

<MisuseExample />

<!--
t-SNE and UMAP focus on preserving local structure, so they are suitable for tasks such as identifying clusters or counting their numbers. 

However, they do not preserve the global relationships or densities of clusters well. This means that, if we try to use t-SNE and UMAP to investigate such characteristics of high-dimensional data, it is a misuse.
-->

---
layout: source
title: Cumulative misuses by year
clicks: 0
---

<MisuseByYear />

<!--
What we did in our study was investigate visual analytics papers that use dimensionality reduction from 2008 and count the number of misuses.

And we found that t-SNE and UMAP are the most misused techniques. In particular, although only six years have passed since UMAP was introduced to the world, it has become the second most widely misused technique.
-->

---
layout: source
title: Use and misuse by DR technique
clicks: 0
---

<MisuseByTechnique />

<!--
and this is the statistics.
Here, the blue color refers to the appropriate, or correct, use of dimensionality reduction, and the red color refers to misuse.

Here, you can see on the left chart that t-SNE is the most widely used, and also most widely misused techniques. It is misused more than a double of other techniques, such as PCA and MDS. 
And in the right plot, you can see that UMAP has the highest proportion of misuse rate. So, statistics also support our claim that t-SNE and UMAP are widely misused.
-->

---
layout: source
title: Will people stop misusing t-SNE and UMAP?
clicks: 1
---

<WillMisuseStop />

<!--
and now, we identified the problem. So maybe you might ask, will people stop misusing t-SNE and UMAP? 
[클릭]

and I think the answer is no.
-->

---
layout: source
title: Misuse is already a well-known problem
clicks: 0
---

<KnownMisuse />

<!--
Actually, there were many reports saying that people are misusing t-SNE and UMAP, and that they have to use them in a more appropriate way. 

For example, this famous Distill article written by Martin Wattenberg and other folks shows that t-SNE can be easily misused, and we should be aware of it. 

However, these reports didn't resolve the problem. Despite numerous findings that people are misusing t-SNE and UMAP, the situation hasn't changed.
-->

---
layout: source
title: Why does misuse occur?
clicks: 0
---

<WhyMisuseOccurs />

<!--
So, we believe that this is because we only pointed out the problem. 

We identified that the problem exists. However, we did not know why it exists, and we did not provide effective solutions.

So, we decided to not only identify the problem, but also investigate why such a problem occurs. 

and to this end, we blended literature review and interview studies with practitioners and experts in dimensionality reduction. And we were able to find many underlying causes of the misuse of dimensionality reduction.
-->

---
layout: source
title: Practitioners lack an understanding of how to use DR properly
clicks: 0
---

<LimitedDrUnderstanding />

<!--
The first and most prominent finding is that practitioners do not understand how to use dimensionality reduction properly. 

For example, they have misleading beliefs that t-SNE and UMAP are perfect techniques, and, of course, have no literacy in selecting appropriate dimensionality reduction techniques or hyperparameter settings that match their purpose.
-->

---
layout: source
title: Practitioners lack the motivation to use DR properly
clicks: 0
---

<LimitedDrMotivation />

<!--
and moreover, they lack motivation to cultivate their literacy. 

For example, one of the participants report that they just use UMAP because reviewers will never claim about it, and the other participant report that they just use UMAP because their advisor recommended to use it. 

So, they have little literacy, and also has limited willingness to improve it.
-->

---
layout: source
title: Libraries are promoting the misuse of t-SNE and UMAP
clicks: 0
---

<LibrariesPromoteMisuse />

<!--
And in this situation, we found that well-maintained and well-documented libraries are promoting the misuse of t-SNE and UMAP. 

UMAP is served by a very well-maintained open-source library, and t-SNE has an implementation available in scikit-learn. 

We found that because these two techniques are so approachable, they are also misused a lot.
-->

---
layout: source
title: Intrinsic bias of human perception is promoting the misuse of t-SNE and UMAP
clicks: 0
---

<PerceptualBias />

<!--
Another interesting finding is that bias in human perception promotes the misuse of t-SNE and UMAP. The problem here is that t-SNE and UMAP provide neat and aesthetically pleasing projections, so people tend to prefer these techniques.

Actually, this finding aligns with our recent study, where we empirically verify that such a bias exists. Note that this result is presented in last year's VIS at the VisComm workshop.
-->

---
layout: source
title: "Solution 1: Automation"
clicks: 0
---

<AutomationSolution />

<!--
So, what will be the solution?

The most naive solution that we can think about is automation. 
So people have limited literacy and also have limited motivation to cultivate their literacy.

Maybe, for them, providing a black-box system that recommends the best technique and parameter choice based on the analytical goal and situation, is needed.
-->

---
layout: source
title: "Solution 1: Automation — Preliminary Results"
clicks: 0
---

<AutomationResults />

<!--
And actually, we already have preliminary results toward this goal. In last year's VIS, I have presented a technique called dataset-adaptive dimensionality reduction, where the system automatically predicts optimal hyperparameter settings from dataset characteristics. 

However, this automation harms user agency and will leave practitioners with no motivation to cultivate their literacy. This can also harm the reliability of visual analytics using dimensionality reduction, because people will not able to fix when something becomes wrong.

So, we instead propose
-->

---
layout: source
title: "Solution 2: Human-Centered Automation"
clicks: 0
---

<HumanCenteredAutomation />

<!--
to follow the vision of human-centered automation. 

Here, we automate, but still provide users with agency and control. We automate only what users can't easily do manually, and we make users aware of what the system does so they can configure and use dimensionality-reduction projections correctly.
For example, we can think about a system that configures dimensionality reduction automatically, but lets users know why such a selection is made.

Actually, I presented work related to this direction this morning, which is called Distortion-aware brushing. So please also check the paper.
-->

---
layout: source
title: "Solution 3: Facilitating Discourse"
clicks: 0
---

<DrLiteracySolution />

<!--
and another solution that I recommend is, of course, facilitating discourse.

I recommend enriching the related discussion in many ways, including conference tutorials, panels, and workshops. 

So actually, I am working in this direction, where my colleagues Takanori and Rafael and I instructed a tutorial on the reliable use of dimensionality reduction at conferences like EuroVis.
-->

---
layout: source
title: "Solution 4: Advertise and Maintain Tools"
clicks: 0
---

<MaintainToolsSolution />

<!--
And finally, as t-SNE and UMAP succeed also because of well-maintained libraries, I also recommend making well-maintained libraries. I think this has become much easier nowadays, thanks to GPT and Claude.
-->

---
layout: source
title: We should act immediately
clicks: 0
---

<ActImmediately />

<!--
and here, the very last thing I'd like to mention is that, we should act immediately.

One of the experts that we interviewed warned that the misuse may already have passed the point of no return, as positive feedback that facilitates the misuse may already be spreading through citation networks. 

I really recommend being aware of this issue if you love dimensionality reduction or deal with high-dimensional data in your research or analysis.
-->

---
layout: source
title: My talks at VIS 2026
clicks: 0
---

<VisClosing />

<!--
and this, is the end of the presentation. 

The good news is that, if you liked my presentation, there are still two more chances to listen to it.
This year, I have four full paper presentations, and I just finished the second one, so please visit the other talks if available. 

And one more thing I would like to mention is that I'm currently on the job market, seeking a tenure-track faculty position worldwide.
So please let me know if you're interested in me, or have a good opportunity.

Thanks a lot, everyone, for listening to my provocative presentation, and I'd welcome any questions.
-->
