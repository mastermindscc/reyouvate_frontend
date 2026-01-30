const ENDPOINTS = {
  BASE_URL: 'https://app.reyouvate.com',
  SUFFIX: '/api/v1/',
  LOGIN: 'auth/login',
  VERIFY_OTP: 'auth/verify-otp',
  REGISTER: 'auth/register',
  RESEND_OTP: 'auth/resend-otp',
  FORGOT_PASSWORD: 'auth/forget-password',
  FORGOT_PASSWORD_VERIFY: 'auth/reset-verify-otp',
  RESET_PASSWORD: 'auth/reset-password',
  PROFILE: 'manage-profile',
  DELETE_PROFILE: 'user/delete',
  CHANGE_PASSWORD: 'change-password',
  LANGUAGE: 'languages',
  CREATE_CHAT_RROM: 'chat/room',
  SEND_MESSAGE: 'chat/message/',
  SEND_MESSAGE_AGENT: 'agents/chat/message/',
  FETCH_MESSAGES: 'room/messages/',
  EDIT_CHAT: 'chat/room?room_uuid=',
  EXPORT_CHAT: '/export-pdf',
  GET_ROOMS: 'rooms?',
  GET_RESOURCES: 'resources?',
  LOG_OUT: 'auth/logout',
  PENDING_MESSAGES: 'pending/request/',
};
const METHOD = {
  GET: 'GET',
  POST: 'POST',
  DELETE: 'DELETE',
  PUT: 'PUT',
};

const REDUCERS = {
  APP: 'app',
  AUTH: 'auth',
  CHAT: 'chat',
  RESOURCES: 'resources',
};

export {ENDPOINTS, METHOD, REDUCERS};
