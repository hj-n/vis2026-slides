// Imported from hj-n/job-talk-2026, slides 18–21 (source blob f05aaae7e873d5743b57f68057af8a79dc1630e5).
import type { ReactNode } from 'react';
import type { Page } from './slidev-runtime';
import { useSlidePageNumber } from './slidev-runtime';
import globeMapProjections from './assets/intro-globe-map-projections.svg';
import umatoPipelineFullPaper from './assets/intro-umato-pipeline-full-paper.png';
import projectionsEarlyInterruption from './assets/intro-projections-early-interruption.svg';

const PageCounter = ({ light = false }: { light?: boolean }) => {
  const { current, total } = useSlidePageNumber();
  if (current === 1) return null;
  return <span data-slide-page-counter="" style={{ position: 'absolute', right: 40, bottom: 24, fontFamily: 'Arial', fontSize: 24, lineHeight: 1, fontWeight: 400, color: light ? '#fff' : '#555', textShadow: light ? '0 1px 4px rgba(0,0,0,.7)' : undefined, pointerEvents: 'none', zIndex: 20 }}>{current} / {total}</span>;
};

const VectorSpaceDiagram = ({ output = false, left, reduction = false, hideNotation = false }: { output?: boolean; left: number; reduction?: boolean; hideNotation?: boolean }) => {
  // Illustrative coordinates preserve item identities across the transformation.
  const points = [
    { input: [150, 332], output: [155, 332], color: '#23448e' },
    { input: [180, 250], output: [188, 310], color: '#23448e' },
    { input: [228, 305], output: [205, 355], color: '#23448e' },
    { input: [290, 222], output: [230, 320], color: '#23448e' },
    { input: [350, 300], output: [250, 350], color: '#23448e' },
    { input: [405, 245], output: [273, 300], color: '#23448e' },
    { input: [170, 375], output: [322, 220], color: '#b33d47' },
    { input: [255, 365], output: [347, 260], color: '#b33d47' },
    { input: [310, 340], output: [365, 206], color: '#b33d47' },
    { input: [355, 380], output: [390, 245], color: '#b33d47' },
    { input: [420, 355], output: [422, 218], color: '#b33d47' },
  ];
  return <g transform={`translate(${left} 0)`}>
    <text x={280} y={54} textAnchor="middle" fontSize={38} fontWeight={700}>{reduction ? (output ? <><tspan x={280} y={32}>Three- or two-dimensional</tspan><tspan x={280} dy={44}>projection</tspan></> : 'High-dimensional space') : (output ? 'Output vector space' : 'Input vector space')}</text>
    <path d={reduction && output ? 'M80 440 V146 H500 V440 Z' : 'M80 440 L210 310 L490 310 L360 440 Z'} fill="#eef2f9" />
    <path d={reduction && output ? 'M80 440 V146 M80 440 H500' : 'M80 440 V146 M80 440 H500 M80 440 L218 302'} stroke="#9aa8bf" strokeWidth={3} fill="none" />
    <path d={reduction && output ? 'M73 159 L80 145 L87 159 M487 433 L501 440 L487 447' : 'M73 159 L80 145 L87 159 M487 433 L501 440 L487 447 M204 307 L219 301 L213 316'} stroke="#9aa8bf" strokeWidth={3} fill="none" />
    {!hideNotation && <text x={517} y={451} fontSize={28} fill="#66748a">{output ? 'z₁' : 'x₁'}</text>}
    {!hideNotation && <text x={65} y={125} fontSize={28} fill="#66748a">{output ? 'z₂' : 'x₂'}</text>}
    {!(reduction && output) && <text x={229} y={298} fontSize={28} fill="#66748a">{output ? '… zₖ' : '… x_d'}</text>}
    {points.map((point, index) => <circle key={index} cx={(output ? point.output : point.input)[0]} cy={(output ? point.output : point.input)[1]} r={9} fill={point.color} opacity={0.8} />)}
    <circle cx={output ? 285 : 277} cy={output ? 385 : 281} r={12} fill="#d49729" stroke="#fff" strokeWidth={3} />
    <circle cx={output ? 285 : 277} cy={output ? 385 : 281} r={20} fill="none" stroke="#d49729" strokeWidth={2} />
    {!hideNotation && <text x={output ? 307 : 300} y={output ? 390 : 280} fontSize={30} fontWeight={700} fill="#a97517">{output ? 'zᵢ' : 'xᵢ'}</text>}
    {!hideNotation && <text x={280} y={526} textAnchor="middle" fontSize={34}>{reduction ? (output ? 'zᵢ ∈ ℝ²' : 'xᵢ ∈ ℝᵈ, d ≫ 2') : (output ? 'zᵢ = fθ(xᵢ) ∈ ℝᵏ' : 'xᵢ ∈ ℝᵈ')}</text>}
  </g>;
};

