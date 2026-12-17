import { handleEnquiryHttpRequest } from '../server/enquiryHandler.js';

export default async function handler(req, res) {
  return handleEnquiryHttpRequest(req, res);
}
