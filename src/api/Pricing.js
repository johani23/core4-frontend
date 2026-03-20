import axios from "axios";

/**
 * Pricing Context API
 * -------------------
 * This API provides NON-BINDING pricing context.
 * No raw calculations, curves, or numeric recommendations are exposed.
 */

const API = "http://localhost:8000/pricing";

/**
 * getPricingContext
 * -----------------
 * Returns descriptive pricing signals only:
 * - value support
 * - demand sensitivity
 * - pricing zone
 * - breakeven status
 *
 * This API must NEVER return:
 * - recommended prices
 * - EVC numbers
 * - elasticity coefficients
 * - demand curves
 */
export const getPricingContext = (payload) =>
  axios.post(`${API}/context`, payload);
