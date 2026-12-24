import { listOpportunities } from "../services/opportunities.service.js";

export async function getOpportunities(_request, response, next) {
  try {
    response.status(200).json(await listOpportunities());
  } catch (error) {
    next(error);
  }
}