const PaperReference = ({ title, authors, venue, href, authorsBefore = '' }: { title: string; authors: string; venue: string; href: string; authorsBefore?: string }) => (
  <p data-paper-reference="" style={{ margin: 0, fontFamily: 'Arial', fontSize: 20.5, lineHeight: 1.3, fontWeight: 400, textAlign: 'left', color: '#333' }}>
    <span data-reference-authors="">{authorsBefore && `${authorsBefore}, `}<strong style={{ fontWeight: 700 }}>Hyeon Jeon</strong>, {authors}.</span><br />
    <span data-reference-work="" style={{ whiteSpace: 'nowrap' }}><a data-osd-interactive="" href={href} target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>“{title}”</a>.{' '}<em data-reference-venue="">{venue}.</em></span>
  </p>
);

const StopMisusingReference = () => (
  <div data-paper-references="" style={{ position: 'absolute', left: 96, bottom: 48, width: 'max-content', maxWidth: 1728 }}>
    <PaperReference title="Stop Misusing t-SNE and UMAP for Visual Analytics" authors="Jeongin Park, Sungbok Shin, and Jinwook Seo" venue="IEEE VIS 2026 & TVCG" href="https://www.hyeonjeon.com/assets/pdf/jeon26vis.pdf" />
  </div>
);

const DadrEquationRow = ({ top, explanation, children }: { top: number; explanation: string; children: ReactNode }) => (
  <div data-dadr-equation="" style={{ position: 'absolute', left: 0, top, width: 680 }}>
    <svg width={680} height={82} viewBox="0 0 680 82" style={{ display: 'block', color: '#172536', fontFamily: 'Times New Roman, serif', fontSize: 56, fill: 'currentColor' }}>{children}</svg>
    <p style={{ margin: '12px 0 0', fontSize: 27, lineHeight: 1.3, color: '#555' }}>{explanation}</p>
  </div>
);

const DimensionalityReductionFocus: Page = () => (
  <section data-dr-focus="" style={{ width: '100%', height: '100%', position: 'relative', background: '#fff', color: '#000', fontFamily: 'Arial' }}>
    <h1 style={{ position: 'absolute', left: 96, top: 120, width: 1728, margin: 0, fontSize: 56, lineHeight: 1.3, fontWeight: 400 }}>Multidimensional data analysis</h1>
    <svg role="img" aria-label="An illustrative table of people and their attributes is transformed into a low-dimensional projection; information can be lost." width={1728} height={620} viewBox="0 0 1728 620" style={{ position: 'absolute', left: 96, top: 325, fontFamily: 'Arial' }}>
      <g aria-label="Illustrative table of people and their attributes">
        <text x={280} y={54} textAnchor="middle" fontSize={38} fontWeight={700}>Multidimensional data</text>
        <rect x={0} y={150} width={560} height={280} fill="#fff" stroke="#aab6c9" strokeWidth={2} />
        <rect x={0} y={150} width={560} height={70} fill="#eaf0f9" />
        <path d="M0 220 H560 M0 290 H560 M0 360 H560 M130 150 V430 M270 150 V430 M400 150 V430" stroke="#cbd3df" strokeWidth={2} />
        <g fontSize={26} textAnchor="middle" fill="#172536">
          <text x={65} y={194} fontWeight={700}>Name</text><text x={200} y={194} fontWeight={700}>Height</text><text x={335} y={194} fontWeight={700}>Weight</text><text x={480} y={194} fontWeight={700}>Education</text>
          <text x={65} y={264}>Alex</text><text x={200} y={264}>170 cm</text><text x={335} y={264}>65 kg</text><text x={480} y={264}>College</text>
          <text x={65} y={334}>Sam</text><text x={200} y={334}>180 cm</text><text x={335} y={334}>78 kg</text><text x={480} y={334}>Graduate</text>
          <text x={65} y={404}>Taylor</text><text x={200} y={404}>165 cm</text><text x={335} y={404}>58 kg</text><text x={480} y={404}>College</text>
        </g>
      </g>
      <path d="M606 300 H1108" stroke="#23448e" strokeWidth={5} fill="none" />
      <path d="M1087 284 L1109 300 L1087 316" stroke="#23448e" strokeWidth={5} fill="none" strokeLinejoin="round" />
      <text x={858} y={238} textAnchor="middle" fontSize={38} fontWeight={700}>Dimensionality reduction</text>
      <VectorSpaceDiagram left={1168} output reduction hideNotation />
    </svg>
    <PageCounter />
  </section>
);

