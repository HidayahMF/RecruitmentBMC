import { getApplicantApplication, listApplicantApplications, saveApplicantDraft, submitApplicantApplication } from "../services/applicant-application.service.js";

export async function getApplications(request, response, next) { try { response.status(200).json(await listApplicantApplications(request.applicant.id, request.query.limit)); } catch (error) { next(error); } }
export async function getApplication(request, response, next) { try { response.status(200).json(await getApplicantApplication(request.applicant.id, request.params.recruitmentId)); } catch (error) { next(error); } }
export async function saveDraft(request, response, next) { try { response.status(200).json(await saveApplicantDraft(request.applicant.id, request.params.recruitmentId, request.body)); } catch (error) { next(error); } }
export async function submitApplication(request, response, next) { try { response.status(200).json(await submitApplicantApplication(request.applicant.id, request.params.recruitmentId, request.body)); } catch (error) { next(error); } }
