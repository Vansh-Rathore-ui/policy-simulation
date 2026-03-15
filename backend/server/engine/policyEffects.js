/**
 * Each policy has a weight vector describing how much
 * it moves each metric per tick (normalised to a 0–100 scale).
 *
 * The simulation clamps all metrics to sensible ranges after applying.
 */

export const POLICY_WEIGHTS = {
  taxRate: {
    gdpPerCapita:   -0.15,   // higher tax slightly dampens GDP
    happiness:       0.05,   // funded services improve happiness
    unemployment:    0.03,   // marginal drag on employment
    crimeRate:      -0.04,   // well-funded gov't lowers crime
  },
  healthcareFunding: {
    lifeExpectancy:  0.08,
    happiness:       0.06,
    population:      0.02,
    crimeRate:      -0.02,
  },
  educationFunding: {
    literacyRate:    0.10,
    gdpPerCapita:    0.08,
    unemployment:   -0.06,
    happiness:       0.04,
    crimeRate:      -0.05,
  },
  policeFunding: {
    crimeRate:      -0.12,
    happiness:       0.02,
    gdpPerCapita:    0.01,
    unemployment:    0.01,
  },
};

export const METRIC_CLAMPS = {
  population:     [10000,  10_000_000],
  gdpPerCapita:   [500,    200_000],
  crimeRate:      [0,      100],
  happiness:      [0,      100],
  unemployment:   [0,      60],
  lifeExpectancy: [30,     100],
  literacyRate:   [0,      100],
};