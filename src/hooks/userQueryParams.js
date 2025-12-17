import { useLocation } from 'react-router-dom';

export function useQueryParam() {
  return new URLSearchParams(useLocation().search);
}
