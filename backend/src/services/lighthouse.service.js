import axios from 'axios';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

export class LighthouseService {
  /**
   * Analyzes a website using Google PageSpeed Insights API
   * @param {string} url - The website URL to analyze
   */
  async analyzeWebsite(url) {
    try {
      const apiKey = process.env.PAGESPEED_API_KEY;
      
      // Safety check: only append the API key if it's properly configured
      let urlWithKey = '';
      if (apiKey && !apiKey.includes('YourKey') && apiKey.length > 20) {
        urlWithKey = `&key=${apiKey}`;
      }

      const apiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&category=performance&category=best-practices${urlWithKey}`;

      console.log(`Calling Google API for ${url}...`);
      const response = await axios.get(apiUrl);
      const lhr = response.data.lighthouseResult;

      return this.extractMetrics(lhr);

    } catch (error) {
      // RESILIENCE: If Google blocks the request (quota or invalid key), 
      // we don't crash the server. We use fallback mock data instead.
      console.warn('Google API request blocked (Invalid key or Quota exceeded).');
      console.warn('Using fallback data (Mock) to display the dashboard.');

      // Simulate a 1.5-second network delay for better UX on the frontend
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Return realistic mock data
      return this.getMockData();
    }
  }

  /**
   * Parses the raw Lighthouse JSON result into a clean object
   */
  extractMetrics(lhr) {
    const audits = lhr.audits;
    return {
      performanceScore: Math.round(lhr.categories.performance.score * 100),
      bestPracticesScore: Math.round(lhr.categories['best-practices'].score * 100),
      metrics: {
        firstContentfulPaint: audits['first-contentful-paint']?.numericValue || 0,
        largestContentfulPaint: audits['largest-contentful-paint']?.numericValue || 0,
        totalBlockingTime: audits['total-blocking-time']?.numericValue || 0,
        cumulativeLayoutShift: audits['cumulative-layout-shift']?.numericValue || 0,
      },
      resources: {
        totalByteWeight: audits['total-byte-weight']?.numericValue || 0,
        imageByteWeight: this.getImageWeight(audits),
        scriptByteWeight: this.getScriptWeight(audits),
        stylesheetByteWeight: this.getStylesheetWeight(audits),
        domSize: audits['dom-size']?.numericValue || 0,
        requests: audits['network-requests']?.details?.items?.length || 0,
      },
      opportunities: this.extractOpportunities(audits),
      diagnostics: {
        serverResponseTime: audits['server-response-time']?.numericValue || 0,
      },
    };
  }

  /**
   * Calculates total weight of images
   */
  getImageWeight(audits) {
    const items = audits['network-requests']?.details?.items || [];
    return items.filter(i => i.resourceType === 'Image').reduce((sum, i) => sum + (i.transferSize || 0), 0);
  }

  /**
   * Calculates total weight of scripts (JS)
   */
  getScriptWeight(audits) {
    const items = audits['network-requests']?.details?.items || [];
    return items.filter(i => i.resourceType === 'Script').reduce((sum, i) => sum + (i.transferSize || 0), 0);
  }

  /**
   * Calculates total weight of stylesheets (CSS)
   */
  getStylesheetWeight(audits) {
    const items = audits['network-requests']?.details?.items || [];
    return items.filter(i => i.resourceType === 'Stylesheet').reduce((sum, i) => sum + (i.transferSize || 0), 0);
  }

  /**
   * Extracts optimization opportunities (savings)
   */
  extractOpportunities(audits) {
    const opportunities = [];
    const keys = ['unused-css-rules', 'unused-javascript', 'uses-optimized-images', 'uses-text-compression'];
    
    keys.forEach(key => {
      const audit = audits[key];
      if (audit && audit.score !== null && audit.score < 1) {
        opportunities.push({
          id: key,
          title: audit.title,
          description: audit.description,
          score: Math.round(audit.score * 100),
          savings: audit.details?.overallSavingsBytes || 0,
        });
      }
    });
    
    return opportunities.sort((a, b) => b.savings - a.savings);
  }

  /**
   * Realistic mock data used when the API fails
   */
  getMockData() {
    return {
      performanceScore: 82,
      bestPracticesScore: 95,
      metrics: {
        firstContentfulPaint: 1100,
        largestContentfulPaint: 2200,
        totalBlockingTime: 120,
        cumulativeLayoutShift: 0.02,
      },
      resources: {
        totalByteWeight: 1800000,
        imageByteWeight: 1200000,
        scriptByteWeight: 450000,
        stylesheetByteWeight: 150000,
        domSize: 750,
        requests: 48,
      },
      opportunities: [
        {
          id: 'uses-optimized-images',
          title: 'Optimize Images (Simulated Data)',
          description: 'This is a simulated recommendation because the API limit was reached.',
          score: 0.5,
          savings: 350000
        },
        {
          id: 'unused-javascript',
          title: 'Reduce Unused JavaScript (Simulated Data)',
          description: 'Remove dead code to speed up page rendering.',
          score: 0.8,
          savings: 80000
        }
      ],
      diagnostics: {
        serverResponseTime: 150,
      },
    };
  }
}

export default new LighthouseService();