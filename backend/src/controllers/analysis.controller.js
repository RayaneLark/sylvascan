import lighthouseService from '../services/lighthouse.service.js';
import carbonCalculator from '../services/carbon.calculator.js';
import recommendationsService from '../services/recommendations.service.js';
import fs from 'fs/promises';
import path from 'path';

export class AnalysisController {
  async analyzeWebsite(req, res) {
    try {
      const { url, region = 'world' } = req.body;

      if (!url) {
        return res.status(400).json({ error: 'URL is required' });
      }

      // STRICT URL VALIDATION
      let parsedUrl;
      try {
        parsedUrl = new URL(url);
        // Only allow http and https protocols (prevents file:// or ftp:// SSRF attacks)
        if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
          throw new Error('Invalid protocol');
        }
      } catch (err) {
        return res.status(400).json({ error: 'Invalid URL. Must be a valid http:// or https:// address.' });
      }

      console.log(`Analyzing ${parsedUrl.href}...`);

      // 1. Lighthouse Analysis (using the strictly parsed URL)
      const metrics = await lighthouseService.analyzeWebsite(parsedUrl.href);
      
      // 2. Carbon Footprint Calculation
      const carbonAnalysis = carbonCalculator.analyze(metrics, region);
      
      // 3. Recommendation Generation
      const recommendations = recommendationsService.generateRecommendations(metrics, carbonAnalysis);

      // 4. Constructing the complete response
      const result = {
        url,
        analyzedAt: new Date().toISOString(),
        score: carbonAnalysis.score,
        grade: {
          letter: carbonAnalysis.grade,
          label: carbonAnalysis.gradeLabel,
          color: carbonAnalysis.gradeColor,
        },
        performance: {
          lighthouseScore: metrics.performanceScore,
          bestPracticesScore: metrics.bestPracticesScore,
          metrics: {
            fcp: Math.round(metrics.metrics.firstContentfulPaint),
            lcp: Math.round(metrics.metrics.largestContentfulPaint),
            tbt: Math.round(metrics.metrics.totalBlockingTime),
            cls: parseFloat(metrics.metrics.cumulativeLayoutShift.toFixed(3)),
          },
        },
        resources: {
          totalSize: metrics.resources.totalByteWeight,
          requests: metrics.resources.requests,
          breakdown: carbonAnalysis.breakdown,
        },
        carbon: {
          perVisit: parseFloat(carbonAnalysis.carbon.co2PerVisit.toFixed(3)),
          perMonth: parseFloat(carbonAnalysis.carbon.co2PerMonth.toFixed(2)),
          perYear: parseFloat(carbonAnalysis.carbon.co2PerYear.toFixed(2)),
          comparisons: carbonAnalysis.comparisons,
        },
        savings: {
          potential: {
            bytes: carbonAnalysis.savings.totalBytes,
            co2PerYear: parseFloat(carbonAnalysis.savings.totalCO2.toFixed(2)),
          },
          breakdown: {
            images: carbonAnalysis.savings.images,
            scripts: carbonAnalysis.savings.scripts,
            css: carbonAnalysis.savings.css,
          },
        },
        recommendations: recommendations.slice(0, 8), // Top 8 recommendations
      };

      // 5. Save the analysis (optional)
      await this.saveAnalysis(result);

      console.log(`✅ Analysis complete for ${url} - Score: ${result.score}/100`);
      
      res.json(result);
    } catch (error) {
      console.error('Analysis error:', error);
      res.status(500).json({ 
        error: 'Analysis failed', 
        message: error.message,
        details: 'Make sure the URL is accessible and returns a valid HTML page.'
      });
    }
  }

  async saveAnalysis(result) {
    try {
      const dataDir = path.join(process.cwd(), 'data');
      const filePath = path.join(dataDir, 'analyses.json');
      
      // Create directory if necessary
      await fs.mkdir(dataDir, { recursive: true });
      
      // Read existing analyses
      let analyses = [];
      try {
        const data = await fs.readFile(filePath, 'utf-8');
        analyses = JSON.parse(data);
      } catch (err) {
        // File does not exist yet
      }
      
      // Add new analysis to the beginning
      analyses.unshift({
        ...result,
        id: Date.now().toString(),
      });
      
      // Keep only the last 100
      analyses = analyses.slice(0, 100);
      
      // Save
      await fs.writeFile(filePath, JSON.stringify(analyses, null, 2));
    } catch (error) {
      console.error('Failed to save analysis:', error);
      // Do not fail the request if saving fails
    }
  }

  async getHistory(req, res) {
    try {
      const dataDir = path.join(process.cwd(), 'data');
      const filePath = path.join(dataDir, 'analyses.json');
      
      const data = await fs.readFile(filePath, 'utf-8');
      const analyses = JSON.parse(data);
      
      // Return metadata only (exclude detailed recommendations)
      const history = analyses.map(a => ({
        id: a.id,
        url: a.url,
        analyzedAt: a.analyzedAt,
        score: a.score,
        grade: a.grade,
        carbon: a.carbon,
      }));
      
      res.json(history);
    } catch (error) {
      res.json([]); // Return empty array if no data found
    }
  }
}

export default new AnalysisController();