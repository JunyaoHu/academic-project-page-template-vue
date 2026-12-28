export const project = {
  title: 'Academic Project Page',
  venue: 'Open-source template  /  Vue 3',
  authors: [{ name: 'Junyao Hu', url: 'https://junyaohu.github.io/' }],
  affiliation: 'Interactive figures, video and 3D for research papers',
  links: [
    { label: 'Source code ↗', url: 'https://github.com/JunyaoHu/academic-project-page-template-vue' },
    { label: 'BibTeX', url: '#citation' }
  ],
  homeLinks: [
  {
    "label": "Junyao Hu",
    "role": "Maintainer",
    "url": "https://junyaohu.github.io/"
  },
  {
    "label": "More research",
    "role": "Publications",
    "url": "https://junyaohu.github.io/publication/"
  }
],
  commentEnv: '',
  teaser: { type:'compare', before:'./image_inner/line.jpg', src:'./image_inner/real.jpg', caption:'From sketch to photograph · Drag the divider to compare' },
  samples: [1,2,3,4,5,6].map(n => ({
    src: './carousel/'+n+'.jpg',
    methods: [
      {name:'Original', filter:'none'},
      {name:'Monochrome', filter:'grayscale(1)'},
      {name:'High contrast', filter:'contrast(1.6)'},
      {name:'Warm tone', filter:'sepia(.65)'}
    ]
  })),
  clips: [
    {name:'Original',src:'./video/video.mp4'},
    {name:'Monochrome',src:'./video/video.mp4',filter:'grayscale(1)'}
  ],
  fps:24,
  groups: [
    { id:'visuals', title:'Visual comparisons', items:[
      ['Compare','Multi-method'], ['Ablation','Ablation'],
      ['ImageSliderInner','Before & after'], ['ImageSlider','Sequence'],
      ['ImageSelector','Image selector'], ['SeletionForComparison','Compare objects']
    ]},
    { id:'media', title:'Gallery & video', items:[
      ['Sync','Sync player'], ['Carousel','Gallery'], ['Video','Video']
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
