/**
 * Carbon footprint calculation based on data from The Shift Project
 * and the Green Web Foundation.
 * 
 * Formula: CO2 = Data Transfer (GB) × Energy per GB × Carbon Intensity
 */

export class CarbonCalculator {
  constructor() {
    // Constants based on scientific studies
    this.ENERGY_PER_GB = 0.81; // kWh per GB (The Shift Project)
    this.CARBON_INTENSITY_WORLD = 475; // grams of CO2 per kWh (global average)
    this.CARBON_INTENSITY_EU = 295; // grams of CO2 per kWh (EU average)
    this.AVERAGE_VISIT_DURATION = 30; // seconds
    this.MONTHLY_VISITS_ESTIMATE = 10000; // estimation for annual calculation
  }

  /**
   * Calculates the carbon footprint of a web page
   */
  calculatePageCarbon(totalBytes, region = 'world') {
    const dataInGB = totalBytes / (1024 * 1024 * 1024);
    const carbonIntensity = region === 'eu' ? this.CARBON_INTENSITY_EU : this.CARBON_INTENSITY_WORLD;
    
    // CO2 in grams per visit
    const co2PerVisit = dataInGB * this.ENERGY_PER_GB * carbonIntensity;
    
    return {
      co2PerVisit, // grams
      co2PerMonth: co2PerVisit * this.MONTHLY_VISITS_ESTIMATE / 1000, // kg
      co2PerYear: co2PerVisit * this.MONTHLY_VISITS_ESTIMATE * 12 / 1000, // kg
      dataTransferred: dataInGB * 1024, // MB
    };
  }

  /**
   * Calculates the eco-score (0-100)
   */
  calculateEcoScore(metrics) {
    const { totalByteWeight, requests, domSize } = metrics.resources;
    const { performanceScore } = metrics;

    // Normalized weight (benchmark: < 1MB = excellent, > 5MB = bad)
    const weightScore = Math.max(0, 100 - (totalByteWeight / (1024 * 1024)) * 15);
    
    // Number of requests (benchmark: < 50 = excellent, > 150 = bad)
    const requestScore = Math.max(0, 100 - (requests / 150) * 100);
    
    // DOM size (benchmark: < 800 = excellent, > 1500 = bad)
    const domScore = Math.max(0, 100 - ((domSize - 800) / 700) * 100);

    // Composite weighted score
    const ecoScore = Math.round(
      weightScore * 0.4 + 
      requestScore * 0.2 + 
      domScore * 0.1 + 
      performanceScore * 0.3
    );

    return Math.min(100, Math.max(0, ecoScore));
  }

  /**
   * Returns the grade and corresponding label
   */
  getGrade(score) {
    if (score >= 90) return { grade: 'A+', label: 'Excellent', color: '#10b981' };
    if (score >= 80) return { grade: 'A', label: 'Very Good', color: '#22c55e' };
    if (score >= 70) return { grade: 'B', label: 'Good', color: '#84cc16' };
    if (score >= 60) return { grade: 'C', label: 'Average', color: '#eab308' };
    if (score >= 50) return { grade: 'D', label: 'Fair', color: '#f97316' };
    if (score >= 40) return { grade: 'E', label: 'Mediocre', color: '#ef4444' };
    return { grade: 'F', label: 'Bad', color: '#dc2626' };
  }

  /**
   * Calculates potential savings
   */
  calculateSavingsPotential(metrics) {
    const savings = {
      images: 0,
      scripts: 0,
      css: 0,
      totalBytes: 0,
      totalCO2: 0,
    };

    // Savings estimation based on opportunities
    metrics.opportunities.forEach(opp => {
      const savingsBytes = opp.savings || 0;
      
      if (opp.id.includes('image')) {
        savings.images += savingsBytes;
      } else if (opp.id.includes('javascript') || opp.id.includes('js')) {
        savings.scripts += savingsBytes;
      } else if (opp.id.includes('css')) {
        savings.css += savingsBytes;
      }
      
      savings.totalBytes += savingsBytes;
    });

    // Calculate CO2 savings
    const carbonSaved = this.calculatePageCarbon(savings.totalBytes);
    savings.totalCO2 = carbonSaved.co2PerYear;

    return savings;
  }

  /**
   * Comparison with concrete equivalents
   */
  getComparisons(co2PerYear) {
    // Reference data
    const TREE_ABSORPTION = 22; // kg CO2/year per tree
    const CAR_KM = 0.12; // kg CO2 per km by car
    const SMARTPHONE_CHARGE = 0.0084; // kg CO2 per charge

    return {
      trees: (co2PerYear / TREE_ABSORPTION).toFixed(2),
      carKm: (co2PerYear / CAR_KM).toFixed(0),
      phoneCharges: (co2PerYear / SMARTPHONE_CHARGE).toFixed(0),
    };
  }

  /**
   * Complete analysis
   */
  analyze(metrics, region = 'world') {
    const carbon = this.calculatePageCarbon(metrics.resources.totalByteWeight, region);
    const ecoScore = this.calculateEcoScore(metrics);
    const grade = this.getGrade(ecoScore);
    const savings = this.calculateSavingsPotential(metrics);
    const comparisons = this.getComparisons(carbon.co2PerYear);

    return {
      score: ecoScore,
      grade: grade.grade,
      gradeLabel: grade.label,
      gradeColor: grade.color,
      carbon,
      savings,
      comparisons,
      breakdown: {
        images: metrics.resources.imageByteWeight,
        scripts: metrics.resources.scriptByteWeight,
        stylesheets: metrics.resources.stylesheetByteWeight,
        other: metrics.resources.totalByteWeight - 
               metrics.resources.imageByteWeight - 
               metrics.resources.scriptByteWeight - 
               metrics.resources.stylesheetByteWeight,
      },
    };
  }
}

export default new CarbonCalculator();