import { listOpportunities } from "../services/opportunities.service.js";

export function getOpportunities(_request, response) {
  response.status(200).json(listOpportunities());
}
