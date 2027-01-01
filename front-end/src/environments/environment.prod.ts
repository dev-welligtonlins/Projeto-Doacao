import { IEnviroment } from './enviroment.interface';

export const environment: IEnviroment = {
  production: true,
  API_URL: '/api',
  FRONT_URL: window.location.origin
};