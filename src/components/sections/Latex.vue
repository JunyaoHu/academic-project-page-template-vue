<script setup>
import 'katex/dist/katex.min.css'
import katex from 'katex'
import { h } from 'vue'

const VueLatex = ({ expression, displayMode }) =>
  h(displayMode ? 'div' : 'span', {
    innerHTML: katex.renderToString(expression, { displayMode, trust: false })
  })
VueLatex.props = { expression: String, displayMode: Boolean }
</script>
<template>
  <div class="math-note">
    <h3>Piecewise functions</h3>
    <p>Each row defines <VueLatex expression="D(x)" /> on a different interval.
      At the boundary <VueLatex expression="x=3" />, the function takes the value <VueLatex expression="\pi" />.</p>
    <div class="equation">
      <VueLatex expression="D(x) = \begin{cases}
        \displaystyle\lim_{x \to 0} \frac{a^x}{b+c}, & x<3 \\[8pt]
        \pi, & x=3 \\[8pt]
        \displaystyle\int_a^{3b} x_{ij}+e^2\,\mathrm{d}x, & x>3
        \end{cases}" display-mode />
    </div>
    <div class="caption">Equation 01 &nbsp; · &nbsp; KaTeX</div>
  </div>
</template>
