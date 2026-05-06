/**
 * Service for generating personalized recommendations
 */

export class RecommendationsService {
  generateRecommendations(metrics, carbonAnalysis) {
    const recommendations = [];
    const { resources, opportunities } = metrics;
    const { breakdown } = carbonAnalysis;

    // 1. Image Optimization
    if (breakdown.images > 1024 * 1024) { // > 1MB
      const imageSavings = opportunities.find(o => o.id.includes('image'));
      recommendations.push({
        priority: 'high',
        category: 'Images',
        title: 'Optimize Images',
        description: `Images represent ${this.formatBytes(breakdown.images)} of your page.`,
        impact: 'Potential 40-60% reduction in image weight',
        actions: [
          'Use modern formats (WebP, AVIF)',
          'Compress images using tools like TinyPNG',
          'Implement lazy-loading',
          'Use responsive images with srcset',
        ],
        potentialSavings: imageSavings?.savings || breakdown.images * 0.5,
      });
    }

    // 2. Unused JavaScript
    const unusedJS = opportunities.find(o => o.id === 'unused-javascript');
    if (unusedJS && unusedJS.savings > 100 * 1024) {
      recommendations.push({
        priority: 'high',
        category: 'JavaScript',
        title: 'Eliminate Unused JavaScript',
        description: `${this.formatBytes(unusedJS.savings)} of unused JavaScript detected.`,
        impact: 'Loading time improvement of 20-30%',
        actions: [
          'Analyze and remove unused libraries',
          'Use code splitting',
          'Load scripts asynchronously',
          'Implement tree-shaking',
        ],
        potentialSavings: unusedJS.savings,
      });
    }

    // 3. Unused CSS
    const unusedCSS = opportunities.find(o => o.id === 'unused-css-rules');
    if (unusedCSS && unusedCSS.savings > 50 * 1024) {
      recommendations.push({
        priority: 'medium',
        category: 'CSS',
        title: 'Clean Unused CSS',
        description: `${this.formatBytes(unusedCSS.savings)} of unused CSS rules.`,
        impact: 'Reduction in initial rendering time',
        actions: [
          'Use PurgeCSS or similar tools',
          'Remove unnecessary CSS frameworks',
          'Minify CSS files',
          'Inline critical CSS',
        ],
        potentialSavings: unusedCSS.savings,
      });
    }

    // 4. Compression
    const compression = opportunities.find(o => o.id === 'uses-text-compression');
    if (compression && compression.score < 90) {
      recommendations.push({
        priority: 'high',
        category: 'Compression',
        title: 'Enable Gzip/Brotli Compression',
        description: 'Text compression is not optimal.',
        impact: '70-80% reduction in text file size',
        actions: [
          'Enable Gzip on the server',
          'Use Brotli for better compression',
          'Properly configure HTTP headers',
        ],
        potentialSavings: compression.savings || 0,
      });
    }

    // 5. Minification
    const unminifiedJS = opportunities.find(o => o.id === 'unminified-javascript');
    const unminifiedCSS = opportunities.find(o => o.id === 'unminified-css');
    
    if ((unminifiedJS || unminifiedCSS) && (unminifiedJS?.savings + unminifiedCSS?.savings) > 30 * 1024) {
      recommendations.push({
        priority: 'medium',
        category: 'Minification',
        title: 'Minify Resources',
        description: 'Some JavaScript and CSS files are not minified.',
        impact: '15-25% reduction in file size',
        actions: [
          'Use Terser for JavaScript',
          'Use cssnano for CSS',
          'Automate with webpack/vite',
        ],
        potentialSavings: (unminifiedJS?.savings || 0) + (unminifiedCSS?.savings || 0),
      });
    }

    // 6. Caching
    if (metrics.diagnostics.serverResponseTime > 600) {
      recommendations.push({
        priority: 'medium',
        category: 'Cache',
        title: 'Improve Caching',
        description: 'Server response time is high.',
        impact: 'Instant loading for recurring visitors',
        actions: [
          'Configure Cache-Control headers',
          'Use a CDN',
          'Implement browser caching',
          'Cache static resources',
        ],
        potentialSavings: 0,
      });
    }

    // 7. Request Count
    if (resources.requests > 100) {
      recommendations.push({
        priority: 'medium',
        category: 'Requests',
        title: 'Reduce Number of Requests',
        description: `${resources.requests} HTTP requests detected.`,
        impact: 'Significant improvement in loading time',
        actions: [
          'Combine CSS and JS files',
          'Use CSS sprites',
          'Inline small resources',
          'Limit third-party scripts',
        ],
        potentialSavings: 0,
      });
    }

    // 8. DOM Size
    if (resources.domSize > 1500) {
      recommendations.push({
        priority: 'low',
        category: 'DOM',
        title: 'Simplify HTML Structure',
        description: `${resources.domSize} DOM elements detected.`,
        impact: 'Improvement in rendering performance',
        actions: [
          'Simplify HTML structure',
          'Avoid unnecessary div elements',
          'Use reusable components',
        ],
        potentialSavings: 0,
      });
    }

    // 9. Green Hosting
    recommendations.push({
      priority: 'low',
      category: 'Hosting',
      title: 'Switch to Green Hosting',
      description: 'Reduce the carbon impact of your infrastructure.',
      impact: '50-70% reduction in hosting emissions',
      actions: [
        'Choose a host powered by renewable energy',
        'Check with The Green Web Foundation',
        'Consider Netlify, Vercel, or PlanetHoster',
      ],
      potentialSavings: 0,
    });

    // Sort by priority and potential impact
    return recommendations.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
      if (priorityDiff !== 0) return priorityDiff;
      return b.potentialSavings - a.potentialSavings;
    });
  }

  formatBytes(bytes) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
}

export default new RecommendationsService();