const InformationLossIntroduction: Page = () => (
  <section data-inevitable-information-loss="" style={{ width: '100%', height: '100%', position: 'relative', background: '#fff', color: '#000', fontFamily: 'Arial' }}>
    <h1 style={{ position: 'absolute', left: 96, top: 64, width: 1728, margin: 0, fontSize: 56, lineHeight: 1.3, fontWeight: 400, translate: '0px 44.65px', fontStyle: 'normal' }}>
      <strong>Inevitable information loss</strong> in dimensionality reduction
    </h1>
    <p style={{ position: 'absolute', left: 96, top: 225, width: 1728, margin: 0, fontSize: 38, lineHeight: 1.3 }}>For example, a map projection cannot preserve all properties of a 3D globe.</p>
    <img src={globeMapProjections} alt="A globe unfolds into Mercator, Equal Earth, and equirectangular maps. Equal-sized circular regions on the globe change shape and size under different projections." style={{ position: 'absolute', left: 96, top: 330, width: 1728, height: 540, objectFit: 'contain' }} />
    <div data-map-distortions="" style={{ position: 'absolute', left: 96, top: 830, width: 1728, height: 42, fontSize: 27, lineHeight: 1.3, color: '#b33d47', translate: '0.01px -62.63px' }}>
      <span style={{ position: 'absolute', left: 550, width: 360, textAlign: 'center' }}>Polar areas enlarged</span>
      <span style={{ position: 'absolute', left: 950, width: 360, textAlign: 'center' }}>Continental shapes distorted</span>
      <span style={{ position: 'absolute', left: 1350, width: 360, textAlign: 'center' }}>Polar regions stretched</span>
    </div>
    <StopMisusingReference />
    <PageCounter />
  </section>
);

