//JWT시크릿을 환경변수에 가지고와서 단일 출처로 사용하기 위해서
//운영에서   "dev-secret-change-me" .env
export const jwtContants = {
  secret: process.env.JWT_SECRET ?? 'dev-secret-change-me',
};
