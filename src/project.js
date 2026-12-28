export const project = {
  title: 'Academic Project Page',
  venue: 'Open-source template  /  Vue 3',
  authors: [{ name: 'Junyao Hu', url: 'https://junyaohu.github.io/' }],
  affiliation: 'Interactive figures, video and 3D for research papers',
  links: [
    { label: 'Source code ↗', url: 'https://github.com/JunyaoHu/academic-project-page-template-vue' },
    { label: 'BibTeX', url: '#citation' }
  ],
  commentEnv: '',
  groups: [
    { id:'visuals', title:'Visual comparisons', items:[
      ['ImageSliderInner','Before & after'], ['ImageSlider','Sequence'],
      ['ImageSelector','Image selector'], ['SeletionForComparison','Compare objects']
    ]},
    { id:'media', title:'Gallery & video', items:[
      ['Carousel','Gallery'], ['Video','Video']
    ]},
    { id:'spatial', title:'Explore in 3D', items:[
      ['GaussianSplats3D','Gaussian splats'], ['Model3D','3D models']
    ]},
    { id:'method', title:'Method', items:[
      ['Latex','Equations'], ['Markdown','Markdown']
    ]},
    { id:'results', title:'Quantitative results', items:[
      ['Echart','Chart'], ['Table','Table'], ['Collapse','Discussion']
    ]}
  ]
}