const WhyOverreliance: Page = () => (
  <section data-why-overreliance="" style={{ width: '100%', height: '100%', position: 'relative', background: '#fff', color: '#000', fontFamily: 'Arial' }}>
    <h1 style={{ position: 'absolute', left: 96, top: 120, width: 1728, margin: 0, fontSize: 56, lineHeight: 1.3, fontWeight: 400, translate: '0px -32.2px' }}>
      I improve existing techniques to help them <strong>better preserve</strong><br />
      the original multidimensional data.
    </h1>
    <img src={umatoPipelineFullPaper} alt="UMATO full paper, Figure 1: comparison of UMAP and UMATO pipelines. UMATO classifies points, optimizes global structure, optimizes local structure, and arranges disconnected points." style={{ position: 'absolute', left: 370, top: 410, width: '1363.58px', height: '609.71px', objectFit: 'contain', minWidth: '0px', minHeight: '0px', maxWidth: 'none', maxHeight: 'none', flexShrink: '0', flexGrow: '0', flexBasis: 'auto', translate: '-132.75px -154.87px' }} />
    <div data-paper-references="" style={{ position: 'absolute', left: 96, bottom: 48, width: 'max-content', maxWidth: 1728, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <PaperReference title="UMATO: Bridging Local and Global Structures for Reliable Visual Analytics with Dimensionality Reduction" authors="Kwon Ko, Soohyun Lee, Jake Hyun, Taehyun Yang, Gyehun Go, Jaemin Jo, and Jinwook Seo" venue="IEEE VIS 2026 & TVCG" href="https://www.hyeonjeon.com/assets/pdf/jeon25tvcg2.pdf" />
      <PaperReference title="Uniform Manifold Approximation with Two-phase Optimization" authors="Hyung-Kwon Ko, Soohyun Lee, Jaemin Jo, and Jinwook Seo" venue="IEEE VIS 2022 (Short)" href="https://www.hyeonjeon.com/assets/pdf/jeon22vis.pdf" />
    </div>
    <PageCounter />
  </section>
);

const WhyCherryPicking: Page = () => (
  <section data-why-cherry-picking="" style={{ width: '100%', height: '100%', position: 'relative', background: '#fff', color: '#000', fontFamily: 'Arial' }}>
    <h1 style={{ position: 'absolute', left: 96, top: 120, width: 1728, margin: 0, fontSize: 56, lineHeight: 1.3, fontWeight: 400 }}>
      I accelerate hyperparameter optimization to obtain projections<br />that accurately depict the original data.
    </h1>
    <p style={{ position: 'absolute', left: 96, top: 266, width: '754.01px', margin: 0, fontSize: 44, lineHeight: 1.25, minWidth: '0px', minHeight: '0px', maxWidth: 'none', maxHeight: 'none', flexShrink: '0', flexGrow: '0', flexBasis: 'auto', height: '165px', translate: '0px 0px' }}>
      <strong style={{ color: '#23448e' }}>{''}<br />{''}</strong>{''}<strong style={{ color: '#23448e' }}>{''}{''}{''}</strong>{''}<strong>{''}</strong>{''}
    </p>
    <div data-dadr-equations="" style={{ position: 'absolute', left: 96, top: 405, width: 680, height: 460 }}>
      <DadrEquationRow top={0} explanation="Measure the structural complexity of dataset X.">
        <title>c sub X equals the vector PDS of X, MNC of X</title>
        <text x={0} y={56} fontStyle="italic" fontWeight={700}>c</text><text x={27} y={70} fontSize={30} fontStyle="italic">X</text>
        <text x={64} y={56}>=</text>
        <text x={116} y={56} fontSize={49}>[PDS(<tspan fontStyle="italic">X</tspan>), MNC(<tspan fontStyle="italic">X</tspan>)]</text>
      </DadrEquationRow>
      <DadrEquationRow top={158} explanation="Predict achievable accuracy for DR technique T.">
        <title>Predicted best accuracy Q hat star sub T equals g sub T of c sub X</title>
        <text x={0} y={56} fontStyle="italic">Q</text><path d="M 8 10 L 22 4 L 36 10" fill="none" stroke="currentColor" strokeWidth={2} />
        <text x={43} y={26} fontSize={31}>*</text><text x={43} y={71} fontSize={30} fontStyle="italic">T</text>
        <text x={81} y={56}>=</text><text x={136} y={56} fontStyle="italic">g</text><text x={163} y={70} fontSize={30} fontStyle="italic">T</text>
        <text x={193} y={56}>(</text><text x={214} y={56} fontStyle="italic" fontWeight={700}>c</text><text x={242} y={70} fontSize={30} fontStyle="italic">X</text><text x={270} y={56}>)</text>
      </DadrEquationRow>
      <DadrEquationRow top={316} explanation="Stop when the predicted accuracy is reached.">
        <title>Stop hyperparameter search when the best achieved accuracy reaches the predicted best accuracy</title>
        <text x={0} y={56} fontStyle="italic">Q</text><text x={41} y={70} fontSize={28}>best</text><text x={110} y={56}>≥</text>
        <text x={170} y={56} fontStyle="italic">Q</text><path d="M 178 10 L 192 4 L 206 10" fill="none" stroke="currentColor" strokeWidth={2} />
        <text x={213} y={26} fontSize={31}>*</text><text x={213} y={71} fontSize={30} fontStyle="italic">T</text>
        <text x={260} y={56}>⟹</text>
        <rect x={350} y={10} width={134} height={63} rx={4} fill="none" stroke="#23448e" strokeWidth={2} />
        <text x={372} y={54} fontFamily="Arial" fontSize={39} fill="#23448e">Stop</text>
      </DadrEquationRow>
    </div>
    <img src={projectionsEarlyInterruption} alt="Original projections.pptx comparison: Fashion-MNIST, Optical Recognition, Yeast, and Ecoli, without and with early interruption. All accuracy and timing labels are preserved from the PowerPoint." style={{ position: 'absolute', left: 824, top: 294, width: '1050.37px', height: '609.75px', objectFit: 'contain', minWidth: '0px', minHeight: '0px', maxWidth: 'none', maxHeight: 'none', flexShrink: '0', flexGrow: '0', flexBasis: 'auto', translate: '5.63px -22.2px' }} />
    <div data-paper-references="" style={{ position: 'absolute', left: 96, bottom: 48, width: 'max-content', maxWidth: 1728 }}>
      <PaperReference title="Dataset-Adaptive Dimensionality Reduction" authors="Jeongin Park, Soohyun Lee, Dae Hyun Kim, Sungbok Shin, and Jinwook Seo" venue="IEEE VIS 2025 & TVCG" href="https://www.hyeonjeon.com/assets/pdf/jeon25tvcg.pdf" />
    </div>
    <PageCounter />
  </section>
);

export const introPages = { 18: DimensionalityReductionFocus, 19: InformationLossIntroduction, 20: WhyOverreliance, 21: WhyCherryPicking };
